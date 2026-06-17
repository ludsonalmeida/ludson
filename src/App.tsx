import { useState, useEffect } from 'react'
import Diagnostico from './Diagnostico'

/* Scroll-reveal aditivo: revela elementos [data-reveal] ao entrar na viewport.
   Respeita prefers-reduced-motion. Não altera nenhum texto. */
function useScrollReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-revealed'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            ;(e.target as HTMLElement).classList.add('is-revealed')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

// Links externos — troque via .env (VITE_LINK_AGENDA) ou aqui.
const LINK_AGENDA = (import.meta.env.VITE_LINK_AGENDA as string) ?? 'https://wa.me/55SEUNUMERO'
const LINK_LINKEDIN = 'https://www.linkedin.com/in/ludsonalmeida'
const LINK_INSTAGRAM = '' // preencha pra mostrar o ícone do Instagram
const LINK_YOUTUBE = '' // preencha pra mostrar o ícone do YouTube

/* ============================================================
   Ícones (SVG inline, stroke currentColor) — visual limpo e leve
   ============================================================ */
const ICONS: Record<string, JSX.Element> = {
  sparkle: <path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z" />,
  barChart: (
    <>
      <path d="M3 3v18h18" />
      <rect x="7" y="11" width="3" height="6" rx="1" />
      <rect x="12" y="7" width="3" height="10" rx="1" />
      <rect x="17" y="13" width="3" height="4" rx="1" />
    </>
  ),
  trendingUp: (
    <>
      <polyline points="3 17 9 11 13 15 21 7" />
      <polyline points="15 7 21 7 21 13" />
    </>
  ),
  zap: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />,
  chat: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </>
  ),
  gift: (
    <>
      <polyline points="20 12 20 22 4 22 4 12" />
      <rect x="2" y="7" width="20" height="5" />
      <line x1="12" y1="22" x2="12" y2="7" />
      <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
      <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
    </>
  ),
  dollar: (
    <>
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </>
  ),
  trophy: (
    <>
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </>
  ),
  menu: (
    <>
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect x="4" y="4" width="16" height="18" rx="2" />
      <path d="M8 11h8" />
      <path d="M8 15h6" />
    </>
  ),
  rocket: (
    <>
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </>
  ),
  arrowRight: (
    <>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </>
  ),
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  instagram: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </>
  ),
  youtube: (
    <>
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
    </>
  ),
}
function Icon({ name }: { name: string }) {
  const p = ICONS[name]
  if (!p) return null
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {p}
    </svg>
  )
}

// Números de NEGÓCIO (não "techês"), todos verificáveis nos artigos do LinkedIn
const STATS = [
  { icon: 'barChart', num: 'R$ 296 mil', label: 'economizados/ano', sub: 'ideias próprias no lugar de ferramentas caras' },
  { icon: 'trendingUp', num: '+R$ 1 mi', label: 'faturados', sub: 'faturar estruturado com growth e automação' },
  { icon: 'zap', num: '48h', label: 'do zero ao ar', sub: 'ideias de Copa, produto completo e MVPs' },
  { icon: 'chat', num: '24/7', label: 'no WhatsApp', sub: 'agente de IA atendendo sozinho por você' },
]

// Provas reais com fonte verificável (link pro artigo do LinkedIn)
const PROVAS: { icon: string; txt: JSX.Element; fonte: string }[] = [
  {
    icon: 'dollar',
    txt: (
      <>
        <strong>Troquei R$ 300 mil/ano em ferramentas</strong> (Botmaker, RD Station e CRM)
        por um sistema próprio que custa menos de R$ 4 mil/ano — rodando em produção, com
        clientes reais.
      </>
    ),
    fonte:
      'https://www.linkedin.com/pulse/gastei-r0-com-botmaker-rd-station-e-crm-de-terceiro-tá-ludson-bricio-oazjf/',
  },
  {
    icon: 'trophy',
    txt: (
      <>
        <strong>Transformei a Copa do Mundo em produto:</strong> um bolão com 104 jogos, do
        zero ao ar em 48 horas.
      </>
    ),
    fonte:
      'https://www.linkedin.com/pulse/transformei-copa-do-mundo-em-produto-104-jogos-virando-ludson-bricio-qq4if/',
  },
  {
    icon: 'menu',
    txt: (
      <>
        <strong>Virei um cardápio digital em sistema de negócio:</strong> 3 unidades, ~600
        produtos, 4 idiomas e uma IA que reconhece o cliente pelo CPF — lançado com zero bug.
      </>
    ),
    fonte:
      'https://www.linkedin.com/pulse/como-transformamos-um-cardápio-digital-em-sistema-de-negócio-bricio-vh6vf/',
  },
  {
    icon: 'rocket',
    txt: (
      <>
        <strong>Fiz um festival faturar mais de R$ 1 milhão</strong> e vender 11 mil
        ingressos com growth hacking.
      </>
    ),
    fonte:
      'https://pt.linkedin.com/posts/ludsonalmeida_case-na-praia-festival-uma-gambiarra-que-activity-7151535152437833728-OInA',
  },
]

