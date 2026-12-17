import { useState } from 'react'
import { VAGAS } from '../dados'
import { semMovimento } from '../lib/preferencias'

/** Quem contrata escolhe a vaga e vê as provas e o currículo certos para ela. */
export function Vaga() {
  const [id, setId] = useState(VAGAS[0].id)
  const vaga = VAGAS.find((v) => v.id === id)

  return (
    <section id="destaques" className="bg-painel">
      <div className="conteudo flex flex-col gap-8 py-16 lg:py-[4.5rem]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <h2 className="titulo text-[clamp(2rem,3.8vw,2.9rem)] leading-tight">Qual vaga você quer preencher?</h2>
          <div role="group" aria-label="Escolha a vaga" className="flex flex-wrap gap-2.5">
            {VAGAS.map((v) => (
              <button
                key={v.id}
                type="button"
                aria-pressed={v.id === id}
                onClick={() => setId(v.id)}
                className={`min-h-12 rounded-lg border-2 border-destaque px-[1.125rem] text-[1.0625rem] font-bold transition-colors ${
                  v.id === id ? 'bg-destaque text-sobre-destaque' : 'hover:bg-fundo'
                }`}
              >
                {v.nome}
              </button>
            ))}
          </div>
        </div>
        <p aria-live="polite" className="max-w-[60ch] text-xl">{vaga.frase}</p>
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {vaga.provas.map((prova, i) => (
            <Prova key={`${id}-${prova.projeto}`} prova={prova} ordem={i} />
          ))}
        </ul>
        <div className="flex flex-wrap gap-3.5">
          <a href={vaga.curriculo.href} download className="botao botao-cheio">{vaga.curriculo.texto}</a>
          {vaga.demo && <a href={vaga.demo.href} className="botao botao-linha">{vaga.demo.texto}</a>}
        </div>
      </div>
    </section>
  )
}

function Prova({ prova, ordem }) {
  // Remonta a cada troca de vaga (key), então a animação roda de novo
  const animar = (elemento) => {
    if (!elemento || semMovimento()) return
    elemento.animate([{ transform: 'translateY(40px)', opacity: 0 }, {}], {
      duration: 550,
      delay: ordem * 90,
      easing: 'cubic-bezier(.2,.8,.2,1)',
      fill: 'backwards',
    })
  }

  return (
    <li ref={animar}>
      <a href={prova.href} className="group flex flex-col gap-2.5 border-t-4 border-destaque pt-[1.125rem]">
        <strong className="titulo text-[4rem] font-extrabold leading-[0.95]">{prova.numero}</strong>
        <span className="text-lg leading-snug">{prova.texto}</span>
        <span className="font-semibold text-destaque underline underline-offset-2 group-hover:text-texto">{prova.projeto}</span>
      </a>
    </li>
  )
}
