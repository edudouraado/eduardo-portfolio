import { useState } from 'react'
import { Animado } from './componentes/Animado'
import { Pagina } from './componentes/Pagina'
import { PapelOuApp } from './componentes/PapelOuApp'
import { CONTATO, ROTANOTA } from './dados'

const LINKS = [{ texto: 'Voltar aos projetos', href: '/#projetos' }]

const DESCRICOES = {
  Resumo:
    'O motorista abre o app no celular, escolhe a loja em que está e toca em Coletei ou Entreguei. Quem está no escritório vê na hora o que falta, o que atrasou e quem fez cada etapa. No fim do dia, cada loja pode receber um relatório com o que saiu e o que chegou.',
  'Detalhes técnicos':
    'API em FastAPI que lê o ERP por um conector SQL somente leitura e grava as movimentações em um banco próprio, SQLite ou PostgreSQL. O front-end é uma PWA em HTML, CSS e JavaScript puro. Treze testes em pytest rodam no GitHub Actions a cada envio, e o Docker sobe tudo com um comando.',
}

export default function PaginaRotanota() {
  return (
    <Pagina inicio="/" links={LINKS}>
      <Abertura />
      <AntesDepois />
      <PassoAPasso />
      <Decisoes />
    </Pagina>
  )
}

function Abertura() {
  const [nivel, setNivel] = useState('Resumo')

  return (
    <section className="sobre-rota bg-rota text-white">
      <div className="conteudo grid items-center gap-x-16 gap-y-12 pb-20 pt-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="flex flex-col items-start gap-6">
          <h1 className="titulo text-[clamp(3.75rem,11vw,9.25rem)] font-extrabold leading-[0.92]">
            <span className="linha-sobe"><span>Rotanota</span></span>
          </h1>
          <p className="max-w-[30ch] text-[1.625rem] leading-snug">Coleta e entrega de notas fiscais entre lojas, sem papel.</p>
          <div role="group" aria-label="Nível de detalhe" className="inline-flex gap-1 rounded-[.625rem] bg-[#0B1529] p-1">
            {Object.keys(DESCRICOES).map((nome) => (
              <button
                key={nome}
                type="button"
                aria-pressed={nome === nivel}
                onClick={() => setNivel(nome)}
                className={`min-h-[2.875rem] rounded-md px-4 font-bold transition-colors sm:px-5 ${nome === nivel ? 'bg-rota-amarelo text-rota-tinta' : 'text-white'}`}
              >
                {nome}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="corpo min-h-[11rem] !text-rota-texto">{DESCRICOES[nivel]}</p>
          <a href={ROTANOTA.codigo} className="botao botao-rota">Código no GitHub</a>
          <p className="text-rota-texto">Projeto individual, 2026. Em fase de teste. Telas com dados fictícios.</p>
        </div>
        <Tela nome="coletas" alt="Lista de coletas do Rotanota, agrupada por loja" className="mx-auto w-full max-w-[20.6rem]" />
      </div>
    </section>
  )
}

function AntesDepois() {
  return (
    <section className="conteudo grid items-center gap-x-[5.5rem] gap-y-12 pb-16 pt-24 lg:grid-cols-[minmax(0,1fr)_21.25rem]">
      <div className="flex flex-col gap-9">
        <Animado como="h2" tipo="abre" className="titulo-secao">O papel sumia com a informação</Animado>
        <table className="w-full text-left text-xl leading-snug">
          <thead className="sr-only">
            <tr><th scope="col">No papel</th><th scope="col">No Rotanota</th></tr>
          </thead>
          <tbody>
            {ROTANOTA.antesDepois.map(([antes, depois], i) => (
              <Animado como="tr" key={antes} atraso={i * 70} className="block border-t-2 border-linha py-5 md:table-row md:py-0">
                <td className="block text-suave md:table-cell md:w-1/2 md:py-5 md:pr-8">{antes}</td>
                <td className="block pt-1 font-bold md:table-cell md:py-5">{depois}</td>
              </Animado>
            ))}
          </tbody>
        </table>
      </div>
      <Animado tipo="direita" className="mx-auto w-full max-w-[21.25rem]">
        <PapelOuApp />
      </Animado>
    </section>
  )
}

function PassoAPasso() {
  const [atual, setAtual] = useState(0)
  const { passos } = ROTANOTA

  return (
    <section className="conteudo grid items-center gap-x-[5.5rem] gap-y-12 pb-28 pt-12 lg:grid-cols-[minmax(0,1fr)_21.25rem]">
      <div className="flex flex-col gap-7">
        <Animado como="h2" tipo="abre" className="titulo-secao">Uma entrega, do começo ao fim</Animado>
        <ol className="flex flex-col gap-2.5">
          {passos.map(({ titulo, texto }, i) => (
            <li key={titulo}>
              <button
                type="button"
                aria-pressed={i === atual}
                onClick={() => setAtual(i)}
                className={`min-h-[5.25rem] w-full rounded-[.625rem] border-2 px-5 py-4 text-left text-lg leading-snug transition-colors ${
                  i === atual ? 'border-destaque bg-painel' : 'border-linha hover:border-destaque'
                }`}
              >
                <strong className="block text-[1.3rem]">{i + 1}. {titulo}</strong>
                {texto}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div role="img" aria-label={`Tela do Rotanota: ${passos[atual].titulo}`} className="aparelho relative mx-auto aspect-[780/1688] w-full max-w-[21.25rem]">
        {passos.map(({ imagem }, i) => (
          <img
            key={imagem}
            src={`/projects/rotanota/${imagem}.webp`}
            alt=""
            width="780"
            height="1688"
            loading="lazy"
            className="absolute inset-0 size-full object-cover transition duration-500"
            style={{ opacity: i === atual ? 1 : 0, transform: `translateX(${Math.sign(i - atual) * 30}%)` }}
          />
        ))}
      </div>
    </section>
  )
}

function Decisoes() {
  return (
    <section className="sobre-rota bg-rota text-white">
      <div className="conteudo flex flex-col gap-12 py-24">
        <Animado como="h2" tipo="abre" className="titulo-secao">Decisões que tomei</Animado>
        <div className="grid gap-x-16 gap-y-11 lg:grid-cols-2">
          {ROTANOTA.decisoes.map(([titulo, texto]) => (
            <Animado key={titulo} className="flex flex-col gap-2">
              <h3 className="titulo text-[1.75rem] leading-tight">{titulo}</h3>
              <p className="corpo !text-rota-texto">{texto}</p>
            </Animado>
          ))}
        </div>
        <div className="flex flex-col gap-3.5 border-t-2 border-rota-linha pt-11">
          <h2 className="titulo text-[2.375rem]">O que vem depois</h2>
          <p className="corpo !text-rota-texto">
            Ler o código de barras da nota pela câmera, sugerir a ordem das paradas e medir o tempo entre emissão, coleta e
            entrega.
          </p>
        </div>
        <div className="flex flex-wrap gap-3.5">
          <a href="/#projetos" className="botao botao-rota">Ver outros projetos</a>
          <a href={`mailto:${CONTATO.email}`} className="botao botao-rota-linha">Falar comigo</a>
        </div>
      </div>
    </section>
  )
}

function Tela({ nome, alt, className }) {
  return (
    <img src={`/projects/rotanota/${nome}.webp`} alt={alt} width="780" height="1688" className={`aparelho h-auto object-cover ${className}`} />
  )
}
