# API do formulário (Cloudflare Worker + D1)

Recebe o formulário de contato e a prova do banner de cookies, confere o
reCAPTCHA e grava tudo no banco D1. Substitui os cenários do Make.

| Rota | O que faz |
| --- | --- |
| `POST /contato` | Valida os campos, confere o reCAPTCHA (fail-closed), grava em `leads` e, se configurado, avisa por e-mail |
| `POST /consentimento` | Grava a escolha de cookies em `consentimentos` |

Só aceita chamadas das origens em `ORIGENS_PERMITIDAS` (`wrangler.jsonc`).

## Configuração (uma vez)

Todos os comandos rodam dentro de `worker/`.

```bash
npm install
npx wrangler login                      # abre o navegador para entrar na conta Cloudflare
npx wrangler d1 create greentax         # cria o banco; copie o database_id mostrado
```

1. Cole o `database_id` em `wrangler.jsonc` (no lugar de `COLE-AQUI-O-ID-DO-BANCO`).
2. Crie as tabelas no banco real:
   ```bash
   npm run migrar
   ```
3. Guarde a secret do reCAPTCHA (a mesma `RECAPTCHA_SECRET` do `.env.local`/Make):
   ```bash
   npx wrangler secret put RECAPTCHA_SECRET
   ```
4. Publique:
   ```bash
   npm run deploy
   ```
   O endereço aparece no fim, algo como `https://greentax-api.<sua-conta>.workers.dev`.
5. No GitHub (repo → Settings → Secrets and variables → Actions → Variables),
   crie `NEXT_PUBLIC_API_URL` com esse endereço. Depois disso, as variáveis
   `NEXT_PUBLIC_CONTATO_WEBHOOK_URL` e `NEXT_PUBLIC_CONSENT_WEBHOOK_URL` podem
   ser apagadas.
6. No `.env.local`, troque as duas URLs do Make por
   `NEXT_PUBLIC_API_URL=<mesmo endereço>` (ou `http://127.0.0.1:8787` para
   usar o Worker local com `npm run dev`).

### Aviso de novo lead por e-mail (opcional)

Usa o [Resend](https://resend.com) (grátis até 3.000 e-mails/mês). Com o
domínio verificado no Resend:

```bash
npx wrangler secret put RESEND_API_KEY   # chave "Sending access" do Resend
npx wrangler secret put AVISO_PARA       # destinatários, separados por vírgula
```

Os destinatários ficam em segredo (e não em `wrangler.jsonc`) porque o
repositório é público. O remetente é `AVISO_DE`, em `wrangler.jsonc`.

Sem essas configurações o lead é gravado normalmente, só não há aviso.

## Ver os dados

No painel da Cloudflare: **Storage & Databases → D1 → greentax → Console**, ou:

```bash
npx wrangler d1 execute greentax --remote --command "SELECT * FROM leads ORDER BY id DESC LIMIT 20"
```

## Rodar localmente

```bash
echo RECAPTCHA_SECRET=... > .dev.vars   # não vai para o git
npm run migrar:local
npm run dev                             # http://127.0.0.1:8787
```

## Mudanças no banco

Crie um arquivo novo em `migrations/` (`0002_...sql`) e rode `npm run migrar`.
Nunca edite uma migração que já foi aplicada.
