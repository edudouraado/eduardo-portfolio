import { useEffect, useEffectEvent, useRef } from 'react'
import { semMovimento } from '../lib/preferencias'

/** Devolve uma ref e chama `animar(elemento)` uma vez, quando ele aparece na tela. */
export function useAoEntrar(animar) {
  const ref = useRef(null)
  const aoEntrar = useEffectEvent((elemento) => animar(elemento))

  useEffect(() => {
    const observador = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting) return
      observador.disconnect()
      if (!semMovimento()) aoEntrar(entrada.target)
    })
    observador.observe(ref.current)
    return () => observador.disconnect()
  }, [])

  return ref
}
