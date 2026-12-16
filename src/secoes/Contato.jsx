import { useEffect, useState } from 'react'
import { Animado } from '../componentes/Animado'
import { Simbolo } from '../componentes/Simbolo'
import { CONTATO } from '../dados'

export function Contato() {
  return (
    <section id="contato" className="conteudo flex flex-col items-start gap-8 pb-10 pt-24 lg:pt-28">
      <Simbolo className="size-28" />
      <Animado como="h2" tipo="abre" className="titulo text-[clamp(3rem,8.4vw,7rem)] font-extrabold leading-[0.96]">
        Tem um processo travado? Vamos conversar.
      </Animado>
      <div className="flex flex-wrap gap-3.5">
        <a href={`mailto:${CONTATO.email}`} className="botao botao-cheio">Enviar e-mail</a>
        <CopiarEmail />
        <a href={CONTATO.whatsapp} className="botao botao-linha">WhatsApp</a>
        <a href={CONTATO.linkedin} className="botao botao-linha">LinkedIn</a>
        <a href={CONTATO.github} className="botao botao-linha">GitHub</a>
      </div>
      <p className="text-lg text-suave [overflow-wrap:anywhere]">{CONTATO.email}</p>
    </section>
  )
}

const TEXTOS = { pronto: 'Copiar e-mail', copiado: 'E-mail copiado', falhou: 'Copie o endereço abaixo' }

function CopiarEmail() {
  const [estado, setEstado] = useState('pronto')

  useEffect(() => {
    if (estado === 'pronto') return
    const espera = setTimeout(() => setEstado('pronto'), 2500)
    return () => clearTimeout(espera)
  }, [estado])

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(CONTATO.email)
      setEstado('copiado')
    } catch {
      setEstado('falhou')
    }
  }

  return (
    <button type="button" onClick={copiar} className="botao botao-linha">
      <span aria-live="polite">{TEXTOS[estado]}</span>
    </button>
  )
}
