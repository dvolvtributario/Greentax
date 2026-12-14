import type { LucideIcon } from "lucide-react";
import {
  BookOpenCheck,
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  Calculator,
  CalendarClock,
  ChartNoAxesCombined,
  Cpu,
  Factory,
  FileCheck2,
  FilePenLine,
  FileX2,
  HandCoins,
  Handshake,
  IdCard,
  Lightbulb,
  Megaphone,
  ReceiptText,
  ShieldCheck,
  ShoppingCart,
  Store,
  Target,
  TrendingUp,
  Wallet,
} from "lucide-react";

export type Solucao = {
  slug: string;
  titulo: string;
  resumo: string;
  href: string;
  icone: LucideIcon;
  imagem?: {
    src: string;
    alt: string;
  };
};

export type Pilar = {
  titulo: string;
  descricao: string;
  icone: LucideIcon;
  imagem?: {
    src: string;
    alt: string;
  };
};

export const solucoesResumo: Solucao[] = [
  {
    slug: "contabil",
    titulo: "Contábil",
    resumo: "Escrituração, balanços e demonstrações acompanhados de perto.",
    href: "/solucoes/contabil-fiscal-trabalhista",
    icone: Calculator,
    // IMAGEM PENDENTE - ainda em estado provisório. Trocar por uma foto
    // própria (ex.: demonstrações contábeis organizadas sobre a mesa).
    imagem: {
      src: "/marca/contabil-fiscal-trabalhista.jpg",
      alt: "Documentos contábeis em cima de uma mesa de trabalho",
    },
  },
  {
    slug: "fiscal",
    titulo: "Fiscal e Tributário",
    resumo: "Apuração de tributos com atenção ao enquadramento e às receitas da empresa.",
    href: "/solucoes/contabil-fiscal-trabalhista",
    icone: BookOpenCheck,
    // IMAGEM PENDENTE - ainda em estado provisório. Trocar por uma foto
    // própria (ex.: análise de documentos e guias de tributos).
    imagem: {
      src: "/marca/consultoria-planejamento.jpg",
      alt: "Análise de documentos e números para apuração de tributos",
    },
  },
  {
    slug: "trabalhista",
    titulo: "Trabalhista e Previdenciário",
    resumo: "Folha, encargos e obrigações com acompanhamento da rotina.",
    href: "/solucoes/contabil-fiscal-trabalhista",
    icone: BriefcaseBusiness,
    // IMAGEM PENDENTE - ainda em estado provisório. Trocar por uma foto
    // própria (ex.: folha de pagamento e processos de admissão).
    imagem: {
      src: "/marca/consultoria-transacao.jpg",
      alt: "Documentos trabalhistas e de pagamento de equipe",
    },
  },
  {
    slug: "consultoria",
    titulo: "Consultoria Estratégica",
    resumo:
      "Planejamento tributário e recuperação de créditos para situações que pedem uma análise específica.",
    href: "/solucoes/consultoria-estrategica",
    icone: Lightbulb,
    // IMAGEM PENDENTE - ainda em estado provisório. Trocar por uma foto
    // própria (ex.: reunião de definição de estratégia tributária).
    imagem: {
      src: "/marca/consultoria-estrategica.jpg",
      alt: "Reunião de consultoria estratégica com cliente",
    },
  },
];

export const diferenciais = [
  {
    titulo: "Informação antes da burocracia",
    descricao:
      "A rotina precisa estar em ordem. A partir dela, organizamos os números para que você consiga enxergar o que está acontecendo na empresa.",
  },
  {
    titulo: "Conversa que acompanha a rotina",
    descricao:
      "Você fala com quem conhece o trabalho da sua empresa e entende o contexto antes de responder uma dúvida ou orientar uma decisão.",
  },
  {
    titulo: "Tecnologia no lugar certo",
    descricao:
      "Ferramentas digitais ajudam a acompanhar documentos, prazos e informações sem transformar o atendimento em uma sequência de telas e senhas.",
  },
  {
    titulo: "Tributos tratados como parte da gestão",
    descricao:
      "O enquadramento tributário, as receitas e a operação precisam conversar. A análise serve para encontrar alternativas dentro da lei.",
  },
  {
    titulo: "Confiança construída no trabalho diário",
    descricao:
      "Prazo cumprido, informação conferida e resposta clara. É assim que uma relação profissional ganha consistência.",
  },
];

