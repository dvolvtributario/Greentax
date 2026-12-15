-- Leads do formulário de contato.
CREATE TABLE leads (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  recebido_em          TEXT    NOT NULL,          -- ISO 8601 (UTC), hora do servidor
  nome                 TEXT    NOT NULL,
  empresa              TEXT,
  telefone             TEXT    NOT NULL,
  email                TEXT    NOT NULL,
  ja_cliente           INTEGER NOT NULL,          -- 0/1
  servico              TEXT    NOT NULL,
  mensagem             TEXT,
  consentimento_aceito INTEGER NOT NULL,          -- prova LGPD do formulário
  consentimento_em     TEXT    NOT NULL,
  recaptcha_score      REAL
);
CREATE INDEX leads_recebido_em ON leads (recebido_em);

-- Prova das escolhas do banner de cookies.
CREATE TABLE consentimentos (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  registrado_em TEXT    NOT NULL,                 -- hora do servidor
  aceito_em     TEXT    NOT NULL,                 -- hora informada pelo navegador
  versao        TEXT    NOT NULL,                 -- VERSAO_POLITICA de lib/cookies.ts
  origem        TEXT    NOT NULL,                 -- banner | rodape
  analise       INTEGER NOT NULL,                 -- 0/1
  categorias    TEXT    NOT NULL                  -- JSON completo das categorias
);
CREATE INDEX consentimentos_registrado_em ON consentimentos (registrado_em);
