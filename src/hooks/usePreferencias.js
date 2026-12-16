import { useEffect, useState } from 'react'
import { PADRAO, aplicarPreferencias, lerPreferencias, salvarPreferencias } from '../lib/preferencias'

export function usePreferencias() {
  const [preferencias, setPreferencias] = useState(lerPreferencias)

  useEffect(() => aplicarPreferencias(preferencias), [preferencias])

  // Se a pessoa ligar "reduzir movimento" no aparelho com o site aberto, obedece na hora
  useEffect(() => {
    const consulta = window.matchMedia('(prefers-reduced-motion: reduce)')
    const aoMudar = () => setPreferencias((atual) => ({ ...atual, parado: consulta.matches }))
    consulta.addEventListener('change', aoMudar)
    return () => consulta.removeEventListener('change', aoMudar)
  }, [])

  const mudar = (novas) => {
    const proximas = { ...preferencias, ...novas }
    setPreferencias(proximas)
    salvarPreferencias(proximas)
  }

  return { preferencias, mudar, restaurar: () => mudar(PADRAO) }
}