// Depoimentos — PREENCHA com depoimentos REAIS de clientes (não invente).
// Enquanto vazio, a seção não aparece. Ex: { nome, papel, texto }
const DEPOIMENTOS: { nome: string; papel: string; texto: string }[] = []

const CASES = [
  {
    icon: 'chat',
    titulo: 'Agente de IA no WhatsApp',
    txt: 'Atende 24h, responde na hora e transforma conversa em venda — sozinho, sem equipe.',
  },
  {
    icon: 'settings',
    titulo: 'Plataforma de automações',
    txt: 'Dispara campanhas, segmenta por comportamento e faz follow-up em tempo real.',
  },
  {
    icon: 'trendingUp',
    titulo: 'Loop de indicação',
    txt: 'Automação que transforma cada cliente em canal de aquisição previsível.',
  },
  {
    icon: 'gift',
    titulo: 'Campanhas gamificadas',
    txt: '7º cadastro, semana temática e desafios que constroem funil e aumentam LTV.',
    featured: true,
  },
]

const PASSOS = [
  { n: '1', t: 'Você responde 6 perguntas', d: 'Sobre seu negócio, operação e principais desafios.' },
  { n: '2', t: 'Uma IA analisa', d: 'Cruza sua realidade com casos reais de automação.' },
  { n: '3', t: 'Você recebe seu mapa', d: 'Oportunidades de IA priorizadas por impacto e ROI.' },
]

// Foto do Ludson — coloque os arquivos em public/.
// Hero: public/ludson-hero.png (de preferência recortado/sem fundo).
// Quem: public/ludson.jpg. Enquanto não existirem, mostra um placeholder elegante.
function Foto({ src, alt, className }: { src: string; alt: string; className: string }) {
  const [erro, setErro] = useState(false)
  if (erro) {
    return (
      <div className={`${className} foto--fallback`} aria-hidden="true">
        <span>LB</span>
      </div>
    )
  }
  return <img className={className} src={src} alt={alt} onError={() => setErro(true)} />
}

// SELETOR DE TEMA — TEMPORÁRIO (pra testar cores). Remover antes de publicar.
const TEMAS = [
  { id: 'roxo', nome: 'Roxo', cor: '#6c5ce7' },
  { id: 'esmeralda', nome: 'Esmeralda', cor: '#10b981' },
  { id: 'azul', nome: 'Azul', cor: '#3b82f6' },
  { id: 'ambar', nome: 'Âmbar', cor: '#d4a24e' },
  { id: 'petroleo', nome: 'Petróleo', cor: '#0ea5a5' },
]
function ThemeSwitcher() {
  const [tema, setTema] = useState('roxo')
  const [neutro, setNeutro] = useState(false)
  function aplicar(id: string) {
    setTema(id)
    if (id === 'roxo') delete document.documentElement.dataset.theme
    else document.documentElement.dataset.theme = id
  }
  function toggleFundo() {
    const novo = !neutro
    setNeutro(novo)
    if (novo) document.documentElement.dataset.bg = 'neutro'
    else delete document.documentElement.dataset.bg
  }
  return (
    <div className="theme-switcher">
      <span>tema</span>
      <div className="ts-dots">
        {TEMAS.map((t) => (
          <button
            key={t.id}
            className={tema === t.id ? 'on' : ''}
            style={{ background: t.cor }}
            title={t.nome}
            aria-label={`Tema ${t.nome}`}
            onClick={() => aplicar(t.id)}
          />
        ))}
      </div>
      <span className="ts-sep" />
      <button className={`ts-bg ${neutro ? 'on' : ''}`} onClick={toggleFundo}>
        {neutro ? 'fundo neutro' : 'fundo brilho'}
      </button>
    </div>
  )
}

