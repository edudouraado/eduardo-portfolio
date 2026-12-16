import { useState } from 'react'

const LINHAS = [
  ['NF 65179', 'loja 12', 'ok'],
  ['NF 7910?', 'loja 15', 'ok?'],
  ['NF 25908', 'loja 2~', ''],
  [<s key="nf">NF 81442</s>, 'loja 12', ''],
  ['NF 8311', <><s>loja 3</s> 12</>, 'ok'],
  ['NF 54...', 'loja 08', 'falta'],
  ['NF 62978', 'loja 08', ''],
]

/** Compara o romaneio de papel com a tela do app, arrastando a divisória. */
export function PapelOuApp() {
  const [papel, setPapel] = useState(62)

  return (
    <div className="flex flex-col gap-4">
      <div className="aparelho relative aspect-[780/1688] w-full">
        <img
          src="/projects/rotanota/coletando.webp"
          alt="Tela do Rotanota com duas notas marcadas e o botão Coletei"
          width="780"
          height="1688"
          loading="lazy"
          className="absolute inset-0 size-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - papel}% 0 0)` }}>
          <RomaneioDePapel />
        </div>
        <div aria-hidden="true" className="absolute inset-y-0 -ml-0.5 w-1 bg-rota-amarelo" style={{ left: `${papel}%` }} />
      </div>
      <label className="flex flex-col gap-2 text-[1.0625rem] font-semibold text-white">
        Arraste para trocar o papel pelo app
        <input
          type="range"
          min="0"
          max="100"
          value={papel}
          onChange={(evento) => setPapel(Number(evento.target.value))}
          aria-valuetext={`${papel}% papel, ${100 - papel}% app`}
          className="h-11 w-full cursor-ew-resize accent-rota-amarelo"
        />
      </label>
    </div>
  )
}

function RomaneioDePapel() {
  return (
    <div className="absolute inset-0 bg-[#F7F3E3] px-5 py-6 font-mao text-[1.55rem] leading-tight text-[#22356B]">
      <p className="mb-3.5 font-corpo text-lg font-bold text-[#2B2B2B]">ROMANEIO DE COLETA</p>
      {LINHAS.map(([nota, loja, visto], i) => (
        <p key={i} className="flex justify-between gap-2 border-b border-[#8FA3B8] py-[.45rem]">
          <span>{nota}</span>
          <span>{loja}</span>
          <span className={`min-w-8 ${visto === 'falta' ? 'text-[#B3261E]' : ''}`}>{visto}</span>
        </p>
      ))}
      <p className="mt-6 -rotate-3 text-[1.75rem] text-[#B3261E]">conferir c/ loja 8!!</p>
      <p className="mt-6">ass: C~~~~~</p>
    </div>
  )
}
