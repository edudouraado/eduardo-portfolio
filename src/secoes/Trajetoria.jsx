import { Animado } from '../componentes/Animado'
import { FOTO, TRAJETORIA } from '../dados'

export function Trajetoria() {
  return (
    <section id="trajetoria" className="bg-painel">
      <div className="conteudo grid items-start gap-x-[4.5rem] gap-y-14 pb-20 pt-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
        <div className="flex flex-col gap-6">
          <Animado como="h2" tipo="abre" className="titulo-secao">Do Direito ao código</Animado>
          <p className="corpo">
            No Direito aprendi a ler regra com cuidado e a desconfiar de documento incompleto. Na farmácia, encontrei notas,
            estoques e processos que pediam exatamente isso, só que em escala. Foi aí que a programação virou meu trabalho.
          </p>
          {FOTO && (
            <img src={FOTO} alt="Eduardo Dourado" width="800" height="1000" loading="lazy" className="aspect-[4/5] h-auto w-full max-w-[25rem] rounded-xl object-cover" />
          )}
          <dl className="flex flex-col gap-3 text-[1.0625rem] leading-relaxed text-suave">
            <Detalhe termo="Ferramentas do dia a dia">SQL, PostgreSQL, Python, Pandas, FastAPI, Power BI, DAX, React, Node.js, Git e Docker.</Detalhe>
            <Detalhe termo="Idiomas">Inglês intermediário e espanhol básico.</Detalhe>
            <Detalhe termo="Certificados">Python e Python Development, pela FIAP.</Detalhe>
          </dl>
        </div>

        <div className="relative">
          <Animado tipo="desce" aria-hidden="true" className="absolute bottom-6 left-[.4375rem] top-3 w-1 origin-top bg-linha" />
          <ol className="relative flex flex-col gap-9">
            {TRAJETORIA.map(({ periodo, titulo, lugar, texto }) => (
              <Animado como="li" key={titulo} className="relative flex flex-col gap-1.5 pl-[2.1rem]">
                <span aria-hidden="true" className="absolute left-0 top-1.5 size-[1.125rem] rounded-full border-4 border-destaque bg-painel" />
                <p className="text-suave">{periodo}</p>
                <h3 className="titulo text-[1.625rem] leading-tight">{titulo}</h3>
                <p className="text-[1.0625rem] font-semibold text-destaque">{lugar}</p>
                <p className="corpo !text-[1.0625rem]">{texto}</p>
              </Animado>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function Detalhe({ termo, children }) {
  return (
    <div>
      <dt className="inline font-bold text-texto">{termo}: </dt>
      <dd className="inline">{children}</dd>
    </div>
  )
}
