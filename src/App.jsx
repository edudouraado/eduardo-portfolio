import { useEffect, useState, useRef } from 'react';
import NetworkBackground from './components/NetworkBackground';
import CursorCanvas from './components/CursorCanvas';
import GitHubActivity from './components/GitHubActivity';
import {
  FiMail, FiGithub, FiFileText,
  FiBriefcase, FiCode, FiBook, FiTool, FiHome, FiUser,
  FiExternalLink, FiAward,
} from 'react-icons/fi';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';

/* ─── DADOS DO PORTFÓLIO ─── */
const DATA = {
  name: 'Eduardo Dourado',
  title: 'Desenvolvedor Júnior | Analista de Dados',
  tagline: 'Automatizo rotinas de estoque e fiscais com Python e SQL, e transformo dados em painéis no Power BI.',
  availability: 'Busco vaga em Dados/BI ou Back-end Python · preferência por remoto',
  highlights: [
    { value: 'Desde 2025', label: 'em estoque, auditoria e fiscal na SB Farma' },
    { value: '8.785', label: 'partidas analisadas no meu painel de Power BI' },
    { value: 'Direito + ADS', label: 'leitura de regras de negócio e código' },
  ],
  location: 'Fortaleza/CE, Brasil',
  openToWork: true,
  avatar: 'https://github.com/edudouraado.png',
  email: 'edusalesoliveira@hotmail.com',
  linkedin: 'https://linkedin.com/in/eduardodouradosdo',
  github: 'https://github.com/edudouraado',
  whatsapp: 'https://wa.me/5561983439617',
  // arquivos em /public — se renomear um PDF, atualize aqui
  resumes: [
    { label: 'Dados e BI', file: 'Eduardo Dourado – Analista de Dados e BI Júnior.pdf' },
    { label: 'Python / Back-end', file: 'Eduardo Dourado – Desenvolvedor Python Júnior.pdf' },
    { label: 'Full Stack', file: 'Eduardo Dourado – Desenvolvedor Júnior (Full Stack).pdf' },
  ],

  about: `Sou desenvolvedor júnior e analista de dados. Na SB Farma, trabalho com gestão de estoque, auditoria e automação fiscal, usando Python e SQL para resolver problemas reais da operação.

Sou formado em Direito e estou concluindo Análise e Desenvolvimento de Sistemas na UNIFOR. Da primeira formação, trago atenção a detalhes e análise de regras e documentos.

Busco uma vaga em desenvolvimento ou dados, de preferência remota.`,

  experience: [
    {
      role: 'Analista Júnior de Gestão de Estoque e Mix Ideal',
      company: 'SB Farma',
      period: 'Mar 2025 – Presente',
      bullets: [
        'Trajetória: Estagiário (Mar 2025) → Assistente de Prevenção de Perdas (Jun 2025) → Analista Júnior (Fev 2026).',
        'Desenvolvimento e implementação de rotinas automatizadas em Python para auditorias de estoque e mitigação de perdas.',
        'Concepção e estruturação de dashboards analíticos para monitoramento de giro de produtos e suporte a decisões estratégicas.',
        'Engenharia de scripts para processamento massivo e parsing de arquivos fiscais (XML), otimizando a rastreabilidade e integridade dos dados.',
      ],
    },
    {
      role: 'Assistente Jurídico',
      company: 'Fernandes e Parente Advogados Associados',
      period: 'Jan 2022 – Ago 2023',
      bullets: [
        'Elaboração de peças e acompanhamento de processos nas áreas Previdenciária e Tributária.',
      ],
    },
    {
      role: 'Estagiário de Direito',
      company: 'CAESB – Companhia de Saneamento Ambiental do Distrito Federal',
      period: 'Jan 2020 – Ago 2021',
      bullets: [
        'Apoio à equipe jurídica com revisão de minutas, gestão de documentos e lançamento de dados em sistema.',
      ],
    },
  ],

  projects: [
    {
      name: 'BI Brasileirão',
      type: 'Business Intelligence',
      date: '2026',
      featured: true,
      image: '/projects/brasileirao.png',
      desc: '8.785 partidas da Série A (2003–2024) em um painel interativo.',
      points: [
        ['Pergunta', 'Quanto o mando de campo pesa no desempenho de cada clube?'],
        ['Solução', 'Modelo estrela, tratamento em Power Query e medidas DAX.'],
        ['Achado', 'Em 2024, o Fortaleza teve 82,5% de aproveitamento em casa e 36,8% fora.'],
      ],
      tech: ['Power BI', 'DAX', 'Power Query', 'Python'],
      link: '/demos/brasileirao.html',
      linkLabel: 'Ver demo interativa',
      github: 'https://github.com/edudouraado/BI_Brasileirao',
    },
    {
      name: 'Auditoria de Estoque',
      type: 'API / Back-end',
      date: '2025',
      points: [
        ['Problema', 'Cruzar dados fiscais com o inventário físico.'],
        ['Solução', 'API REST serverless que cruza notas fiscais e conferências físicas entre filiais.'],
        ['Resultado', 'Conferência de 40 filiais reduzida de horas ou dias para poucos minutos.'],
      ],
      tech: ['Python', 'FastAPI', 'PostgreSQL'],
      github: null, // colocar aqui o link do repositório quando for publicado
      link: null,
    },
    {
      name: 'Automação Fiscal (XML)',
      type: 'Automação / Dados',
      date: '2025',
      points: [
        ['Problema', 'Rastrear lotes em um grande volume de notas fiscais.'],
        ['Solução', 'Pipeline que extrai e processa os XMLs das notas.'],
        ['Resultado', 'Mais de 30 mil NF-e processadas em um único ciclo, com rastreio de lotes e validades.'],
      ],
      tech: ['Python', 'Pandas', 'XML'],
      github: null,
      link: null,
    },
    {
      name: 'Conversão e Giro',
      type: 'Análise de Dados',
      date: '2026',
      points: [
        ['Problema', 'Achar gargalos entre transferências e vendas.'],
        ['Solução', 'SQL com CTEs cruzando dados de PDV e transferências.'],
        ['Resultado', 'Identificação de itens críticos.'],
      ],
      tech: ['SQL Avançado', 'PostgreSQL', 'Python'],
      github: null,
      link: null,
    },
    {
      name: 'Plataforma Openest',
      type: 'Web',
      date: '2026',
      status: 'Em andamento',
      desc: 'Plataforma social feita em equipe de 4 pessoas. Fiquei responsável pela interface do chat em tempo real, pelo front-end e por parte do back-end.',
      tech: ['React', 'Node.js', 'PostgreSQL'],
      link: 'https://openest-web.vercel.app',
      linkLabel: 'Ver demo',
      github: 'https://github.com/perigoboy/openest-mobile',
    },
  ],

  education: [
    {
      degree: 'Análise e Desenvolvimento de Sistemas',
      school: 'UNIFOR – Universidade de Fortaleza',
      period: '2024 – 2026',
      desc: 'Foco em desenvolvimento de software, banco de dados e engenharia de sistemas.',
    },
    {
      degree: 'Bacharelado em Direito',
      school: 'UniCEUB – Centro Universitário de Brasília',
      period: '2018 – 2024',
      desc: 'Base analítica e pensamento crítico aplicados à resolução de problemas complexos.',
    },
  ],

  certificates: [
    { name: 'Python', issuer: 'FIAP', link: null },
    { name: 'Python Development', issuer: 'FIAP', link: null },
    { name: 'Excel do Básico ao Avançado', issuer: 'Fundação Bradesco', link: null },
    { name: 'HTML e CSS', issuer: 'Curso em Vídeo', link: null },
  ],

  skills: {
    'Dados & BI': ['SQL Avançado', 'PostgreSQL', 'Power BI', 'DAX', 'Power Query', 'Pandas', 'Numpy', 'ETL'],
    'Back-end & Automação': ['Python', 'FastAPI', 'Node.js', 'REST APIs', 'XML Parsing'],
    'Front-end': ['React', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
    'Ferramentas': ['Git', 'GitHub', 'Docker', 'Linux', 'VS Code', 'Postman'],
  },
};

/* ─── NAV ─── */
const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: <FiHome /> },
  { id: 'about', label: 'Sobre', icon: <FiUser /> },
  { id: 'projects', label: 'Projetos', icon: <FiCode /> },
  { id: 'experience', label: 'Experiência', icon: <FiBriefcase /> },
  { id: 'skills', label: 'Skills', icon: <FiTool /> },
  { id: 'education', label: 'Educação', icon: <FiBook /> },
  { id: 'github', label: 'GitHub', icon: <FiGithub /> },
];

