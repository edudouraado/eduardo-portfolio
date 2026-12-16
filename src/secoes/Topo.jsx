import { useEffect, useRef } from 'react'
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import { FiMail } from 'react-icons/fi'
import { MapaLojas } from '../componentes/MapaLojas'
import { MenuCurriculos } from '../componentes/MenuCurriculos'
import { CONTATO } from '../dados'
import { semMovimento } from '../lib/preferencias'

const REDES = [
  { nome: 'GitHub', href: CONTATO.github, Icone: FaGithub },
  { nome: 'LinkedIn', href: CONTATO.linkedin, Icone: FaLinkedin },
  { nome: 'WhatsApp', href: CONTATO.whatsapp, Icone: FaWhatsapp },
  { nome: 'E-mail', href: `mailto:${CONTATO.email}`, Icone: FiMail },
]

export function Topo() {
  const foto = useRef(null)
  const curva = useRef(null)
  const mapa = useRef(null)

  // Uma leva de entregas sai de trás da foto assim que ela termina de entrar
  useEffect(() => {
    const espera = setTimeout(() => mapa.current?.disparar(18), 1100)
    return () => clearTimeout(espera)
  }, [])

  // Profundidade: a foto e a curva se movem em sentidos opostos, seguindo o mouse
  const mover = (evento) => {
    if (evento.pointerType !== 'mouse') return
    const x = semMovimento() ? 0 : evento.clientX / window.innerWidth - 0.5
    foto.current.style.transform = `translateX(${(x * -18).toFixed(1)}px)`
    curva.current.style.transform = `translateX(${(x * 26).toFixed(1)}px)`
  }

  return (
    <section id="topo" onPointerMove={mover} className="relative overflow-hidden">
      <MapaLojas ref={mapa} className="absolute inset-0 size-full" />
      <div className="conteudo relative grid items-end gap-x-10 lg:min-h-[min(46rem,calc(100svh-4.2rem))] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="flex flex-col items-start gap-6 self-center pb-12 pt-12 lg:py-14">
          <h1 className="titulo text-[clamp(2.4rem,5.3vw,4.5rem)] font-extrabold leading-[0.98]">
            <span className="linha-sobe"><span>Conheço a operação</span></span>{' '}
            <span className="linha-sobe"><span style={{ animationDelay: '.12s' }}>por dentro.</span></span>{' '}
            <span className="linha-sobe"><span style={{ animationDelay: '.24s' }} className="text-destaque">Depois, automatizo.</span></span>
          </h1>
          <p className="corpo text-xl">
            Oi, eu sou o <strong className="text-texto">Eduardo Dourado</strong>, Analista Júnior de Gestão de Estoque e
            Desenvolvedor em Fortaleza. Trabalho na SB Farma, uma rede com mais de 40 farmácias, e escrevo o Python e o SQL que
            tiram o trabalho repetitivo do caminho.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <a href="#destaques" className="botao botao-cheio">Ver projetos</a>
            <MenuCurriculos />
          </div>
          <p className="text-[1.0625rem] text-suave">Busco vaga em Dados/BI ou Back-end Python, de preferência remota.</p>
          <ul className="flex gap-2.5">
            {REDES.map(({ nome, href, Icone }) => (
              <li key={nome}>
                <a href={href} aria-label={nome} title={nome} className="grid size-12 place-items-center rounded-lg border-2 border-linha bg-fundo transition-colors hover:border-destaque hover:text-destaque">
                  <Icone className="size-5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto flex w-full max-w-[25rem] items-end sm:max-w-[30rem] lg:max-w-[34rem]">
          <div ref={curva} aria-hidden="true" className="absolute inset-x-0 bottom-0 top-[7%] transition-transform duration-300 ease-out">
            <div className="curva-d size-full rounded-tr-[999rem] bg-destaque" />
          </div>
          <div ref={foto} className="relative w-full transition-transform duration-300 ease-out">
            <img
              src="/eduardo.webp"
              alt="Eduardo Dourado sorrindo, de óculos e braços cruzados"
              width="1000"
              height="1325"
              fetchPriority="high"
              className="foto-entra block h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
