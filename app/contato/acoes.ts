import { URL_API } from "@/lib/api";
import { servicosInteresse } from "@/lib/servicos";

export type DadosContato = {
  nome: string;
  empresa?: string;
  telefone: string;
  email: string;
  jaCliente: string;
  servico: string;
  mensagem?: string;
  consentimento: boolean;
  website?: string;
  recaptchaToken?: string;
};

export type Resultado =
  | { ok: true }
  | { ok: false; mensagem: string; campo?: keyof DadosContato };

const soDigitos = (v: string) => v.replace(/\D/g, "");

const MENSAGEM_FALHA_ENVIO =
  "Não conseguimos enviar sua solicitação agora. Tente novamente ou fale com a gente pelo WhatsApp.";

// O site é estático (GitHub Pages): não há servidor para segurar a secret do
// reCAPTCHA. O token Enterprise vai junto com o lead para a API na Cloudflare
// (worker/), que confere o siteverify (success/action/score), repete estas
// validações e grava no banco D1. Aqui ficam as validações baratas, o
// honeypot e a entrega.
export async function enviarContato(dados: DadosContato): Promise<Resultado> {
  if (!dados || typeof dados !== "object") {
    return { ok: false, mensagem: "Dados inválidos." };
  }

  if (String(dados.website ?? "")) return { ok: true }; // robô: finge sucesso e descarta

  const nome = String(dados.nome ?? "").trim();
  const empresa = String(dados.empresa ?? "").trim();
  const telefone = String(dados.telefone ?? "").trim();
  const email = String(dados.email ?? "").trim();
  const servico = String(dados.servico ?? "");
  const mensagem = String(dados.mensagem ?? "").trim();
  const recaptchaToken = String(dados.recaptchaToken ?? "").trim();

  if (nome.length < 3)
    return { ok: false, mensagem: "Informe seu nome completo.", campo: "nome" };

  if (!/^\d{10,13}$/.test(soDigitos(telefone)))
    return { ok: false, mensagem: "Informe um telefone com DDD.", campo: "telefone" };

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    return { ok: false, mensagem: "Informe um e-mail válido.", campo: "email" };

  if (!servicosInteresse.includes(servico as never))
    return { ok: false, mensagem: "Selecione o serviço de interesse.", campo: "servico" };

  if (dados.consentimento !== true)
    return {
      ok: false,
      mensagem: "É preciso concordar com o tratamento dos dados.",
      campo: "consentimento",
    };

  const limites: [keyof DadosContato, number][] = [
    ["nome", 100],
    ["empresa", 100],
    ["telefone", 50],
    ["email", 50],
    ["mensagem", 1000],
  ];
  const valores: Record<string, string> = { nome, empresa, telefone, email, mensagem };
  for (const [campo, max] of limites) {
    if (valores[campo].length > max)
      return {
        ok: false,
        mensagem: `O campo ${campo} deve ter no máximo ${max} caracteres.`,
        campo,
      };
  }

  const lead = {
    nome,
    empresa,
    telefone,
    email,
    jaCliente: String(dados.jaCliente ?? "") === "Sim",
    servico,
    mensagem,
    recebidoEm: new Date().toISOString(),
    // Prova do consentimento LGPD do formulário: vai junto com o lead e é
    // gravada com ele, para registrar quando e que ele aceitou.
    consentimentoAceito: true,
    consentimentoEm: new Date().toISOString(),
    // Token Enterprise de uso único (~2 min): a API chama o siteverify com a
    // secret antes de gravar o lead (fail-closed lá).
    recaptchaToken,
  };

  if (!URL_API) {
    console.error("[contato] NEXT_PUBLIC_API_URL não configurada — lead descartado");
    return { ok: false, mensagem: MENSAGEM_FALHA_ENVIO };
  }

  try {
    const resposta = await fetch(`${URL_API}/contato`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(15_000),
    });
    if (resposta.ok) return { ok: true };

    // Recusa da API (validação ou reCAPTCHA): mostra a mensagem dela.
    const corpo = (await resposta.json().catch(() => null)) as {
      mensagem?: string;
      campo?: string;
    } | null;
    if (resposta.status === 400 && corpo?.mensagem) {
      const campo = corpo.campo as keyof DadosContato | undefined;
      return { ok: false, mensagem: corpo.mensagem, ...(campo ? { campo } : {}) };
    }
    throw new Error(`API respondeu ${resposta.status}`);
  } catch (erro) {
    console.error("[contato] falha ao entregar o lead:", erro);
    return { ok: false, mensagem: MENSAGEM_FALHA_ENVIO };
  }
}
