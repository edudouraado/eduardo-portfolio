export const PADRAO = { tema: 'escuro', letra: 0, contraste: false, legivel: false, parado: false }

const CHAVE = 'portfolio-preferencias'
const consulta = () => window.matchMedia('(prefers-reduced-motion: reduce)')

/** Lê o que a pessoa escolheu antes; sem escolha, respeita o "reduzir movimento" do aparelho. */
export function lerPreferencias() {
  let salvas = {}
  try {
    salvas = JSON.parse(localStorage.getItem(CHAVE)) ?? {}
  } catch {
    // Armazenamento bloqueado ou inválido: segue com o padrão
  }
  return { ...PADRAO, parado: consulta().matches, ...salvas }
}

export function salvarPreferencias(preferencias) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(preferencias))
  } catch {
    // Sem armazenamento, a escolha vale só para esta visita
  }
}

export function aplicarPreferencias({ tema, letra, contraste, legivel, parado }) {
  const { classList } = document.documentElement
  classList.toggle('claro', tema === 'claro')
  classList.toggle('contraste', contraste)
  classList.toggle('letra-legivel', legivel)
  classList.toggle('sem-movimento', parado)
  classList.toggle('letra-1', letra === 1)
  classList.toggle('letra-2', letra === 2)
}

export const semMovimento = () => document.documentElement.classList.contains('sem-movimento')
