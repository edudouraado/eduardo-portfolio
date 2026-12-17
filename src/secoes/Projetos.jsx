import { useRef } from 'react'
import { FiCheck } from 'react-icons/fi'
import { Animado, Porcentagem, Sequencia } from '../componentes/Animado'
import { DemoRotanota } from '../componentes/DemoRotanota'
import { MapaLojas } from '../componentes/MapaLojas'
import { ROTANOTA } from '../dados'

export function Projetos() {
  return (
    <>
      <DestaqueRotanota />
      <Dados />
      <Automacao />
    </>
  )
}

function DestaqueRotanota() {
  const mapa = useRef(null)

  return (
    <section
      id="projetos"
      className="sobre-rota relative overflow-hidden bg-rota text-white"
      style={{ '--destaque': '#8FA9E0', '--apoio': '#F6C518' }}
    >
      <MapaLojas ref={mapa} className="absolute inset-0 size-full" />
      <div className="conteudo relative grid items-center gap-x-[4.5rem] gap-y-14 py-20 lg:grid-cols-[minmax(0,1fr)_20.6rem] lg:py-24">
        <Animado tipo="esquerda" className="flex flex-col items-start gap-6">
          <h2 className="titulo text-[clamp(3.5rem,8vw,6.75rem)] font-extrabold leading-[0.95]">Rotanota</h2>
          <p className="max-w-[32ch] text-2xl leading-snug">O romaneio de papel virou um toque no celular do motorista.</p>
          <p className="corpo !text-rota-texto">
            No papel, a lista de coletas e entregas entre lojas é montada à mão, volta ilegível ou incompleta, e achar uma
            nota antiga vira busca numa pilha. No Rotanota, a lista vem do sistema da empresa e cada etapa fica registrada com
            data, hora e responsável.
          </p>
          <Tecnologias className="!text-rota-texto">Python, FastAPI, SQLite ou PostgreSQL, PWA, Docker, pytest</Tecnologias>
          <div className="flex flex-wrap gap-3.5">
            <a href="/rotanota/" className="botao botao-rota">Ver o projeto</a>
            <a href={ROTANOTA.codigo} className="botao botao-rota-linha bg-rota">Código no GitHub</a>
          </div>
        </Animado>
        <Animado tipo="direita" className="flex flex-col items-center gap-4">
          <DemoRotanota aoDisparar={(quantidade) => mapa.current.disparar(quantidade)} />
          <p className="max-w-[32ch] text-center text-rota-texto">Pode usar: marque uma nota e faça a entrega.</p>
        </Animado>
      </div>
    </section>
  )
}

