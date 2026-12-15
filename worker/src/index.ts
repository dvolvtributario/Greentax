// API do formulário do site (Cloudflare Worker + banco D1).
//
// O site é estático (GitHub Pages), então quem segura a secret do reCAPTCHA e
// grava os dados é este Worker. Duas rotas:
//   POST /contato       → valida, confere o reCAPTCHA, grava o lead e avisa por e-mail
//   POST /consentimento → grava a prova da escolha de cookies (LGPD)
//
// As validações repetem as do site (app/contato/acoes.ts) de propósito: o que
// vem do navegador nunca é confiável.

import { servicosInteresse } from "../../lib/servicos";
import {
  ACAO_RECAPTCHA,
  PONTUACAO_MINIMA_RECAPTCHA,
  URL_RECAPTCHA_SITEVERIFY,
} from "../../lib/recaptcha";

export interface Env {
  DB: D1Database;
  /** Secret do reCAPTCHA: `wrangler secret put RECAPTCHA_SECRET`. */
  RECAPTCHA_SECRET: string;
  /** Origens que podem chamar a API, separadas por vírgula. */
  ORIGENS_PERMITIDAS: string;
  /** Opcional: aviso de novo lead por e-mail via Resend. */
  RESEND_API_KEY?: string;
  AVISO_PARA?: string;
  AVISO_DE?: string;
}

const TAMANHO_MAXIMO = 16 * 1024; // bytes do corpo

const ORIGENS_CONSENTIMENTO = ["banner", "rodape"];

type Json = Record<string, unknown>;

class ErroCliente extends Error {
  constructor(
    mensagem: string,
    public status = 400,
    public campo?: string,
  ) {
    super(mensagem);
  }
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const origem = request.headers.get("Origin") ?? "";
    const permitidas = env.ORIGENS_PERMITIDAS.split(",").map((o) => o.trim());
    const cors = permitidas.includes(origem)
      ? {
          "Access-Control-Allow-Origin": origem,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Max-Age": "86400",
          Vary: "Origin",
        }
      : null;

    const responder = (status: number, corpo: Json) =>
      new Response(JSON.stringify(corpo), {
        status,
        headers: { "Content-Type": "application/json", ...(cors ?? {}) },
      });

    if (!cors) return responder(403, { ok: false, mensagem: "Origem não permitida." });
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return responder(405, { ok: false, mensagem: "Método não permitido." });

    try {
      const dados = await lerJson(request);

      if (url.pathname === "/contato") {
        await receberContato(dados, request, env, ctx);
        return responder(200, { ok: true });
      }
      if (url.pathname === "/consentimento") {
        await receberConsentimento(dados, env);
        return responder(200, { ok: true });
      }
      return responder(404, { ok: false, mensagem: "Rota não encontrada." });
    } catch (erro) {
      if (erro instanceof ErroCliente) {
        return responder(erro.status, {
          ok: false,
          mensagem: erro.message,
          ...(erro.campo ? { campo: erro.campo } : {}),
        });
      }
      console.error("[api] erro inesperado:", erro);
      return responder(500, { ok: false, mensagem: "Erro interno." });
    }
  },
} satisfies ExportedHandler<Env>;

async function lerJson(request: Request): Promise<Json> {
  const texto = await request.text();
  if (texto.length > TAMANHO_MAXIMO) throw new ErroCliente("Conteúdo grande demais.", 413);
  try {
    const dados = JSON.parse(texto);
    if (dados && typeof dados === "object" && !Array.isArray(dados)) return dados;
  } catch {
    // cai no erro abaixo
  }
  throw new ErroCliente("Dados inválidos.");
}

const texto = (v: unknown) => String(v ?? "").trim();
const soDigitos = (v: string) => v.replace(/\D/g, "");

// ---------------------------------------------------------------- contato

async function receberContato(dados: Json, request: Request, env: Env, ctx: ExecutionContext) {
  if (texto(dados.website)) return; // honeypot: robô recebe "ok" e nada é gravado

  const nome = texto(dados.nome);
  const empresa = texto(dados.empresa);
  const telefone = texto(dados.telefone);
  const email = texto(dados.email);
  const servico = texto(dados.servico);
  const mensagem = texto(dados.mensagem);
  const jaCliente = dados.jaCliente === true;

  if (nome.length < 3) throw new ErroCliente("Informe seu nome completo.", 400, "nome");
  if (!/^\d{10,13}$/.test(soDigitos(telefone)))
    throw new ErroCliente("Informe um telefone com DDD.", 400, "telefone");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    throw new ErroCliente("Informe um e-mail válido.", 400, "email");
  if (!(servicosInteresse as readonly string[]).includes(servico))
    throw new ErroCliente("Selecione o serviço de interesse.", 400, "servico");
  if (dados.consentimentoAceito !== true)
    throw new ErroCliente("É preciso concordar com o tratamento dos dados.", 400, "consentimento");

  const limites: [string, string, number][] = [
    ["nome", nome, 100],
    ["empresa", empresa, 100],
    ["telefone", telefone, 50],
    ["email", email, 50],
    ["mensagem", mensagem, 1000],
  ];
  for (const [campo, valor, max] of limites) {
    if (valor.length > max)
      throw new ErroCliente(`O campo ${campo} deve ter no máximo ${max} caracteres.`, 400, campo);
  }

  const pontuacao = await verificarRecaptcha(
    texto(dados.recaptchaToken),
    request.headers.get("CF-Connecting-IP"),
    env,
  );

  const agora = new Date().toISOString();
  const consentimentoEm = dataOuAgora(dados.consentimentoEm, agora);

  await env.DB.prepare(
    `INSERT INTO leads
       (recebido_em, nome, empresa, telefone, email, ja_cliente, servico, mensagem,
        consentimento_aceito, consentimento_em, recaptcha_score)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)`,
  )
    .bind(agora, nome, empresa, telefone, email, jaCliente ? 1 : 0, servico, mensagem, consentimentoEm, pontuacao)
    .run();

  // O lead já está salvo: o aviso roda depois da resposta e uma falha nele
  // não afeta o visitante.
  ctx.waitUntil(
    avisarPorEmail(env, { nome, empresa, telefone, email, jaCliente, servico, mensagem, agora }).catch(
      (erro) => console.error("[contato] falha ao enviar o aviso por e-mail:", erro),
    ),
  );
}