export const pilares: Pilar[] = [
  {
    titulo: "Inteligência",
    icone: BrainCircuit,
    descricao:
      "Conhecimento técnico e leitura dos números para apoiar decisões com informação que faça sentido para a empresa.",
  },
  {
    titulo: "Tecnologia",
    icone: Cpu,
    descricao:
      "Recursos digitais para reduzir tarefas manuais, facilitar o acesso aos dados e deixar a comunicação mais simples.",
  },
  {
    titulo: "Relacionamento",
    icone: Handshake,
    descricao:
      "Atendimento próximo, com espaço para entender o negócio, explicar os caminhos e acompanhar o que foi combinado.",
  },
  {
    titulo: "Evolução",
    icone: TrendingUp,
    descricao:
      "A estrutura da empresa muda com o tempo. O atendimento acompanha essas mudanças e revê as necessidades de cada fase.",
  },
];

export const servicosRecorrentes = [
  {
    titulo: "Área Contábil",
    itens: [
      "Escrituração contábil regular",
      "Balancetes, balanço e demonstrações contábeis",
      "Apuração de resultados e encerramento de exercício",
    ],
  },
  {
    titulo: "Área Fiscal e Tributária",
    itens: [
      "Livros fiscais e guias de recolhimento",
      "Apuração de tributos com segregação de receitas no PGDAS-D",
      "Obrigações acessórias no prazo (PGDAS-D e DCTFWeb)",
    ],
  },
  {
    titulo: "Área Trabalhista e Previdenciária",
    itens: [
      "Folha de pagamento, pró-labore e encargos",
      "Admissões, rescisões e férias",
      "eSocial e EFD-Reinf no prazo",
    ],
  },
];

export type PastaConsultoria = {
  titulo: string;
  itens: {
    titulo: string;
    detalhe?: string;
    icone: LucideIcon;
  }[];
};

export const servicosConsultoria: PastaConsultoria[] = [
  {
    titulo: "Societário",
    itens: [
      { titulo: "Abertura de empresa", icone: Building2 },
      { titulo: "Alteração contratual e consolidação", icone: FilePenLine },
      { titulo: "Distrato social e encerramento", icone: FileX2 },
      {
        titulo: "Inscrição e alteração em órgãos de classe",
        detalhe: "CRM, CREA, OAB e outros",
        icone: IdCard,
      },
      { titulo: "Transformação de MEI para ME", icone: TrendingUp },
    ],
  },
  {
    titulo: "Planejamento e créditos",
    itens: [
      {
        titulo: "Planejamento e estratégias tributárias sob medida",
        icone: ChartNoAxesCombined,
      },
      {
        titulo: "Levantamento e recuperação de créditos tributários",
        icone: HandCoins,
      },
      { titulo: "Elaboração de PER/DCOMP", icone: FileCheck2 },
      {
        titulo: "Declaração de Imposto de Renda",
        detalhe: "Pessoa física, para clientes e sócios das empresas atendidas",
        icone: ReceiptText,
      },
    ],
  },
  {
    titulo: "Dívidas e fiscalizações",
    itens: [
      {
        titulo: "Adesão a transações tributárias",
        detalhe: "Federais, estaduais e municipais",
        icone: Handshake,
      },
      { titulo: "Parcelamento de débitos", icone: CalendarClock },
      { titulo: "Suporte em fiscalizações e perícias", icone: ShieldCheck },
    ],
  },
];

export type Nicho = {
  slug: string;
  titulo: string;
  tag: string;
  problema: string;
  atendimento: string;
  pontos: string[];
  icone: LucideIcon;
};

