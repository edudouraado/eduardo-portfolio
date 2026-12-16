import { Animado } from '../componentes/Animado'
import { EXPERIENCIA } from '../dados'

export function Experiencia() {
  return (
    <section id="experiencia" className="conteudo flex flex-col gap-14 py-20 lg:py-24">
      <Animado como="h2" tipo="abre" className="titulo-secao">Experiência</Animado>
      <div className="relative">
        <div aria-hidden="true" className="absolute bottom-3 left-[.4375rem] top-3 w-1 bg-linha md:left-[14.4375rem]">
          <div className="linha-tempo size-full bg-destaque" />
        </div>
        <ol className="relative flex flex-col gap-12">
          {EXPERIENCIA.map(({ periodo, cargo, lugar, texto }) => (
            <li key={periodo} className="relative grid gap-x-[4.5rem] gap-y-1.5 pl-9 md:grid-cols-[12rem_minmax(0,1fr)] md:pl-0">
              <span aria-hidden="true" className="absolute left-0 top-1.5 size-[1.125rem] rounded-full border-4 border-destaque bg-fundo md:left-[14rem]" />
              <p className="text-[1.0625rem] text-suave md:pt-1 md:text-right">{periodo}</p>
              <Animado tipo="direita" className="flex flex-col gap-1.5">
                <h3 className="titulo text-[1.75rem] leading-tight">{cargo}</h3>
                <p className="text-[1.0625rem] font-semibold text-destaque">{lugar}</p>
                <p className="corpo">{texto}</p>
              </Animado>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
