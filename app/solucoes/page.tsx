import Image from "next/image";
import { CabecalhoSecao, Section } from "@/components/ui/Section";
import { Revelar } from "@/components/ui/Revelar";
import { Container } from "@/components/ui/Container";
import { Botao } from "@/components/ui/Button";
import { FAQ } from "@/components/sections/FAQ";
import { Whatsapp } from "@/components/ui/Icons";
import { whatsappLink } from "@/lib/site";
import { metadadosPagina } from "@/lib/seo";
import p from "@/app/paginas.module.css";
import estilos from "./page.module.css";

export const metadata = metadadosPagina({
  titulo: "Soluções Contábeis e Tributárias em Araçatuba/SP",
  descricao:
    "Da escrituração e dos tributos no prazo ao planejamento tributário e à recuperação de créditos: soluções contábeis, fiscais, trabalhistas e de consultoria para a sua empresa.",
  rota: "/solucoes",
});

const servicos = [
  {
    chamada: "Para quem quer a rotina em ordem",
    titulo: "Contábil, Fiscal e Trabalhista",
    imagem: "/marca/contabil-fiscal-trabalhista.jpg",
    destaques: [
      "Escrituração e demonstrações dentro da lei",
      "Apuração de tributos pela operação real",
      "Folha, eSocial e EFD-Reinf processados no prazo",
    ],
    href: "/solucoes/contabil-fiscal-trabalhista",
    cta: "Conhecer a rotina",
  },
  {
    chamada: "Para quem tem uma questão a resolver",
    titulo: "Consultoria Estratégica",
    imagem: "/marca/consultoria-estrategica.jpg",
    destaques: [
      "Planejamento tributário para pagar menos, dentro da lei",
      "Levantamento e recuperação de créditos",
      "Transação, parcelamento e defesa em fiscalizações",
    ],
    href: "/solucoes/consultoria-estrategica",
    cta: "Conhecer a consultoria",
  },
];

const faq = [
  {
    pergunta: "Como sei se preciso da rotina ou da consultoria?",
    resposta:
      "A rotina cuida do que acontece todos os meses: escrituração, tributos, folha e obrigações no prazo. A consultoria entra quando surge uma questão específica, como uma fiscalização, um plano tributário ou créditos a recuperar. Se a empresa ainda não tem a parte contábil organizada, o caminho natural é começar pela rotina.",
  },
  {
    pergunta: "E se eu precisar das duas ao mesmo tempo?",
    resposta:
      "É mais comum do que parece. Uma fiscalização, por exemplo, pode chegar num momento em que a rotina também precisa continuar. Nesses casos as duas frentes andam juntas, com a mesma equipe e sem abrir mão de prazos.",
  },
  {
    pergunta: "Como começa o trabalho?",
    resposta:
      "Com uma conversa para entender a empresa: atividade, porte, regime tributário e o momento atual. A partir dela montamos o plano, seja para assumir a rotina, seja para desenhar um trabalho de consultoria específico.",
  },
  {
    pergunta: "Ficar sem contador durante a troca é um risco?",
    resposta:
      "Não. A transição é conduzida para que nenhuma obrigação fique descoberta: pedimos os arquivos ao contador anterior, conferimos a situação fiscal e societária e assumimos a partir da competência combinada.",
  },
];

export default function Solucoes() {
  return (
    <>
      <section className={estilos.hero}>
        <Container>
          <p className={estilos.rotulo}>Soluções</p>
          <h1 className={estilos.titulo}>
            Contabilidade para o dia a dia e para a estratégia do seu negócio.
          </h1>
          <div className={estilos.acoes}>
            <Botao
              href={whatsappLink("Olá! Quero entender qual solução a Greentax recomenda para a minha empresa.")}
              externo
              variante="claro"
              porte="lg"
            >
              <Whatsapp className={p.iconeBotao} />
              Quero conversar
            </Botao>
          </div>
        </Container>
      </section>

      <Revelar>
        <Section className={estilos.deslizaEsquerda}>
          <CabecalhoSecao
            rotulo="Nossos serviços"
            titulo="Do que a sua empresa precisa agora?"
            className={estilos.cabecalhoCentral}
          />
          <div className={estilos.servicos}>
            {servicos.map((servico) => (
              <article key={servico.titulo} className={estilos.servico}>
                <Image
                  src={servico.imagem}
                  alt=""
                  fill
                  sizes="(min-width: 900px) 720px, 100vw"
                  className={estilos.servicoImagem}
                />
                <div className={estilos.servicoConteudo}>
                  <p className={estilos.servicoChamada}>{servico.chamada}</p>
                  <h3 className={estilos.servicoTitulo}>{servico.titulo}</h3>
                  <div className={estilos.servicoDestaques}>
                    <ul>
                      {servico.destaques.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <Botao href={servico.href} variante="claro">
                    {servico.cta}
                  </Botao>
                </div>
              </article>
            ))}
          </div>
        </Section>
      </Revelar>

      <Revelar>
        <Section fundo="papel2" className={estilos.secaoFaq}>
          <div className={estilos.textosEsquerda}>
            <CabecalhoSecao
              rotulo="Perguntas frequentes"
              titulo="Dúvidas de quem está decidindo"
            />
          </div>
          <FAQ itens={faq} className={estilos.cartoesEsquerda} />
        </Section>
      </Revelar>
    </>
  );
}