/* ─── BOTÕES ─── */
const BTN_BASE = 'inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-mono font-semibold border transition-all duration-200';
const BTN_PRIMARY = `${BTN_BASE} bg-[#00ffaa] border-[#00ffaa] !text-black hover:opacity-85`;
const BTN_OUTLINE = `${BTN_BASE} border-[var(--color-primary)] text-[var(--color-text-primary)] hover:bg-[var(--color-hover-background)]`;

/* ─── SECTION TITLE ─── */
function SectionTitle({ children }) {
  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2 font-mono">{children}</h2>
      <div className="w-12 h-[3px] bg-[var(--color-primary)] rounded-full" />
    </div>
  );
}

/* ─── MAIN APP ─── */
export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  // Scroll spy
  useEffect(() => {
    const ids = NAV_ITEMS.map(n => n.id);
    const observers = ids.map(id => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: '-30% 0px -60% 0px' }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach(o => o?.disconnect());
  }, [setActiveSection]);

  // Section entrance animations
  const sectionRefs = useRef([]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      }),
      { threshold: 0.1 }
    );
    sectionRefs.current.forEach(el => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const addRef = (el) => {
    if (el && !sectionRefs.current.includes(el)) sectionRefs.current.push(el);
  };

  return (
    <>
      <NetworkBackground />
      <CursorCanvas />

      {/* ── NAVBAR ── */}
      <nav className="fixed top-0 z-50 w-full border-b border-[var(--color-border)] bg-[rgba(0,0,0,0.7)] backdrop-blur-sm">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-center">
            <div className="flex items-center space-x-1 md:space-x-2">
              {NAV_ITEMS.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  title={item.label}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium font-mono transition-all duration-200
                    ${activeSection === item.id
                      ? 'text-[var(--color-primary)] bg-[var(--color-hover-background)] border border-[var(--color-border)]'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-hover-background)]'
                    }`}
                >
                  <span className="text-base">{item.icon}</span>
                  <span className="hidden md:inline">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* ── CONTENT ── */}
      <div className="relative z-10 flex flex-col w-full min-h-screen">
        <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 pt-24 pb-20 space-y-24">

          {/* ═══ HERO ═══ */}
          <section id="home" className="section-enter" ref={addRef}>
            <div className="flex flex-col items-center text-center py-2 space-y-6">
              {/* Avatar */}
              <div className="relative group">
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-[var(--color-border)] shadow-[0_0_40px_rgba(0,255,170,0.15)]">
                  <img
                    src={DATA.avatar}
                    alt={DATA.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {DATA.openToWork && (
                  <div className="absolute -bottom-2 -right-2 bg-[var(--color-card-background)] rounded-full px-3 py-1.5 border border-[var(--color-border)] shadow-lg flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-xs font-medium font-mono text-[var(--color-text-secondary)]">Disponível</span>
                  </div>
                )}
              </div>

              {/* Nome e título */}
              <div className="space-y-3">
                <h1 className="text-3xl sm:text-5xl font-semibold text-[var(--color-text-primary)] font-mono tracking-tight">
                  {DATA.name}
                </h1>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-card-background)] rounded-full border border-[var(--color-border)]">
                  <FiBriefcase className="w-4 h-4 text-[var(--color-text-secondary)]" />
                  <span className="text-sm sm:text-base font-medium font-mono text-[var(--color-text-primary)]">{DATA.title}</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-[var(--color-secondary)] font-mono text-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {DATA.location}
                </div>
                <p className="max-w-2xl mx-auto text-sm sm:text-base font-mono text-[var(--color-text-secondary)] leading-relaxed">
                  {DATA.tagline}
                </p>
                <p className="text-xs sm:text-sm font-mono text-[var(--color-text-primary)]">{DATA.availability}</p>
              </div>

              {/* Ações principais */}
              <div className="flex flex-wrap justify-center gap-3">
                <button onClick={() => scrollTo('projects')} className={BTN_PRIMARY}><FiCode className="w-4 h-4" />Ver projetos</button>
                <ResumeMenu />
              </div>

              {/* Links sociais */}
              <div className="flex flex-wrap justify-center gap-6">
                <SocialLink href={`mailto:${DATA.email}`} icon={<FiMail className="w-4 h-4" />} label="Email" />
                <SocialLink href={DATA.linkedin} icon={<FaLinkedin className="w-4 h-4" />} label="LinkedIn" />
                <SocialLink href={DATA.github} icon={<FaGithub className="w-4 h-4" />} label="GitHub" />
                <SocialLink href={DATA.whatsapp} icon={<FaWhatsapp className="w-4 h-4" />} label="WhatsApp" />
              </div>

              {/* Destaques */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-3xl">
                {DATA.highlights.map(item => (
                  <div key={item.value} className="rounded-lg border border-[var(--color-border)] bg-[var(--color-card-background)] p-4">
                    <p className="text-xl font-bold font-mono text-[var(--color-text-primary)]">{item.value}</p>
                    <p className="text-xs font-mono text-[var(--color-text-secondary)] mt-1">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ═══ SOBRE ═══ */}
          <section id="about" className="section-enter" ref={addRef}>
            <SectionTitle>Sobre</SectionTitle>
            <p className="text-[var(--color-text-secondary)] leading-relaxed text-sm font-mono whitespace-pre-line">
              {DATA.about}
            </p>
          </section>

          {/* ═══ PROJETOS ═══ */}
          <section id="projects" className="section-enter" ref={addRef}>
            <div className="flex items-center gap-3 mb-8">
              <SectionTitle>Projetos</SectionTitle>
              <span className="text-xl font-mono text-[var(--color-text-secondary)] -mt-3">({DATA.projects.length})</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {DATA.projects.map(proj => (
                <ProjectCard key={proj.name} proj={proj} />
              ))}
            </div>
          </section>

          {/* ═══ EXPERIÊNCIA ═══ */}
          <section id="experience" className="section-enter" ref={addRef}>
            <SectionTitle>Experiência</SectionTitle>
            <div className="space-y-6">
              {DATA.experience.map((exp, i) => (
                <div
                  key={i}
                  className="rounded-lg p-6 border border-[var(--color-border)] bg-[var(--color-card-background)]
                             hover:bg-[var(--color-hover-background)] hover:border-[var(--color-primary)]/40
                             transition-all duration-300 group"
                >
                  <div className="flex items-start gap-2 mb-1">
                    <h3 className="text-lg font-semibold font-mono text-[var(--color-text-primary)]">{exp.role}</h3>
                    <FiExternalLink className="w-4 h-4 text-[var(--color-text-primary)] opacity-0 group-hover:opacity-100 transition-opacity mt-1 shrink-0 translate-x-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-200" />
                  </div>
                  <p className="font-medium font-mono text-[var(--color-text-primary)] text-sm">{exp.company}</p>
                  <p className="text-xs font-mono text-[var(--color-text-secondary)] mb-4">{exp.period}</p>
                  <ul className="space-y-1">
                    {exp.bullets.map((b, j) => (
                      <li key={j} className="text-sm font-mono text-[var(--color-text-secondary)] flex gap-2">
                        <span className="text-[var(--color-primary)] shrink-0">▸</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* ═══ SKILLS ═══ */}
          <section id="skills" className="section-enter" ref={addRef}>
            <SectionTitle>Skills</SectionTitle>
            <div className="space-y-6">
              {Object.entries(DATA.skills).map(([category, items]) => (
                <div key={category}>
                  <h3 className="text-sm font-mono text-[var(--color-text-secondary)] mb-3 uppercase tracking-wider">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map(skill => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 text-xs font-mono font-medium
                          bg-[var(--color-hover-background)] text-[var(--color-text-primary)]
                          border border-[var(--color-border)] rounded-md
                          hover:border-[var(--color-primary)]/60 hover:shadow-[0_0_10px_rgba(0,255,170,0.1)]
                          transition-all duration-200 cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ═══ EDUCAÇÃO ═══ */}
          <section id="education" className="section-enter" ref={addRef}>
            <SectionTitle>Educação</SectionTitle>
            <div className="space-y-6">
              {DATA.education.map((edu, i) => (
                <div key={i} className="rounded-lg p-6 border border-[var(--color-border)] bg-[var(--color-card-background)] hover:bg-[var(--color-hover-background)] transition-all duration-300">
                  <h3 className="text-lg font-semibold font-mono text-[var(--color-text-primary)] mb-1">{edu.degree}</h3>
                  <p className="font-medium font-mono text-[var(--color-text-primary)] text-sm">{edu.school}</p>
                  <p className="text-xs font-mono text-[var(--color-text-secondary)] mb-3">{edu.period}</p>
                  <p className="text-sm font-mono text-[var(--color-text-secondary)]">{edu.desc}</p>
                </div>
              ))}
            </div>

            {/* Certificados */}
            <div className="mt-8">
              <h3 className="text-sm font-mono text-[var(--color-text-secondary)] mb-3 uppercase tracking-wider">
                Certificados
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DATA.certificates.map((cert, i) => {
                  const inner = (
                    <>
                      <FiAward className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <p className="text-sm font-mono font-medium text-[var(--color-text-primary)] truncate">{cert.name}</p>
                        <p className="text-xs font-mono text-[var(--color-text-secondary)]">{cert.issuer}</p>
                      </div>
                    </>
                  );
                  const baseClass = 'flex items-start gap-3 rounded-lg p-4 border border-[var(--color-border)] bg-[var(--color-card-background)] transition-all duration-300';
                  return cert.link ? (
                    <a
                      key={i}
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${baseClass} hover:border-[var(--color-primary)]/40 hover:bg-[var(--color-hover-background)] group`}
                    >
                      {inner}
                      <FiExternalLink className="w-3.5 h-3.5 text-[var(--color-text-secondary)] opacity-0 group-hover:opacity-100 transition-opacity ml-auto shrink-0 mt-1" />
                    </a>
                  ) : (
                    <div key={i} className={baseClass}>
                      {inner}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ═══ GITHUB ACTIVITY ═══ */}
          <section id="github" className="section-enter" ref={addRef}>
            <SectionTitle>GitHub Activity</SectionTitle>
            <GitHubActivity username="edudouraado" profileUrl={DATA.github} />
          </section>

          {/* ═══ CONTATO ═══ */}
          <section id="contact" className="section-enter" ref={addRef}>
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card-background)] p-8 text-center space-y-5">
              <h2 className="text-2xl font-bold font-mono text-[var(--color-text-primary)]">Vamos conversar?</h2>
              <p className="text-sm font-mono text-[var(--color-text-secondary)]">{DATA.availability}</p>
              <div className="flex flex-wrap justify-center gap-3">
                <a href={`mailto:${DATA.email}`} className={BTN_PRIMARY}><FiMail className="w-4 h-4" />Enviar e-mail</a>
                <a href={DATA.linkedin} target="_blank" rel="noopener noreferrer" className={BTN_OUTLINE}><FaLinkedin className="w-4 h-4" />LinkedIn</a>
              </div>
            </div>
          </section>

          {/* ═══ FOOTER ═══ */}
          <footer className="text-center pt-8 border-t border-[var(--color-border)]">
            <p className="text-xs font-mono text-[var(--color-text-secondary)]">
              © {new Date().getFullYear()} <span className="text-[var(--color-primary)]">{DATA.name}</span> — Feito com React & Tailwind CSS
            </p>
          </footer>

        </div>
      </div>
    </>
  );
}