// Mesmas regras que o cenário do Make aplicava: success, action e score.
// Fail-closed: sem secret ou sem resposta da Google, o lead é recusado.
async function verificarRecaptcha(token: string, ip: string | null, env: Env): Promise<number | null> {
  const recusa = () =>
    new ErroCliente("Não foi possível confirmar que você não é um robô. Tente novamente.", 400);

  if (!token) throw recusa();
  if (!env.RECAPTCHA_SECRET) {
    console.error("[contato] RECAPTCHA_SECRET não configurada");
    throw new ErroCliente("Formulário indisponível no momento.", 503);
  }

  const corpo = new URLSearchParams({ secret: env.RECAPTCHA_SECRET, response: token });
  if (ip) corpo.set("remoteip", ip);

  const resposta = await fetch(URL_RECAPTCHA_SITEVERIFY, { method: "POST", body: corpo });
  if (!resposta.ok) throw new ErroCliente("Formulário indisponível no momento.", 503);

  const resultado = (await resposta.json()) as {
    success?: boolean;
    action?: string;
    score?: number;
    "error-codes"?: string[];
  };

  if (resultado.success !== true) {
    console.warn("[contato] reCAPTCHA recusado:", resultado["error-codes"]);
    throw recusa();
  }
  if (resultado.action !== undefined && resultado.action !== ACAO_RECAPTCHA) throw recusa();
  if (typeof resultado.score === "number" && resultado.score < PONTUACAO_MINIMA_RECAPTCHA) throw recusa();

  return typeof resultado.score === "number" ? resultado.score : null;
}

async function avisarPorEmail(
  env: Env,
  lead: {
    nome: string;
    empresa: string;
    telefone: string;
    email: string;
    jaCliente: boolean;
    servico: string;
    mensagem: string;
    agora: string;
  },
) {
  if (!env.RESEND_API_KEY || !env.AVISO_PARA || !env.AVISO_DE) return;

  const linhas = [
    `Nome: ${lead.nome}`,
    `Empresa: ${lead.empresa || "—"}`,
    `Telefone: ${lead.telefone}`,
    `E-mail: ${lead.email}`,
    `Já é cliente: ${lead.jaCliente ? "Sim" : "Não"}`,
    `Serviço: ${lead.servico}`,
    `Recebido em: ${new Date(lead.agora).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })}`,
    "",
    "Mensagem:",
    lead.mensagem || "—",
  ];

  const resposta = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: env.AVISO_DE,
      to: env.AVISO_PARA.split(",").map((e) => e.trim()),
      reply_to: lead.email,
      subject: `Novo contato pelo site: ${lead.nome}`,
      text: linhas.join("\n"),
    }),
  });
  if (!resposta.ok) throw new Error(`Resend respondeu ${resposta.status}: ${await resposta.text()}`);
}

// ---------------------------------------------------------- consentimento

async function receberConsentimento(dados: Json, env: Env) {
  const versao = texto(dados.versao);
  const origem = texto(dados.origem);
  const categorias = dados.categorias;

  if (!versao || versao.length > 50) throw new ErroCliente("Versão inválida.");
  if (!ORIGENS_CONSENTIMENTO.includes(origem)) throw new ErroCliente("Origem inválida.");
  if (
    !categorias ||
    typeof categorias !== "object" ||
    Array.isArray(categorias) ||
    !Object.values(categorias).every((v) => typeof v === "boolean") ||
    Object.keys(categorias).length > 20
  )
    throw new ErroCliente("Categorias inválidas.");

  const agora = new Date().toISOString();

  await env.DB.prepare(
    `INSERT INTO consentimentos (registrado_em, aceito_em, versao, origem, analise, categorias)
     VALUES (?, ?, ?, ?, ?, ?)`,
  )
    .bind(
      agora,
      dataOuAgora(dados.aceitoEm, agora),
      versao,
      origem,
      (categorias as Json).analise === true ? 1 : 0,
      JSON.stringify(categorias),
    )
    .run();
}

function dataOuAgora(valor: unknown, agora: string): string {
  const data = new Date(String(valor ?? ""));
  return Number.isNaN(data.getTime()) ? agora : data.toISOString();
}