function Dados() {
  return (
    <section id="dados" className="conteudo flex flex-col gap-20 pb-16 pt-24 lg:pt-28">
      <Animado como="h2" tipo="abre" className="titulo-secao">Dados que respondem uma pergunta</Animado>

      <Ciclo />

      <article id="bussola" className="grid scroll-mt-24 items-center gap-x-[4.5rem] gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
        <div className="flex flex-col gap-[1.125rem]">
          <h3 className="titulo text-[clamp(2.75rem,5vw,4rem)] font-extrabold leading-none">Bússola Estoque</h3>
          <p className="text-[1.375rem] leading-snug">O que sobra nesta loja e falta em outra?</p>
          <p className="corpo">
            O painel encontra produto parado, em excesso ou perto de vencer e sugere para qual loja mandar. A loja de origem nunca
            fica zerada, e a de destino não recebe mais do que vende em 90 dias.
          </p>
          <p className="corpo !text-[1.0625rem]">
            Versão pública de uma ferramenta que uso no trabalho, com uma rede fictícia de 40 lojas e 2.600 produtos.
          </p>
          <Tecnologias>Python, NumPy, JavaScript, Chart.js</Tecnologias>
          <div className="flex flex-wrap gap-3.5">
            <a href="https://bussola-estoque-demo.vercel.app" className="botao botao-cheio">Abrir o painel</a>
            <a href="https://github.com/edudouraado/bussola-estoque-demo" className="botao botao-linha">Código</a>
          </div>
        </div>
        <Animado tipo="direita" className="order-first lg:order-none">
          <a href="https://bussola-estoque-demo.vercel.app" aria-label="Abrir o painel da Bússola Estoque" className="block overflow-hidden rounded-xl border-2 border-linha transition-colors hover:border-destaque">
            <img
              src="/projects/bussola-estoque.webp"
              alt="Painel da Bússola Estoque com indicadores, evolução do estoque parado e ranking de lojas, com dados fictícios"
              width="1440"
              height="940"
              loading="lazy"
              className="h-auto w-full"
            />
          </a>
        </Animado>
      </article>

      <article id="conversao" className="grid scroll-mt-24 items-center gap-x-[4.5rem] gap-y-10 border-y-2 border-linha py-14 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="flex flex-col gap-[1.125rem]">
          <h3 className="titulo text-[2.375rem] leading-tight">Conversão e Giro</h3>
          <p className="text-[1.375rem] leading-snug">O produto transferido para outra loja vende mesmo?</p>
          <Porcentagem valor={67.6} className="titulo text-[clamp(5.25rem,11vw,9.25rem)] font-extrabold leading-[0.88] text-destaque" />
          <p className="corpo">
            das unidades transferidas foram vendidas na loja de destino. São 9.555 itens de nota de 40 lojas, entre 1º de
            setembro e 10 de dezembro de 2026.
          </p>
          <Tecnologias>SQL avançado, PostgreSQL, FastAPI</Tecnologias>
        </div>
        <div className="mx-auto flex w-full max-w-[24rem] flex-col gap-4">
          <CemQuadrados preenchidos={67.6} />
          <p className="text-suave">De cada 100 unidades que mudaram de loja, quase 68 venderam.</p>
        </div>
      </article>

      <article id="brasileirao" className="grid scroll-mt-24 items-center gap-x-[4.5rem] gap-y-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <Animado
          como="img"
          tipo="esquerda"
          src="/projects/brasileirao.webp"
          alt="Painel do BI Brasileirão com indicadores, aproveitamento por time e desempenho em casa e fora"
          width="1080"
          height="696"
          loading="lazy"
          className="h-auto w-full rounded-xl border border-linha"
        />
        <div className="flex flex-col gap-[1.125rem]">
          <h3 className="titulo text-[2.375rem] leading-tight">BI Brasileirão</h3>
          <p className="text-[1.375rem] leading-snug">Quanto pesa jogar em casa?</p>
          <Barra nome="Fortaleza em casa, 2024" valor={82.5} cor="bg-destaque" />
          <Barra nome="Fortaleza fora, 2024" valor={36.8} cor="bg-apoio" />
          <p className="corpo !text-[1.0625rem]">
            Aproveitamento de pontos. O painel reúne 8.785 partidas da Série A, de 2003 a 2024, em Power BI, DAX e Python.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <a href="/demos/brasileirao.html" className="botao botao-cheio">Abrir o painel</a>
            <a href="https://github.com/edudouraado/BI_Brasileirao" className="botao botao-linha">Código</a>
          </div>
        </div>
      </article>
    </section>
  )
}

const CICLO = [
  { nome: 'Bússola Estoque', papel: 'decide o que mandar e para onde', href: '#bussola' },
  { nome: 'Rotanota', papel: 'acompanha a coleta e a entrega', href: '#projetos' },
  { nome: 'Conversão e Giro', papel: 'mede se o produto vendeu', href: '#conversao' },
]

/** Mostra como três projetos cobrem a mesma transferência, do começo ao fim. */
function Ciclo() {
  return (
    <div className="-mt-10 flex flex-col gap-6">
      <p className="corpo text-xl">Três projetos, uma transferência entre lojas do começo ao fim:</p>
      <ol className="grid gap-4 md:grid-cols-3">
        {CICLO.map(({ nome, papel, href }, i) => (
          <Animado como="li" tipo="esquerda" atraso={i * 180} key={nome}>
            <a href={href} className="flex h-full items-start gap-4 rounded-xl bg-painel p-5 transition-colors hover:bg-linha">
              <span aria-hidden="true" className="titulo grid size-11 flex-none place-items-center rounded-full bg-destaque text-xl text-sobre-destaque">{i + 1}</span>
              <span className="text-lg leading-snug">
                <strong className="block">{nome}</strong>
                <span className="text-suave">{papel}</span>
              </span>
            </a>
          </Animado>
        ))}
      </ol>
    </div>
  )
}

