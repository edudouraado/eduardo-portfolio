/* Todo o conteúdo que muda com frequência fica aqui. */

export const CONTATO = {
  email: 'edusalesoliveira@hotmail.com',
  whatsapp: 'https://wa.me/5561983439617',
  linkedin: 'https://linkedin.com/in/eduardodouradosdo',
  github: 'https://github.com/edudouraado',
}

// Arquivos em /public: se renomear um PDF, atualize aqui
const curriculo = (arquivo) => encodeURI(`/Eduardo Dourado – ${arquivo}.pdf`)

export const VAGAS = [
  {
    id: 'dados',
    nome: 'Dados e BI',
    frase: 'Transformo nota fiscal, estoque e venda em indicador que a gestão consegue usar.',
    curriculo: { texto: 'Baixar currículo de Dados e BI', href: curriculo('Analista de Dados e BI Júnior') },
    demo: { texto: 'Abrir painel ao vivo', href: 'https://bussola-estoque-demo.vercel.app' },
    provas: [
      { numero: '67,6%', texto: 'das unidades transferidas venderam na loja de destino', projeto: 'Conversão e Giro', href: '#conversao' },
      { numero: 'R$ 250 mil+', texto: 'em mercadorias identificadas ao cruzar nota fiscal e contagem física', projeto: 'Auditoria de Estoque', href: '#automacao' },
      { numero: '82,5%', texto: 'de aproveitamento do Fortaleza em casa e 36,8% fora, em 2024, no painel em Power BI', projeto: 'BI Brasileirão', href: '#brasileirao' },
    ],
  },
  {
    id: 'python',
    nome: 'Back-end Python',
    frase: 'Escrevo APIs e automações que entram na rotina da operação.',
    curriculo: { texto: 'Baixar currículo de Python', href: curriculo('Desenvolvedor Python Júnior') },
    provas: [
      { numero: '40 lojas', texto: 'conferidas em minutos, e não mais em horas ou dias', projeto: 'Auditoria de Estoque', href: '#automacao' },
      { numero: '30 mil+', texto: 'notas fiscais lidas em um único ciclo', projeto: 'Automação Fiscal', href: '#automacao' },
      { numero: '13 testes', texto: 'automatizados, que rodam a cada envio de código', projeto: 'Rotanota', href: '#projetos' },
    ],
  },
  {
    id: 'fullstack',
    nome: 'Full stack',
    frase: 'Levo a ideia do banco de dados até a tela do celular.',
    curriculo: { texto: 'Baixar currículo Full stack', href: curriculo('Desenvolvedor Júnior (Full Stack)') },
    provas: [
      { numero: '4 telas', texto: 'para o motorista usar no celular, ligadas a uma API em FastAPI', projeto: 'Rotanota', href: '#projetos' },
      { numero: 'Ao vivo', texto: 'chat em tempo real, em um time de 4 pessoas', projeto: 'Openest', href: '#outros' },
      { numero: '40 lojas', texto: 'fictícias em um painel publicado, com filtros, gráficos e busca', projeto: 'Bússola Estoque', href: '#bussola' },
    ],
  },
]

export const CURRICULOS = VAGAS.map(({ nome, curriculo: { href } }) => ({ nome, href }))

// `usos` aparece quando a pessoa toca na tecnologia. O ícone é escolhido em src/secoes/Sobre.jsx
export const STACK = [
  {
    grupo: 'Dados e BI',
    itens: [
      { nome: 'SQL', usos: 'Consultas do Conversão e Giro, com CTEs que cruzam transferências e vendas.' },
      { nome: 'PostgreSQL', usos: 'Banco da Auditoria de Estoque e do Conversão e Giro. Também é opção no Rotanota.' },
      { nome: 'Power BI', usos: 'Painel do BI Brasileirão, com modelo estrela, DAX e Power Query.' },
      { nome: 'Pandas', usos: 'Leitura e organização das notas na Automação Fiscal.' },
    ],
  },
  {
    grupo: 'Back-end e automação',
    itens: [
      { nome: 'Python', usos: 'Base do Rotanota, da Bússola Estoque, da Auditoria de Estoque e da Automação Fiscal.' },
      { nome: 'FastAPI', usos: 'APIs do Rotanota, da Auditoria de Estoque e do Conversão e Giro.' },
      { nome: 'Node.js', usos: 'Parte do back-end do Openest.' },
      { nome: 'Docker', usos: 'Sobe o Rotanota inteiro com um comando.' },
    ],
  },
  {
    grupo: 'Front-end e ferramentas',
    itens: [
      { nome: 'React', usos: 'Interface do Openest e este portfólio.' },
      { nome: 'JavaScript', usos: 'Painel da Bússola Estoque e tela do motorista no Rotanota, sem framework.' },
      { nome: 'Tailwind CSS', usos: 'Estilos deste portfólio.' },
      { nome: 'Git', usos: 'Versionamento de todos os projetos, com testes automáticos no Rotanota.' },
    ],
  },
]