export const nichos: Nicho[] = [
  {
    slug: "prestador-de-servicos",
    titulo: "Prestador de Serviços",
    tag: "Serviços",
    icone: Handshake,
    problema:
      "Quem presta serviço emite nota, recebe com retenção e precisa provar o que fez. Sem controle por competência, o mês fecha com imposto a mais ou com guia esquecida.",
    atendimento:
      "Acompanhamos a emissão, as retenções e a escrituração mês a mês, para que o serviço prestado vire receita conferida e prazo cumprido.",
    pontos: [
      "Retenções de IRRF, ISS e INSS na fonte: quanto foi retido e onde compensar",
      "Regime tributário escolhido pelo faturamento real, não por estimativa",
    ],
  },
  {
    slug: "industria",
    titulo: "Indústria",
    tag: "Produção",
    icone: Factory,
    problema:
      "Estoque, insumos e tributos indiretos andam juntos. Um cálculo fora do lugar atrasa a apuração e come a margem sem que a operação perceba.",
    atendimento:
      "Conferimos a apuração com atenção ao estoque, aos créditos e às operações com substituição tributária, sempre pela escrituração real.",
    pontos: [
      "Substituição tributária e antecipação de ICMS nas entradas e saídas",
      "Escrituração fiscal eletrônica e controle de estoque em dia",
    ],
  },
  {
    slug: "comercio",
    titulo: "Comércio",
    tag: "Vendas",
    icone: Store,
    problema:
      "Produto com NCM diferente, alíquota diferente e promoção o mês inteiro. O erro de classificação passa despercebido e aparece na fiscalização.",
    atendimento:
      "Separamos as receitas por operação e conferimos a classificação fiscal dos produtos antes que a pendência apareça.",
    pontos: [
      "Classificação fiscal do produto (NCM e CEST) e alíquota correta",
      "ICMS-ST, DIFAL nas vendas para fora do estado e obrigações do SPED",
    ],
  },
  {
    slug: "e-commerces",
    titulo: "E-commerces",
    tag: "Vendas online",
    icone: ShoppingCart,
    problema:
      "Venda pelo site, marketplace e gateway: cada canal emite, retém e reporta de um jeito. O faturamento quase nunca chega como um número só.",
    atendimento:
      "Conciliamos os canais por competência e tratamos cada operação pelo destino da venda, com a nota emitida no momento certo.",
    pontos: [
      "ICMS nas vendas interestaduais para o consumidor final e o DIFAL",
      "Taxas e retenções de marketplace e gateway conciliadas com a nota",
    ],
  },
  {
    slug: "gestor-de-trafego",
    titulo: "Gestor de Tráfego",
    tag: "Marketing digital",
    icone: Target,
    problema:
      "A agência atende cliente de outro estado ou do exterior, recebe por plataforma e assina contrato digital. Sem entender a operação, o enquadramento sai errado.",
    atendimento:
      "Organizamos contratos, notas e recebimentos por cliente para que cada pagamento seja entendido antes de apurar.",
    pontos: [
      "ISS e retenções conforme o município do cliente e o tipo de serviço",
      "Receita de clientes fora do país: câmbio, documentação e apuração",
    ],
  },
  {
    slug: "mei",
    titulo: "MEI",
    tag: "Pequeno negócio",
    icone: Wallet,
    problema:
      "O MEI é simples até o faturamento crescer, chegar um empregado ou a atividade não estar entre as permitidas. Aí a guia mensal deixa de ser a certa.",
    atendimento:
      "Acompanhamos o limite e o momento de migrar para ME, sem perder prazo nem descobrir a situação quando a fiscalização chegar.",
    pontos: [
      "Limite de faturamento do MEI e o que fazer em caso de excesso",
      "Atividades permitidas e vedadas, e a regra do MEI com empregado",
    ],
  },
  {
    slug: "criador-de-conteudo",
    titulo: "Criador(a) de Conteúdo",
    tag: "Criadores",
    icone: Megaphone,
    problema:
      "Publicidade, marca, publi e plataforma pagam de formas diferentes, e quase nada chega como salário. Sem nota e sem controle, a receita vira confusão no fechamento.",
    atendimento:
      "Mapeamos cada fonte de receita, emitimos as notas e mostramos quanto entrou, quanto foi retido e quanto sobra.",
    pontos: [
      "Retenções de IRRF e ISS por cliente, plataforma e verba de publicidade",
      "Relação entre PJ e contrato com marca ou agência, sem risco trabalhista",
    ],
  },
];

export const servicosInteresse = [
  "Contábil, Fiscal e Trabalhista",
  "Consultoria Estratégica",
  "Pessoa Física (Imposto de Renda)",
  "Abertura de empresa",
  "Troca de contador",
  "Ainda não sei"
] as const;

export const aplicativo = {
  principal: {
    src: "/aplicativo/principal.jpg",
    alt: "Tela inicial do aplicativo Greentax",
  },
  telas: [
    {
      src: "/aplicativo/pagamentos.jpg",
      alt: "Processos com pagamento pendente no aplicativo Greentax",
    },
    {
      src: "/aplicativo/documentos.jpg",
      alt: "Documentos acompanhados com a contabilidade pelo aplicativo",
    },
    {
      src: "/aplicativo/conversa.jpg",
      alt: "Conversa direta com a contabilidade pelo aplicativo",
    },
    {
      src: "/aplicativo/guias.jpg",
      alt: "Guias de pagamento atualizadas pelo aplicativo",
    },
    {
      src: "/aplicativo/tela-5.jpg",
      alt: "Tela do aplicativo Greentax",
    },
    {
      src: "/aplicativo/tela-6.jpg",
      alt: "Tela do aplicativo Greentax",
    },
    {
      src: "/aplicativo/tela-7.jpg",
      alt: "Tela do aplicativo Greentax",
    },
  ],
};
