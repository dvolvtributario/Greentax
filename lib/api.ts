// Endereço da API do formulário (Cloudflare Worker em worker/). Fica no bundle
// do navegador porque o site é estático; não é segredo.
export const URL_API = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");

// Origem da API para a CSP (connect-src). Vazia se a variável não existir.
export function origemApi(url: string = URL_API): string {
  try {
    return new URL(url).origin;
  } catch {
    return "";
  }
}