export const FORMACAO = [
  { curso: 'Análise e Desenvolvimento de Sistemas', lugar: 'Unifor', periodo: '2024 a 2026, conclusão prevista para dezembro' },
  { curso: 'Bacharelado em Direito', lugar: 'UniCEUB', periodo: '2018 a 2023' },
]

export const EXPERIENCIA = [
  {
    periodo: 'Fev 2026 até hoje',
    cargo: 'Analista Júnior de Gestão de Estoque e Mix Ideal',
    lugar: 'SB Farma',
    texto: 'Crio automações para auditoria, painéis de giro e scripts que leem notas fiscais em massa.',
  },
  {
    periodo: 'Jun 2025 a fev 2026',
    cargo: 'Assistente de Prevenção de Perdas',
    lugar: 'SB Farma',
    texto: 'Promovido três meses depois de entrar na empresa.',
  },
  {
    periodo: 'Mar 2025 a jun 2025',
    cargo: 'Estagiário',
    lugar: 'SB Farma',
    texto: 'Meu primeiro contato com estoque, notas fiscais e os processos que depois automatizei.',
  },
  {
    periodo: 'Jan 2022 a ago 2023',
    cargo: 'Assistente Jurídico',
    lugar: 'Fernandes e Parente Advogados Associados',
    texto: 'Peças e acompanhamento de processos previdenciários e tributários.',
  },
  {
    periodo: 'Jan 2020 a ago 2021',
    cargo: 'Estagiário de Direito',
    lugar: 'CAESB',
    texto: 'Revisão de minutas, gestão de documentos e lançamento de dados em sistema.',
  },
]

export const ROTANOTA = {
  codigo: 'https://github.com/edudouraado/rotanota-demo',
  antesDepois: [
    ['Romaneio montado à mão todos os dias', 'A lista sai do sistema da empresa'],
    ['Motorista escreve no papel, às vezes ilegível', 'Motorista toca em Coletei ou Entreguei'],
    ['“Essa nota foi entregue?” vira busca numa pilha', 'Busca por número da nota ou loja'],
    ['Ninguém sabe o que está parado', 'Notas atrasadas aparecem em destaque'],
  ],
  passos: [
    { titulo: 'Escolhe a loja', texto: 'Só aparecem lojas com nota para retirar.', imagem: 'escolher-loja' },
    { titulo: 'Marca o que pegou', texto: 'Uma nota por vez ou todas de uma vez.', imagem: 'coletando' },
    { titulo: 'Entrega no destino', texto: 'A loja fica fixa no topo enquanto a lista rola.', imagem: 'entregas' },
    { titulo: 'Tudo fica no histórico', texto: 'Com data, hora e responsável, até do que foi desfeito.', imagem: 'historico' },
  ],
  decisoes: [
    ['Nunca escrever no sistema da empresa', 'A conexão com o ERP é somente leitura. O que o motorista registra vai para o banco do próprio app.'],
    ['Pensar em quem usa na rua', 'Contraste alto para ler no sol, botões grandes e teclado numérico na busca.'],
    ['Não apagar nada', 'Só o administrador desfaz uma etapa, e o histórico guarda quem desfez e quando.'],
    ['Começar sem custo', 'Roda em um PC da empresa com SQLite. PostgreSQL e Docker já estão prontos para quando crescer.'],
  ],
}
