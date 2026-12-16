/** Símbolo ED: o E na cor do texto e a curva do D na cor de destaque. */
export function Simbolo({ className = 'size-10' }) {
  return (
    <svg className={`simbolo-animado ${className}`} viewBox="2 0 64 64" fill="none" strokeWidth="9" aria-hidden="true">
      <path pathLength="1" d="M34 12H10v40h24" stroke="var(--texto)" />
      <path pathLength="1" d="M10 32h19" stroke="var(--texto)" />
      <path pathLength="1" d="M39 12a20 20 0 0 1 0 40" stroke="var(--destaque)" />
    </svg>
  )
}
