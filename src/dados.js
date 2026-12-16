/* Todo o conteúdo que muda com frequência fica aqui. */

export const CONTATO = {
  email: 'edusalesoliveira@hotmail.com',
  whatsapp: 'https://wa.me/5561983439617',
  linkedin: 'https://linkedin.com/in/eduardodouradosdo',
  github: 'https://github.com/edudouraado',
}

// Coloque a foto em /public (ex.: '/foto.webp'). Enquanto for null, o espaço não aparece.
export const FOTO = null

// Arquivos em /public: se renomear um PDF, atualize aqui
const curriculo = (arquivo) => encodeURI(`/Eduardo Dourado – ${arquivo}.pdf`)

export const VAGAS = [
  {
    id: 'dados',
    nome: 'Dados e BI',
    frase: 'Transformo nota fiscal, estoque e venda em indicador que a gestão consegue usar.',
    curriculo: { texto: 'Baixar currículo de Dados e BI', href: curriculo('Analista de Dados e BI Júnior') },
    provas: [
      { numero: '67,6%', texto: 'das unidades transferidas venderam na loja de destino', projeto: 'Conversão e Giro', href: '#dados' },
      { numero: '8.785', texto: 'partidas modeladas em um painel interativo de Power BI', projeto: 'BI Brasileirão', href: '#brasileirao' },
      { numero: '30 mil+', texto: 'notas fiscais lidas em um único ciclo', projeto: 'Automação Fiscal', href: '#automacao' },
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
      { numero: '1 app', texto: 'completo, da API em FastAPI à tela do motorista', projeto: 'Rotanota', href: '#projetos' },
      { numero: 'Ao vivo', texto: 'chat em tempo real, em um time de 4 pessoas', projeto: 'Openest', href: '#outros' },
      { numero: '13 testes', texto: 'automatizados, que rodam a cada envio de código', projeto: 'Rotanota', href: '#projetos' },
    ],
  },
]

export const TRAJETORIA = [
  {
    periodo: 'Fev 2026 até hoje',
    titulo: 'Analista Júnior de Gestão de Estoque e Mix Ideal',
    lugar: 'SB Farma',
    texto: 'Automações para auditoria, painéis de giro e scripts que leem notas fiscais em massa.',
  },
  {
    periodo: 'Jun 2025 a fev 2026',
    titulo: 'Assistente de Prevenção de Perdas',
    lugar: 'SB Farma',
    texto: 'Promovido três meses depois de entrar como estagiário, em março de 2025.',
  },
  {
    periodo: '2024 a 2026',
    titulo: 'Análise e Desenvolvimento de Sistemas',
    lugar: 'Unifor',
    texto: 'Conclusão prevista para dezembro de 2026.',
  },
  {
    periodo: 'Jan 2022 a ago 2023',
    titulo: 'Assistente Jurídico',
    lugar: 'Fernandes e Parente Advogados Associados',
    texto: 'Peças e processos previdenciários e tributários.',
  },
  {
    periodo: '2018 a 2023',
    titulo: 'Bacharelado em Direito',
    lugar: 'UniCEUB',
    texto: 'Com estágio na CAESB, de janeiro de 2020 a agosto de 2021.',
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
