<p align="center"><img src="public/og.png" alt="Eduardo Dourado: Conheço a operação por dentro. Depois, automatizo." width="100%"></p>

# Portfólio de Eduardo Dourado

Site com meus projetos em Python, dados e automação.

**No ar:** [eduardo-portfolio-alpha.vercel.app](https://eduardo-portfolio-alpha.vercel.app)

## O que tem aqui

- **Rotanota jogável:** uma versão em miniatura do app, para marcar, coletar e entregar notas fictícias.
- **Bússola Estoque:** painel com dados fictícios que sugere transferências entre lojas, com link para a demonstração.
- **Stack com contexto:** cada tecnologia mostra em que projeto foi usada.
- **Conteúdo por vaga:** quem contrata escolhe Dados, Python ou Full stack e vê os números e o currículo certos.
- **Papel ou app:** uma barra compara o romaneio de papel com a tela do app, na página do Rotanota.
- **Página do Rotanota** (`/rotanota/`), com resumo, detalhes técnicos e as decisões do projeto.
- **Tela clara e escura**, com a escolha salva no navegador.

## Acessibilidade

- Painel com tamanho do texto, alto contraste, fonte mais legível e botão para parar as animações.
- Respeita a opção "reduzir movimento" do aparelho.
- Dá para usar só com o teclado: atalho para o conteúdo, foco visível e `Esc` para fechar o painel.
- Animações partem de conteúdo já visível, então nada some se elas estiverem desligadas.

## Tecnologias

React 19, Vite, Tailwind CSS e Canvas 2D. As animações usam a Web Animations API e o `IntersectionObserver`, sem biblioteca externa. As fontes são servidas pelo próprio site.

## Como rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run lint     # oxlint
npm run build    # gera a pasta dist
npm run preview  # abre o resultado do build
```

## Estrutura

```
index.html, rotanota/index.html   uma entrada para cada página
src/dados.js                      textos, números, links e currículos
src/secoes/                       partes da página inicial
src/componentes/                  demonstração, mapa, animações, acessibilidade
src/lib/preferencias.js           tema e acessibilidade: ler, salvar e aplicar
src/index.css                     cores dos temas e estilos comuns
```

### Trocar conteúdo

- **Textos, números e currículos:** `src/dados.js`.
- **Foto:** troque `public/eduardo.webp` por outra com fundo transparente, na mesma proporção (1000 × 1325).
- **Cores:** variáveis no começo de `src/index.css`.

## Contato

[E-mail](mailto:edusalesoliveira@hotmail.com), [LinkedIn](https://linkedin.com/in/eduardodouradosdo) e [GitHub](https://github.com/edudouraado)
