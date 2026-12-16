import { useState } from 'react'
import { FiCheck } from 'react-icons/fi'

const NOTAS = [
  { numero: 'NF 65179', rota: 'loja 08 para loja 12' },
  { numero: 'NF 79107', rota: 'loja 08 para loja 15' },
  { numero: 'NF 25908', rota: 'loja 08 para loja 21' },
]

const horaAtual = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

/** Versão jogável do Rotanota: marcar, coletar e entregar, com dados fictícios. */
export function DemoRotanota({ aoDisparar }) {
  const [marcadas, setMarcadas] = useState([])
  const [etapa, setEtapa] = useState('coleta') // coleta → rota → entregue
  const [hora, setHora] = useState('')
  const total = marcadas.length

  const alternar = (numero) =>
    setMarcadas((atual) => (atual.includes(numero) ? atual.filter((n) => n !== numero) : [...atual, numero]))

  const avancar = () => {
    if (etapa === 'coleta') {
      aoDisparar(10)
      setEtapa('rota')
    } else if (etapa === 'rota') {
      aoDisparar(26)
      setHora(horaAtual())
      setEtapa('entregue')
    } else {
      setMarcadas([])
      setEtapa('coleta')
    }
  }

  const aviso = {
    coleta: total ? 'Agora toque em Coletei.' : 'Você está na loja 08. Marque as notas.',
    rota: 'Na estrada. Chegou na loja?',
    entregue: 'Pronto: tudo registrado, sem papel.',
  }[etapa]
  const acao = { coleta: total ? `Coletei (${total})` : 'Coletei', rota: 'Entreguei', entregue: 'Começar de novo' }[etapa]
  const situacao = { coleta: null, rota: 'Em rota', entregue: `Entregue às ${hora}` }[etapa]

  return (
    <div role="group" aria-label="Demonstração do Rotanota" className="aparelho sobre-rota w-full max-w-[20.6rem] shadow-[0_30px_60px_-20px_rgba(0,0,0,.55)]">
      <div className="flex flex-col gap-3 bg-rota-tinta px-4 pb-4 pt-5 text-white">
        <div className="flex items-center justify-between">
          <strong className="titulo text-2xl">Rotanota</strong>
          <span className="text-sm text-rota-texto">dados fictícios</span>
        </div>
        <div className="flex gap-2">
          <Contagem valor={etapa === 'coleta' ? NOTAS.length : NOTAS.length - total} texto="a coletar" />
          <Contagem valor={etapa === 'entregue' ? total : 0} texto="entregues" />
        </div>
      </div>

      <div className="flex flex-col gap-2.5 p-3.5">
        <p aria-live="polite" className="flex min-h-[4.1rem] items-center rounded-lg bg-rota-amarelo px-3.5 py-3 font-bold leading-tight">
          {aviso}
        </p>
        {NOTAS.map(({ numero, rota }) => {
          const marcada = marcadas.includes(numero)
          return (
            <button
              key={numero}
              type="button"
              disabled={etapa !== 'coleta'}
              aria-pressed={marcada}
              onClick={() => alternar(numero)}
              className={`flex min-h-[3.6rem] items-center gap-3 rounded-lg border-2 px-3 py-2 text-left font-semibold leading-snug transition-colors ${
                marcada ? 'border-rota-amarelo bg-[#FFF8DC]' : 'border-[#C9D1E0] bg-white'
              }`}
            >
              <span aria-hidden="true" className={`grid size-6 flex-none place-items-center rounded-md border-2 border-rota-tinta ${marcada ? 'bg-rota-amarelo' : 'bg-white'}`}>
                {marcada && <FiCheck strokeWidth={3.5} />}
              </span>
              <span>
                {numero}
                <span className="block text-sm font-medium text-[#46526B]">{(marcada && situacao) || rota}</span>
              </span>
            </button>
          )
        })}
        <button
          type="button"
          disabled={!total}
          onClick={avancar}
          className="min-h-[3.4rem] rounded-lg bg-rota-tinta text-lg font-bold text-white transition-colors disabled:bg-[#D5DBE6] disabled:text-[#46526B]"
        >
          {acao}
        </button>
      </div>
    </div>
  )
}

function Contagem({ valor, texto }) {
  return (
    <div className="flex-1 rounded-md bg-rota-claro px-3 py-2 leading-tight">
      <strong className="block text-[1.625rem] leading-none">{valor}</strong>
      <span className="text-sm">{texto}</span>
    </div>
  )
}