export default function App() {
  const [aberto, setAberto] = useState(false)
  const abrir = () => setAberto(true)
  useScrollReveal()

  const sociais = [
    { id: 'linkedin', url: LINK_LINKEDIN, label: 'LinkedIn' },
    { id: 'instagram', url: LINK_INSTAGRAM, label: 'Instagram' },
    { id: 'youtube', url: LINK_YOUTUBE, label: 'YouTube' },
  ].filter((s) => s.url)

  return (
    <>
      <header className="topbar">
        <span className="logo">
          Ludson Brício <em>— growth com IA</em>
        </span>
        <button className="btn-cta sm" onClick={abrir}>
          Diagnóstico grátis →
        </button>
      </header>

      {/* HERO — duas colunas: texto + foto orbital */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <span className="hero-orb hero-orb--a" />
          <span className="hero-orb hero-orb--b" />
          <span className="hero-grid" />
          <span className="hero-noise" />
        </div>
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="eyebrow" data-reveal>
              <Icon name="sparkle" /> Consultoria e sistemas de IA
            </span>
            <h1 data-reveal>
              Descubra onde a IA vira receita no seu negócio{' '}
              <span className="hl">— antes de gastar um real.</span>
            </h1>
            <p className="hero-sub" data-reveal>
              Responda 6 perguntas. Uma IA cruza sua operação com casos reais — que eu
              construí e rodo no meu próprio negócio — e te entrega na hora o mapa de onde
              cortar custo e aumentar venda.
            </p>
            <div className="hero-cta" data-reveal>
              <button className="btn-cta lg" onClick={abrir}>
                Ver onde a IA me dá dinheiro →
              </button>
              <a className="btn-ghost lg" href={LINK_AGENDA} target="_blank" rel="noreferrer">
                <Icon name="chat" /> Falar com especialista
              </a>
            </div>
            <p className="hero-mini" data-reveal>
              Grátis <span>·</span> 60 segundos <span>·</span> Sem cadastros{' '}
              <span>·</span> Resultado na hora
            </p>
          </div>
          <div className="hero-media" data-reveal>
            <div className="hero-rings" aria-hidden="true">
              <span className="ring r1" />
              <span className="ring r2" />
              <span className="ring r3" />
              <span className="ring-dot d1" />
              <span className="ring-dot d2" />
            </div>
            <Foto src="/ludson-hero.png" alt="Ludson Brício" className="hero-foto" />
            <p className="scribble" aria-hidden="true">
              IA que trabalha por você, resultado que fica com você
            </p>
          </div>
        </div>
      </section>

      {/* PROVA SOCIAL — STATS BAND */}
      <section className="stats" aria-label="Números de prova">
        <div className="stats-inner">
          {STATS.map((s) => (
            <div className="stat" key={s.label} data-reveal>
              <span className="stat-ico">
                <Icon name={s.icon} />
              </span>
              <div className="stat-body">
                <span className="stat-num">{s.num}</span>
                <span className="stat-label">{s.label}</span>
                <span className="stat-sub">{s.sub}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SOLUÇÕES (cases) */}
      <section className="prova">
        <span className="eyebrow" data-reveal>Construí a que gera receita</span>
        <h2 data-reveal>
          Soluções que colocam a <span className="hl">IA para trabalhar</span> no seu negócio.
        </h2>
        <div className="cases">
          {CASES.map((c) => (
            <button
              className={`case${c.featured ? ' case--featured' : ''}`}
              key={c.titulo}
              onClick={abrir}
              data-reveal
            >
              <span className="case-icon">
                <Icon name={c.icon} />
              </span>
              <h3>{c.titulo}</h3>
              <p>{c.txt}</p>
              <span className="case-arrow">
                <Icon name="arrowRight" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="como">
        <span className="eyebrow" data-reveal>3 passos · 60 segundos</span>
        <h2 data-reveal>Como funciona</h2>
        <div className="passos">
          {PASSOS.map((p) => (
            <div className="passo" key={p.n} data-reveal>
              <span className="passo-n">{p.n}</span>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* QUEM SOU — duas colunas: foto + texto */}
      <section className="quem">
        <div className="quem-inner" data-reveal>
          <div className="quem-media">
            <Foto src="/ludson.jpg" alt="Ludson Brício" className="quem-foto" />
          </div>
          <div className="quem-copy">
            <span className="eyebrow">Quem está por trás</span>
            <h2>
              Quem é o <span className="quem-bar">Ludson</span>
            </h2>
            <p>
              Sou Ludson Brício — operador, construtor e growth. Pego um problema de negócio
              e entrego o sistema rodando, com IA, em tempo recorde. Alguns exemplos do que
              já coloquei no ar:
            </p>
            <ul className="quem-proof">
              {PROVAS.map((p, i) => (
                <li key={i}>
                  <span className="quem-proof-ico">
                    <Icon name={p.icon} />
                  </span>
                  <span className="quem-proof-txt">
                    {p.txt}{' '}
                    <a
                      className="quem-proof-src"
                      href={p.fonte}
                      target="_blank"
                      rel="noreferrer"
                    >
                      ver no LinkedIn ↗
                    </a>
                  </span>
                </li>
              ))}
            </ul>
            <div className="quem-dream">
              <p>
                É aqui que fica surpreendente: com IA, o limite virou a imaginação.{' '}
                <span className="hl">Se você consegue sonhar, dá pra construir.</span> Me diz
                onde você quer chegar — e a gente constrói junto.
              </p>
            </div>
            <button className="btn-cta" onClick={abrir}>
              Rodar meu diagnóstico →
            </button>
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS — aparece só quando houver depoimento real preenchido */}
      {DEPOIMENTOS.length > 0 && (
        <section className="depo">
          <span className="eyebrow" data-reveal>Quem já trabalhou comigo</span>
          <div className="depo-grid">
            {DEPOIMENTOS.map((d, i) => (
              <figure className="depo-card" key={i} data-reveal>
                <blockquote>{d.texto}</blockquote>
                <figcaption>
                  <strong>{d.nome}</strong>
                  <span>{d.papel}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* CTA FINAL */}
      <section className="final">
        <div className="final-glow" aria-hidden="true" />
        <span className="final-orbit final-orbit--l" aria-hidden="true">
          <span /><span />
        </span>
        <span className="final-orbit final-orbit--r" aria-hidden="true">
          <span /><span />
        </span>
        <div className="final-inner" data-reveal>
          <h2>
            Pronto pra ver onde <span className="hl">a IA te dá dinheiro?</span>
          </h2>
          <button className="btn-cta lg" onClick={abrir}>
            Rodar meu diagnóstico grátis →
          </button>
          <p className="hero-mini">
            Grátis <span>·</span> Sem compromisso <span>·</span> Resultado na hora
          </p>
        </div>
      </section>

      <footer className="rodape">
        <div className="rodape-inner">
          <div className="rodape-marca-bloco">
            <span className="rodape-marca">
              Ludson Brício <em>— growth com IA</em>
            </span>
            <span className="rodape-copy">© 2025 Todos os direitos reservados.</span>
          </div>
          <p className="rodape-priv">
            Uso seus dados só pra te entregar o diagnóstico e entrar em contato. Sem spam e
            sem repasse a terceiros.
          </p>
          {sociais.length > 0 && (
            <div className="rodape-social">
              <span>Conecte-se</span>
              <nav>
                {sociais.map((s) => (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                  >
                    <Icon name={s.id} />
                  </a>
                ))}
              </nav>
            </div>
          )}
        </div>
      </footer>

      {aberto && <Diagnostico onClose={() => setAberto(false)} />}

      {/* TEMPORÁRIO: seletor de tema pra testar cores. Remover antes de publicar. */}
      <ThemeSwitcher />
    </>
  )
}
