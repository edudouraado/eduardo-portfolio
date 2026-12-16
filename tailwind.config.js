/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './rotanota/index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // As cores vêm de variáveis CSS (src/index.css), para trocar de tema sem recarregar
      colors: {
        fundo: 'var(--fundo)',
        painel: 'var(--painel)',
        texto: 'var(--texto)',
        suave: 'var(--suave)',
        destaque: 'var(--destaque)',
        'sobre-destaque': 'var(--sobre-destaque)',
        linha: 'var(--linha)',
        apoio: 'var(--apoio)',
        // Identidade do Rotanota, igual nos dois temas
        rota: { DEFAULT: 'var(--rota)', claro: '#233660', linha: 'var(--rota-linha)', texto: '#C9D3E8', amarelo: '#F6C518', tinta: '#13213C' },
      },
      fontFamily: {
        titulo: ['"Bricolage Grotesque Variable"', 'system-ui', 'sans-serif'],
        corpo: ['"Figtree Variable"', 'system-ui', 'sans-serif'],
        mao: ['Caveat', 'cursive'],
      },
      maxWidth: { pagina: '73.75rem' },
    },
  },
  plugins: [],
}
