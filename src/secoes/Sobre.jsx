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
      <div className="conteudo grid items-start gap-x-[4.5rem] gap-y-14 py-20 lg:grid-cols-2 lg:py-24">
        <div className="flex flex-col gap-6">
          <Animado como="h2" tipo="abre" className="titulo-secao">Do Direito ao código</Animado>
          <p className="corpo">
            No Direito aprendi a ler regra com cuidado e a desconfiar de documento incompleto. Na farmácia, encontrei notas,
            estoques e processos que pediam exatamente isso, só que em escala. Foi aí que a programação virou meu trabalho.
          </p>
          <div className="mt-4 flex flex-col gap-5">
            <h3 className="titulo text-[1.625rem]">Formação</h3>
            {FORMACAO.map(({ curso, lugar, periodo }) => (
              <div key={curso} className="text-[1.0625rem] leading-relaxed">
                <p className="font-bold">{curso}</p>
                <p className="text-suave">{lugar}, {periodo}</p>
              </div>
            ))}
            <p className="corpo !text-[1.0625rem]">
              <strong className="text-texto">Certificados:</strong> Python e Python Development, pela FIAP.{' '}
              <strong className="text-texto">Idiomas:</strong> inglês intermediário e espanhol básico.
            </p>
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
    <div className="flex flex-col gap-7">
      <div className="flex flex-col gap-2">
        <h3 className="titulo text-[2rem] leading-tight">Stack</h3>
        <p className="text-suave">Toque em uma tecnologia para ver onde usei.</p>
      </div>
      {STACK.map(({ grupo, itens }) => (
        <div key={grupo} role="group" aria-label={grupo} className="flex flex-col gap-3">
          <p className="font-semibold">{grupo}</p>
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
      <p aria-live="polite" className="min-h-[7.5rem] rounded-xl bg-fundo px-5 py-4 text-lg leading-relaxed sm:min-h-[6rem]">
        <strong className="block text-destaque">{atual}</strong>
        {usos}
      </p>
    </div>
  )
}
