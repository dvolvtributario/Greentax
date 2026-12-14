"use client";

import { useState, type CSSProperties } from "react";
import { Seta } from "@/components/ui/Icons";
import { servicosConsultoria } from "@/lib/conteudo";
import { whatsappLink } from "@/lib/site";
import estilos from "./PastasConsultoria.module.css";

export function PastasConsultoria() {
  // Índices das pastas, da que está na frente para a que está no fundo.
  const [ordem, setOrdem] = useState(() => servicosConsultoria.map((_, i) => i));

  const trazerParaFrente = (indice: number) =>
    setOrdem((atual) => [indice, ...atual.filter((i) => i !== indice)]);

  return (
    <div className={estilos.pilha}>
      {servicosConsultoria.map((pasta, indice) => {
        const posicao = ordem.indexOf(indice);
        const naFrente = posicao === 0;

        return (
          <div
            key={pasta.titulo}
            className={estilos.pasta}
            style={{ "--indice": indice, "--posicao": posicao } as CSSProperties}
          >
            <h3 className={estilos.titulo}>
              <button
                type="button"
                className={estilos.aba}
                aria-expanded={naFrente}
                aria-controls={`pasta-${indice}`}
                onClick={() => trazerParaFrente(indice)}
              >
                {pasta.titulo}
              </button>
            </h3>
            <div className={estilos.corpo}>
              <div
                id={`pasta-${indice}`}
                className={`${estilos.folha} ${naFrente ? "" : estilos.folhaOculta}`}
              >
                <ul className={estilos.lista}>
                  {pasta.itens.map(({ titulo, detalhe, icone: Icone }) => (
                    <li key={titulo}>
                      <a
                        href={whatsappLink(
                          `Olá! Vim pela página de Consultoria e quero saber mais sobre: ${titulo}.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={estilos.servico}
                      >
                        <Icone aria-hidden="true" size={30} strokeWidth={1.5} />
                        <span className={estilos.servicoTexto}>
                          <span className={estilos.servicoTitulo}>{titulo}</span>
                          {detalhe ? (
                            <span className={estilos.servicoDetalhe}>{detalhe}</span>
                          ) : null}
                        </span>
                        <Seta className={estilos.seta} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
