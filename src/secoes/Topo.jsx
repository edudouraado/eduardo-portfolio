import { useRef } from 'react'
import { DemoRotanota } from '../componentes/DemoRotanota'
import { MapaLojas } from '../componentes/MapaLojas'
import { CONTATO } from '../dados'
import { semMovimento } from '../lib/preferencias'

export function Topo() {
  const mapa = useRef(null)
  const aparelho = useRef(null)

  // O celular inclina de leve acompanhando o mouse
  const inclinar = (evento) => {
    if (evento.pointerType !== 'mouse') return
    const caixa = evento.currentTarget.getBoundingClientRect()
    const x = (evento.clientX - caixa.left) / caixa.width
    const y = (evento.clientY - caixa.top) / caixa.height
    aparelho.current.style.transform = semMovimento()
      ? ''
      : `perspective(1100px) rotateY(${((x - 0.7) * 14).toFixed(1)}deg) rotateX(${((0.5 - y) * 9).toFixed(1)}deg)`
  }

  return (
    <section id="topo" onPointerMove={inclinar} className="relative overflow-hidden">
      <MapaLojas ref={mapa} className="absolute inset-0 size-full" />
      <div className="conteudo relative grid items-center gap-x-16 gap-y-12 pb-16 pt-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:pt-14">
        <div className="flex flex-col items-start gap-6">
          <h1 className="titulo text-[clamp(2.4rem,6vw,4.8rem)] font-extrabold leading-[0.98]">
            <span className="linha-sobe"><span>Conheço a operação</span></span>{' '}
            <span className="linha-sobe"><span style={{ animationDelay: '.12s' }}>por dentro.</span></span>{' '}
            <span className="linha-sobe"><span style={{ animationDelay: '.24s' }} className="text-destaque">Depois, automatizo.</span></span>
          </h1>
          <p className="corpo text-xl">
            Oi, eu sou o Eduardo. Trabalho na gestão de estoque da SB Farma, uma rede com mais de 40 farmácias, e escrevo o
            Python e o SQL que tiram o trabalho repetitivo do caminho.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <a href="#projetos" className="botao botao-cheio">Ver projetos</a>
            <a href={`mailto:${CONTATO.email}`} className="botao botao-linha bg-fundo">Falar comigo</a>
          </div>
          <p className="text-[1.0625rem] text-suave">
            Busco vaga em Dados/BI ou Back-end Python, de preferência remota. Moro em Fortaleza.
          </p>
        </div>
        <div className="flex flex-col items-center gap-4">
          <div ref={aparelho} className="flex w-full justify-center transition-transform duration-200 ease-out">
            <DemoRotanota aoDisparar={(quantidade) => mapa.current.disparar(quantidade)} />
          </div>
          <p className="max-w-[32ch] text-center text-suave">Este é o Rotanota, app que eu criei. Pode usar: marque uma nota.</p>
        </div>
      </div>
    </section>
  )
}
