import { useEffect, useRef } from 'react'
import { FiChevronDown } from 'react-icons/fi'
import { CURRICULOS } from '../dados'

export function MenuCurriculos() {
  const menu = useRef(null)
  const fechar = () => menu.current?.removeAttribute('open')

  useEffect(() => {
    const aoClicarFora = (evento) => {
      if (!menu.current?.contains(evento.target)) fechar()
    }
    document.addEventListener('pointerdown', aoClicarFora)
    return () => document.removeEventListener('pointerdown', aoClicarFora)
  }, [])

  const aoTeclar = (evento) => {
    if (evento.key !== 'Escape' || !menu.current.open) return
    fechar()
    menu.current.querySelector('summary').focus()
  }

  return (
    <details ref={menu} onKeyDown={aoTeclar} className="group relative z-10">
      <summary className="botao botao-linha cursor-pointer list-none gap-2 bg-fundo [&::-webkit-details-marker]:hidden">
        Baixar currículo
        <FiChevronDown aria-hidden="true" className="transition-transform group-open:rotate-180" />
      </summary>
      <ul className="absolute left-0 top-full mt-2 w-full min-w-56 rounded-lg border-2 border-linha bg-painel p-1.5">
        {CURRICULOS.map(({ nome, href }) => (
          <li key={href}>
            <a href={href} download onClick={fechar} className="flex min-h-11 items-center rounded-md px-3.5 font-semibold hover:bg-destaque hover:text-sobre-destaque">
              {nome}
            </a>
          </li>
        ))}
      </ul>
    </details>
  )
}
