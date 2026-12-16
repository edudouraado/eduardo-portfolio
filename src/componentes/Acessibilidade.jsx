import { useEffect, useRef, useState } from 'react'
import { FiMoon, FiSun } from 'react-icons/fi'

const BOTAO =
  'inline-flex min-h-[2.875rem] items-center gap-2 rounded-lg border-2 border-linha px-3.5 font-semibold text-texto transition-colors hover:border-destaque'

const ligado = (valor) => (valor ? 'Ligado' : 'Desligado')

export function Acessibilidade({ preferencias, mudar, restaurar }) {
  const [aberto, setAberto] = useState(false)
  const caixa = useRef(null)
  const gatilho = useRef(null)
  const { tema, letra, contraste, legivel, parado } = preferencias
  const claro = tema === 'claro'
  const trocarTema = () => mudar({ tema: claro ? 'escuro' : 'claro' })

  useEffect(() => {
    if (!aberto) return
    const aoClicarFora = (evento) => {
      if (!caixa.current.contains(evento.target)) setAberto(false)
    }
    document.addEventListener('pointerdown', aoClicarFora)
    return () => document.removeEventListener('pointerdown', aoClicarFora)
  }, [aberto])

  const aoTeclar = (evento) => {
    if (evento.key !== 'Escape' || !aberto) return
    setAberto(false)
    gatilho.current.focus()
  }

  const opcoes = [
    { nome: 'Tamanho do texto', valor: ['Normal', 'Grande', 'Maior'][letra], acao: () => mudar({ letra: (letra + 1) % 3 }) },
    { nome: 'Alto contraste', valor: ligado(contraste), ativo: contraste, acao: () => mudar({ contraste: !contraste }) },
    { nome: 'Fonte mais legível', valor: ligado(legivel), ativo: legivel, acao: () => mudar({ legivel: !legivel }) },
    { nome: 'Parar animações', valor: ligado(parado), ativo: parado, acao: () => mudar({ parado: !parado }) },
  ]

  return (
    <div ref={caixa} onKeyDown={aoTeclar} className="relative flex gap-2">
      <button type="button" onClick={trocarTema} aria-label={claro ? 'Mudar para tela escura' : 'Mudar para tela clara'} className={BOTAO}>
        {claro ? <FiMoon className="size-5" aria-hidden="true" /> : <FiSun className="size-5" aria-hidden="true" />}
      </button>
      <button
        ref={gatilho}
        type="button"
        onClick={() => setAberto(!aberto)}
        aria-expanded={aberto}
        aria-controls="painel-acessibilidade"
        aria-label="Opções de acessibilidade"
        className={BOTAO}
      >
        <IconeAcessibilidade />
      </button>

      {aberto && (
        <div
          id="painel-acessibilidade"
          role="group"
          aria-label="Acessibilidade"
          className="painel-abre absolute right-0 top-full mt-3 flex w-[min(20.5rem,calc(100vw-2.5rem))] flex-col gap-2.5 rounded-xl border-2 border-linha bg-painel p-5"
        >
          <p className="titulo text-[1.375rem]">Acessibilidade</p>
          {opcoes.map(({ nome, valor, ativo, acao }) => (
            <button key={nome} type="button" onClick={acao} aria-pressed={ativo} className={`${BOTAO} justify-between`}>
              <span>{nome}</span>
              <span className="text-destaque">{valor}</span>
            </button>
          ))}
          <button type="button" onClick={restaurar} className="min-h-[2.875rem] font-semibold underline underline-offset-2">
            Restaurar padrão
          </button>
        </div>
      )}
    </div>
  )
}

function IconeAcessibilidade() {
  return (
    <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="4" r="1.8" />
      <path d="M4 8.5l8 1.5 8-1.5M12 10v5M12 15l-3.5 6.5M12 15l3.5 6.5" />
    </svg>
  )
}
