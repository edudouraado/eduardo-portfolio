import { useAoEntrar } from '../hooks/useAoEntrar'

const CURVA = 'cubic-bezier(.2,.8,.2,1)'

const INICIOS = {
  sobe: { transform: 'translateY(70px)', opacity: 0 },
  esquerda: { transform: 'translateX(-70px)', opacity: 0 },
  direita: { transform: 'translateX(70px) rotate(4deg)', opacity: 0 },
  abre: { clipPath: 'inset(0 100% 0 0)' },
  cresce: { transform: 'scaleX(0)' },
  desce: { transform: 'scaleY(0)' },
  salta: { transform: 'scale(0)' },
}

/**
 * Anima o elemento quando ele entra na tela. O conteúdo já nasce visível:
 * sem JavaScript ou com animações desligadas, nada fica escondido.
 */
export function Animado({ como: Tag = 'div', tipo = 'sobe', atraso = 0, ...resto }) {
  const ref = useAoEntrar((elemento) =>
    elemento.animate([INICIOS[tipo], {}], { duration: 850, delay: atraso, easing: CURVA, fill: 'backwards' }),
  )
  return <Tag ref={ref} {...resto} />
}

/** Anima os filhos em sequência, para grades de quadradinhos. */
export function Sequencia({ passo = 14, ...resto }) {
  const ref = useAoEntrar((elemento) => {
    Array.from(elemento.children).forEach((filho, i) =>
      filho.animate([INICIOS.salta, {}], { duration: 420, delay: i * passo, easing: CURVA, fill: 'backwards' }),
    )
  })
  return <div ref={ref} {...resto} />
}

/** Conta de zero até o valor em porcentagem. Leitores de tela recebem só o número final. */
export function Porcentagem({ valor, className }) {
  const final = `${valor.toLocaleString('pt-BR')}%`
  const ref = useAoEntrar((elemento) => {
    const inicio = performance.now()
    const quadro = (agora) => {
      const avanco = Math.min(1, (agora - inicio) / 1400)
      const atual = valor * (1 - (1 - avanco) ** 4)
      elemento.textContent = avanco < 1 ? `${atual.toFixed(1).replace('.', ',')}%` : final
      if (avanco < 1) requestAnimationFrame(quadro)
    }
    requestAnimationFrame(quadro)
  })
  return (
    <span className={className}>
      <span className="sr-only">{final}</span>
      <span ref={ref} aria-hidden="true">{final}</span>
    </span>
  )
}
