import { useEffect, useImperativeHandle, useRef } from 'react'
import { semMovimento } from '../lib/preferencias'

const LOJAS = 40
const RAIO_MOUSE = 150

/** Sorteio com semente fixa: o mapa é sempre o mesmo. */
function sortearLojas() {
  let semente = 11
  const proximo = () => (semente = (semente * 16807) % 2147483647) / 2147483647
  return Array.from({ length: LOJAS }, () => [proximo(), proximo()])
}

const POSICOES = sortearLojas()
const lojaQualquer = () => Math.floor(Math.random() * LOJAS)

/** Ponto em uma curva que sai de `a`, sobe um pouco e chega em `b`. */
function curva(a, b, t) {
  const meioX = (a[0] + b[0]) / 2
  const meioY = (a[1] + b[1]) / 2 - Math.abs(a[0] - b[0]) * 0.18
  const u = 1 - t
  return [u * u * a[0] + 2 * u * t * meioX + t * t * b[0], u * u * a[1] + 2 * u * t * meioY + t * t * b[1]]
}

/**
 * Fundo animado: 40 lojas ligadas a um ponto central, com entregas em movimento.
 * As cores vêm de --destaque e --apoio da seção onde ele está.
 * O componente pai chama `ref.current.disparar(n)` para soltar uma leva de entregas.
 */
export function MapaLojas({ ref, className }) {
  const tela = useRef(null)
  const entregas = useRef([])

  useImperativeHandle(ref, () => ({
    disparar(quantidade) {
      if (semMovimento()) return
      for (let i = 0; i < quantidade; i++) {
        entregas.current.push({ loja: lojaQualquer(), t: -i * 0.05, passo: 0.011, tamanho: 7 })
      }
    },
  }))

  useEffect(() => {
    const canvas = tela.current
    const pincel = canvas.getContext('2d')
    const area = canvas.parentElement
    let quadroId = 0
    let ultimaEntrega = 0
    let desenhoParado = ''
    let mouse = null

    const aoMover = (evento) => {
      const caixa = canvas.getBoundingClientRect()
      mouse = [evento.clientX - caixa.left, evento.clientY - caixa.top]
    }
    const aoSair = () => (mouse = null)

    const desenhar = (agora) => {
      quadroId = requestAnimationFrame(desenhar)
      const largura = canvas.clientWidth
      const altura = canvas.clientHeight
      const parado = semMovimento()

      // Com animações desligadas, só redesenha se o tema ou o tamanho mudar
      const estado = `${document.documentElement.className}|${largura}|${altura}`
      if (parado && desenhoParado === estado) return
      desenhoParado = parado ? estado : ''

      const densidade = Math.min(2, window.devicePixelRatio || 1)
      if (canvas.width !== Math.round(largura * densidade) || canvas.height !== Math.round(altura * densidade)) {
        canvas.width = Math.round(largura * densidade)
        canvas.height = Math.round(altura * densidade)
      }
      pincel.setTransform(densidade, 0, 0, densidade, 0, 0)
      pincel.clearRect(0, 0, largura, altura)

      const estilo = getComputedStyle(canvas)
      const corLojas = estilo.getPropertyValue('--destaque')
      const corEntregas = estilo.getPropertyValue('--apoio')
      const emColunas = largura > 860
      const centro = emColunas ? [largura * 0.76, altura * 0.46] : [largura * 0.5, altura * 0.72]
      // Atrás do texto, tudo fica mais apagado para não atrapalhar a leitura
      const atrasDoTexto = ([x, y]) => (emColunas ? x < largura * 0.52 : y < altura * 0.55)

      const lojas = POSICOES.map(([x, y], i) => [x * largura, y * altura + (parado ? 0 : Math.sin(agora / 1700 + i) * 5)])

      for (const loja of lojas) {
        const perto = mouse && !parado && Math.hypot(loja[0] - mouse[0], loja[1] - mouse[1]) < RAIO_MOUSE
        const forca = perto || !atrasDoTexto(loja) ? 1 : 0.35
        pincel.strokeStyle = corLojas
        pincel.fillStyle = corLojas
        pincel.globalAlpha = (perto ? 0.75 : 0.2) * forca
        pincel.lineWidth = perto ? 2 : 1
        pincel.beginPath()
        pincel.moveTo(...centro)
        for (let passo = 1; passo <= 20; passo++) pincel.lineTo(...curva(centro, loja, passo / 20))
        pincel.stroke()
        pincel.globalAlpha = (perto ? 1 : 0.7) * forca
        pincel.beginPath()
        pincel.arc(loja[0], loja[1], perto ? 7 : 4, 0, Math.PI * 2)
        pincel.fill()
      }

      if (parado) {
        entregas.current = []
      } else {
        if (agora - ultimaEntrega > 420) {
          ultimaEntrega = agora
          entregas.current.push({ loja: lojaQualquer(), t: 0, passo: 0.006, tamanho: 4.5 })
        }
        pincel.fillStyle = corEntregas
        for (const entrega of entregas.current) {
          entrega.t += entrega.passo
          if (entrega.t < 0) continue
          const ponto = curva(centro, lojas[entrega.loja], entrega.t)
          pincel.globalAlpha = atrasDoTexto(ponto) ? 0.28 : 1
          pincel.fillRect(ponto[0] - entrega.tamanho, ponto[1] - entrega.tamanho, entrega.tamanho * 2, entrega.tamanho * 2)
        }
        entregas.current = entregas.current.filter(({ t }) => t < 1)
      }
      pincel.globalAlpha = 1
    }

    // Só gasta processamento enquanto o mapa está na tela
    const observador = new IntersectionObserver(([entrada]) => {
      cancelAnimationFrame(quadroId)
      if (entrada.isIntersecting) quadroId = requestAnimationFrame(desenhar)
    })
    observador.observe(canvas)
    area.addEventListener('pointermove', aoMover)
    area.addEventListener('pointerleave', aoSair)

    return () => {
      cancelAnimationFrame(quadroId)
      observador.disconnect()
      area.removeEventListener('pointermove', aoMover)
      area.removeEventListener('pointerleave', aoSair)
    }
  }, [])

  return <canvas ref={tela} aria-hidden="true" className={className} />
}
