import { useState } from 'react'
import { FiBarChart2, FiDatabase } from 'react-icons/fi'
import { SiDocker, SiFastapi, SiGit, SiJavascript, SiNodedotjs, SiPandas, SiPostgresql, SiPython, SiReact, SiTailwindcss } from 'react-icons/si'
import { Animado } from '../componentes/Animado'
import { FORMACAO, STACK } from '../dados'

const ICONES = {
  SQL: FiDatabase,
  PostgreSQL: SiPostgresql,
  'Power BI': FiBarChart2,
  Pandas: SiPandas,
  Python: SiPython,
  FastAPI: SiFastapi,
  'Node.js': SiNodedotjs,
  Docker: SiDocker,
  React: SiReact,
  JavaScript: SiJavascript,
  'Tailwind CSS': SiTailwindcss,
  Git: SiGit,
}

export function Sobre() {
  return (
    <section id="sobre" className="bg-painel">
      <div className="conteudo flex flex-col gap-16 py-20 lg:py-24">
        <div className="grid items-start gap-x-[4.5rem] gap-y-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div className="flex flex-col gap-6">
            <Animado como="h2" tipo="abre" className="titulo-secao">Sobre mim</Animado>
            <p className="text-[1.375rem] font-semibold leading-snug">Do Direito ao código, passando pelo estoque de uma rede de farmácias.</p>
            <p className="corpo">
              No Direito aprendi a ler regra com cuidado e a desconfiar de documento incompleto. Na farmácia, encontrei notas,
              estoques e processos que pediam exatamente isso, só que em escala. Foi aí que a programação virou meu trabalho.
            </p>
          </div>
          <div className="flex flex-col gap-5 text-[1.0625rem] leading-relaxed lg:pt-3">
            <h3 className="titulo text-[1.625rem]">Formação</h3>
            {FORMACAO.map(({ curso, lugar, periodo }) => (
              <div key={curso}>
                <p className="font-bold">{curso}</p>
                <p className="text-suave">{lugar}, {periodo}</p>
              </div>
            ))}
            <div>
              <p className="font-bold">Certificados</p>
              <p className="text-suave">Python e Python Development, pela FIAP</p>
            </div>
            <div>
              <p className="font-bold">Idiomas</p>
              <p className="text-suave">Inglês intermediário e espanhol básico</p>
            </div>
          </div>
        </div>
        <Stack />
      </div>
    </section>
  )
}

/** Cada tecnologia mostra, ao toque, em que projeto foi usada. */
function Stack() {
  const [atual, setAtual] = useState('Python')
  const { usos } = STACK.flatMap(({ itens }) => itens).find(({ nome }) => nome === atual)

  return (
    <div className="flex flex-col gap-8 border-t-2 border-linha pt-12">
      <div className="flex flex-col gap-2">
        <Animado como="h2" tipo="abre" className="titulo text-[clamp(2rem,3.8vw,2.9rem)] leading-tight">Stack</Animado>
        <p className="text-lg text-suave">Toque em uma tecnologia para ver onde usei.</p>
      </div>
      <div className="grid gap-x-10 gap-y-8 md:grid-cols-3">
        {STACK.map(({ grupo, itens }) => (
          <div key={grupo} role="group" aria-label={grupo} className="flex flex-col gap-3.5">
            <p className="text-lg font-bold">{grupo}</p>
            <div className="flex flex-wrap gap-2.5">
              {itens.map(({ nome }, i) => {
                const Icone = ICONES[nome]
                const ativo = nome === atual
                return (
                  <Animado key={nome} tipo="salta" atraso={i * 60}>
                    <button
                      type="button"
                      aria-pressed={ativo}
                      onClick={() => setAtual(nome)}
                      className={`inline-flex min-h-12 items-center gap-2.5 rounded-lg border-2 px-4 font-semibold transition-colors ${
                        ativo ? 'border-destaque bg-destaque text-sobre-destaque' : 'border-linha bg-fundo hover:border-destaque'
                      }`}
                    >
                      <Icone className="size-5" aria-hidden="true" />
                      {nome}
                    </button>
                  </Animado>
                )
              })}
            </div>
          </div>
        ))}
      </div>
      <p aria-live="polite" className="min-h-[7.5rem] rounded-xl bg-fundo px-6 py-5 text-lg leading-relaxed sm:min-h-0">
        <strong className="text-destaque">{atual}:</strong> {usos}
      </p>
    </div>
  )
}