/* ─── SOCIAL LINK ─── */
function SocialLink({ href, icon, label, download }) {
  return (
    <a
      href={href}
      target={download ? undefined : '_blank'}
      rel="noopener noreferrer"
      download={download}
      className="flex items-center gap-3 font-mono font-medium text-[var(--color-text-primary)]
                 hover:text-[var(--color-text-secondary)] transition-colors group"
    >
      {icon}
      <span className="text-sm">{label}</span>
    </a>
  );
}

/* ─── MENU DE CURRÍCULOS ─── */
function ResumeMenu() {
  return (
    <details className="relative">
      <summary className={`${BTN_OUTLINE} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
        <FiFileText className="w-4 h-4" />Baixar currículo ▾
      </summary>
      <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 z-20 w-56 rounded-lg border border-[var(--color-primary)] bg-black p-1 shadow-xl">
        {DATA.resumes.map(r => (
          <a
            key={r.file}
            href={encodeURI(`/${r.file}`)}
            download={r.file}
            onClick={e => e.currentTarget.closest('details').removeAttribute('open')}
            className="block rounded-md px-3 py-2 text-left text-sm font-mono text-[var(--color-text-primary)] hover:bg-[var(--color-hover-background)]"
          >
            {r.label}
          </a>
        ))}
      </div>
    </details>
  );
}

/* ─── PROJECT CARD ─── */
function ProjectCard({ proj }) {
  return (
    <article className={`group bg-[var(--color-card-background)] border border-[var(--color-border)] overflow-hidden
                         hover:border-[var(--color-primary)]/40 transition-all duration-300 rounded-2xl flex flex-col
                         ${proj.featured ? 'md:col-span-2' : ''}`}>
      <div className="w-full h-1 bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-accent)] to-transparent" />

      {proj.image && (
        <a href={proj.link} target="_blank" rel="noopener noreferrer" className="block bg-white">
          <img src={proj.image} alt={`Painel do projeto ${proj.name}`} width="1080" height="696" loading="lazy" className="w-full h-auto" />
        </a>
      )}

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center justify-between gap-2 mb-3 text-xs font-mono text-[var(--color-text-secondary)]">
          <span>{proj.type} • {proj.date}</span>
          {proj.status && <span className="text-[10px] uppercase tracking-wider text-yellow-400">{proj.status}</span>}
        </div>

        <h3 className="text-xl font-bold font-mono text-[var(--color-text-primary)] mb-3">{proj.name}</h3>

        <div className="flex-grow mb-4 space-y-2 text-sm font-mono leading-relaxed text-[var(--color-text-secondary)]">
          {proj.desc && <p>{proj.desc}</p>}
          {proj.points?.map(([label, text]) => (
            <p key={label}><span className="text-[var(--color-text-primary)] font-semibold">{label}:</span> {text}</p>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {proj.tech.map(t => (
            <span key={t} className="text-xs px-2.5 py-1 font-mono bg-[var(--color-text-secondary)]/10
              text-[var(--color-text-secondary)] rounded-md border border-[var(--color-border)]">
              {t}
            </span>
          ))}
        </div>

        {(proj.link || proj.github) && (
          <div className="mt-5 flex flex-wrap gap-3">
            {proj.link && (
              <a href={proj.link} target="_blank" rel="noopener noreferrer" className={BTN_PRIMARY}>
                <FiExternalLink className="w-4 h-4" />{proj.linkLabel || 'Website'}
              </a>
            )}
            {proj.github && (
              <a href={proj.github} target="_blank" rel="noopener noreferrer" className={BTN_OUTLINE}>
                <FaGithub className="w-4 h-4" />Código
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