function Automacao() {
  return (
    <section id="automacao" className="conteudo flex flex-col gap-16 pb-24 pt-16 lg:pb-28">
      <Animado como="h2" tipo="abre" className="titulo-secao">Horas de conferência em minutos</Animado>

      <div className="grid gap-x-[4.5rem] gap-y-16 lg:grid-cols-2">
        <article className="flex flex-col gap-[1.125rem]">
          <Sequencia passo={40} role="img" aria-label="Quarenta lojas conferidas" className="grid grid-cols-10 gap-2">
            {Array.from({ length: 40 }, (_, i) => (
              <span key={i} className="grid aspect-square place-items-center rounded-[5px] bg-destaque text-sobre-destaque">
                <FiCheck strokeWidth={3.5} />
              </span>
            ))}
          </Sequencia>
          <h3 className="titulo text-[2.125rem] leading-tight">Auditoria de Estoque</h3>
          <p className="corpo">
            API que cruza notas fiscais com a contagem física das filiais. Conferir 40 lojas levava horas ou dias e passou a
            levar poucos minutos.
          </p>
          <Tecnologias>Python, FastAPI, PostgreSQL</Tecnologias>
        </article>

        <article className="flex flex-col gap-[1.125rem]">
          <div aria-hidden="true" className="flex min-h-[11.9rem] flex-col justify-center gap-3.5 rounded-xl border-2 border-linha bg-painel px-5 py-4">
            <Animado como="pre" tipo="abre" className="whitespace-pre-wrap font-mono">
              {'<rastro><nLote>A1234</nLote>\n<dVal>2027-03-31</dVal></rastro>'}
            </Animado>
            <Animado tipo="esquerda" atraso={700} className="flex flex-wrap gap-2 font-bold text-sobre-destaque">
              <span className="rounded-md bg-destaque px-3.5 py-2.5">Lote A1234</span>
              <span className="rounded-md bg-destaque px-3.5 py-2.5">Vence em 31/03/2027</span>
            </Animado>
          </div>
          <h3 className="titulo text-[2.125rem] leading-tight">Automação Fiscal</h3>
          <p className="corpo">
            Lê os XMLs das notas fiscais e rastreia lotes e validades. Já processou mais de 30 mil notas em um único ciclo.
          </p>
          <Tecnologias>Python, Pandas, XML</Tecnologias>
        </article>
      </div>

      <div id="outros" className="grid scroll-mt-24 gap-x-[4.5rem] gap-y-8 border-t-2 border-linha pt-11 lg:grid-cols-2">
        <Menor nome="Openest" situacao="em andamento" link={{ texto: 'Ver demo', href: 'https://openest-web.vercel.app/' }}>
          Plataforma social feita por um time de 4 pessoas. Cuido do chat em tempo real, do front-end e de parte do back-end.
        </Menor>
        <Menor nome="Synapse 3D" situacao="protótipo" link={{ texto: 'Ver código', href: 'https://github.com/edudouraado/synapse3d' }}>
          Projeto pessoal de visão computacional: usa câmeras de loja para mostrar por onde os clientes passam e onde param.
        </Menor>
      </div>
    </section>
  )
}

function Menor({ nome, situacao, link, children }) {
  return (
    <article className="flex flex-col gap-2">
      <h3 className="titulo text-[1.625rem]">
        {nome} <span className="font-medium text-suave">{situacao}</span>
      </h3>
      <p className="corpo !text-[1.0625rem]">
        {children} <a href={link.href} aria-label={`${link.texto} do ${nome}`} className="link">{link.texto}</a>
      </p>
    </article>
  )
}

function Tecnologias({ className = '', children }) {
  return <p className={`text-suave ${className}`}>{children}</p>
}

function CemQuadrados({ preenchidos }) {
  const inteiros = Math.floor(preenchidos)
  const parte = Math.round((preenchidos - inteiros) * 100)
  const fundo = (i) => {
    if (i < inteiros) return 'var(--destaque)'
    if (i > inteiros) return 'var(--linha)'
    return `linear-gradient(90deg, var(--destaque) ${parte}%, var(--linha) ${parte}%)`
  }
  return (
    <Sequencia role="img" aria-label={`${preenchidos.toLocaleString('pt-BR')} de 100 quadrados preenchidos`} className="grid grid-cols-10 gap-1.5">
      {Array.from({ length: 100 }, (_, i) => (
        <span key={i} className="aspect-square rounded-[3px]" style={{ background: fundo(i) }} />
      ))}
    </Sequencia>
  )
}

function Barra({ nome, valor, cor }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between">
        <span className="text-[1.0625rem] font-semibold">{nome}</span>
        <Porcentagem valor={valor} className="titulo text-[2.125rem] leading-none" />
      </div>
      <div aria-hidden="true" className="h-[1.125rem] overflow-hidden rounded bg-linha">
        <Animado tipo="cresce" className={`h-full origin-left ${cor}`} style={{ width: `${valor}%` }} />
      </div>
    </div>
  )
}
