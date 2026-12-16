import { usePreferencias } from '../hooks/usePreferencias'
import { Acessibilidade } from './Acessibilidade'
import { Simbolo } from './Simbolo'

/** Moldura comum das páginas: atalho de teclado, cabeçalho, conteúdo e rodapé. */
export function Pagina({ inicio, links, children }) {
  const { preferencias, mudar, restaurar } = usePreferencias()

  return (
    <>
      <a href="#conteudo" className="botao botao-cheio sr-only z-50 focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:px-6">
        Pular para o conteúdo
      </a>
      <header className="z-20 border-b border-linha bg-fundo md:sticky md:top-0">
        <div className="conteudo flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2.5 sm:gap-x-7">
          <a href={inicio} className="titulo flex min-h-[2.875rem] items-center gap-2.5 text-xl font-extrabold sm:gap-3 sm:text-[1.375rem]">
            <Simbolo />
            Eduardo Dourado
          </a>
          <nav aria-label="Principal" className="order-3 flex w-full flex-wrap gap-x-6 md:order-none md:w-auto">
            {links.map(({ texto, href }) => (
              <a key={href} href={href} className="inline-flex min-h-[2.875rem] items-center text-[1.0625rem] font-semibold underline-offset-4 hover:underline">
                {texto}
              </a>
            ))}
          </nav>
          <Acessibilidade preferencias={preferencias} mudar={mudar} restaurar={restaurar} />
        </div>
      </header>
      <main id="conteudo">{children}</main>
      <footer className="conteudo pb-12 pt-6 text-suave">© {new Date().getFullYear()} Eduardo Dourado</footer>
    </>
  )
}
