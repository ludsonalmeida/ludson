import { useState } from 'react'
import {
  PERGUNTAS,
  gerarRelatorio,
  type Respostas,
  type Relatorio,
} from './diag-data'

type Fase = 'perguntas' | 'captura' | 'gerando' | 'relatorio' | 'erro'

const VAZIO: Respostas = {
  tipo: '',
  porte: '',
  dores: [],
  canal: '',
  maturidade: '',
  nome: '',
  contato: '',
}

// Link de agendamento da call de estratégia (troque pelo seu Calendly/etc.)
const LINK_AGENDA =
  import.meta.env.VITE_LINK_AGENDA ?? 'https://wa.me/55SEUNUMERO'

export default function Diagnostico({ onClose }: { onClose: () => void }) {
  const [fase, setFase] = useState<Fase>('perguntas')
  const [passo, setPasso] = useState(0)
  const [r, setR] = useState<Respostas>(VAZIO)
  const [relatorio, setRelatorio] = useState<Relatorio | null>(null)

  const pergunta = PERGUNTAS[passo]
  const total = PERGUNTAS.length + 1 // +1 = captura
  const progresso = Math.round(((passo + (fase === 'captura' ? 1 : 0)) / total) * 100)

  function escolher(valor: string) {
    const p = pergunta
    if (p.multi) {
      setR((prev) => {
        const atual = (prev[p.id as keyof Respostas] as string[]) ?? []
        const novo = atual.includes(valor)
          ? atual.filter((v) => v !== valor)
          : [...atual, valor]
        return { ...prev, [p.id]: novo }
      })
    } else {
      setR((prev) => ({ ...prev, [p.id]: valor }))
      // single-choice avança sozinho
      setTimeout(() => avancar(), 220)
    }
  }

  function avancar() {
    if (passo < PERGUNTAS.length - 1) setPasso((s) => s + 1)
    else setFase('captura')
  }

  function selecionado(valor: string): boolean {
    const v = r[pergunta.id as keyof Respostas]
    return Array.isArray(v) ? v.includes(valor) : v === valor
  }

  const podeAvancarMulti =
    pergunta?.multi && (r[pergunta.id as keyof Respostas] as string[])?.length > 0

  async function enviar(e: React.FormEvent) {
    e.preventDefault()
    setFase('gerando')
    try {
      const rel = await gerarRelatorio(r)
      setRelatorio(rel)
      setFase('relatorio')
      // TODO: aqui também dispara o lead pro EngineUp + WhatsApp automático
    } catch {
      setFase('erro')
    }
  }

  const passosTotais = PERGUNTAS.length + 1
  const passoAtual = fase === 'captura' ? PERGUNTAS.length : passo
  const gridCols = (pergunta?.opcoes.length ?? 0) >= 6 ? 2 : 1

  return (
    <div className="diag-overlay" role="dialog" aria-modal="true">
      <div className="diag-card">
        <button className="diag-close" onClick={onClose} aria-label="Fechar">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path
              d="M4 4l8 8M12 4l-8 8"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {(fase === 'perguntas' || fase === 'captura') && (
          <div className="diag-head">
            <div className="diag-head-top">
              <span className="diag-step-n">
                {fase === 'captura'
                  ? `Etapa ${passosTotais} de ${passosTotais}`
                  : `Pergunta ${passo + 1} de ${total}`}
              </span>
              <div className="diag-dots" aria-hidden="true">
                {Array.from({ length: passosTotais }).map((_, i) => (
                  <span
                    key={i}
                    className={`diag-dot ${
                      i < passoAtual ? 'done' : i === passoAtual ? 'now' : ''
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="diag-progress">
              <div className="diag-progress-bar" style={{ width: `${progresso}%` }} />
            </div>
          </div>
        )}

        {/* ---------- PERGUNTAS ---------- */}
        {fase === 'perguntas' && (
          <div className="diag-step" key={passo}>
            <h2>{pergunta.titulo}</h2>
            {pergunta.subtitulo && <p className="diag-sub">{pergunta.subtitulo}</p>}

            <div className="diag-opcoes" data-cols={gridCols}>
              {pergunta.opcoes.map((o, i) => (
                <button
                  key={o.valor}
                  className={`diag-opcao ${selecionado(o.valor) ? 'sel' : ''}`}
                  onClick={() => escolher(o.valor)}
                  aria-pressed={selecionado(o.valor)}
                  style={{ '--i': i } as React.CSSProperties}
                >
                  {o.icon && (
                    <span className="diag-opcao-icon" aria-hidden="true">
                      {o.icon}
                    </span>
                  )}
                  <span className="diag-opcao-label">{o.label}</span>
                  <span className="diag-opcao-key" aria-hidden="true">
                    {pergunta.multi
                      ? selecionado(o.valor)
                        ? '✓'
                        : ''
                      : String.fromCharCode(65 + i)}
                  </span>
                </button>
              ))}
            </div>

            <div className="diag-nav">
              {passo > 0 && (
                <button className="diag-voltar" onClick={() => setPasso((s) => s - 1)}>
                  ← Voltar
                </button>
              )}
              {pergunta.multi && (
                <button
                  className="btn-cta"
                  disabled={!podeAvancarMulti}
                  onClick={avancar}
                >
                  Continuar →
                </button>
              )}
            </div>
          </div>
        )}

        {/* ---------- CAPTURA ---------- */}
        {fase === 'captura' && (
          <form className="diag-step" onSubmit={enviar} key="captura">
            <div className="diag-teaser" aria-hidden="true">
              <div className="diag-teaser-doc">
                <span className="diag-teaser-badge">Mapa de IA</span>
                <span className="diag-teaser-line w70" />
                <span className="diag-teaser-line w90" />
                <span className="diag-teaser-line w55" />
                <div className="diag-teaser-cards">
                  <span className="diag-teaser-mini" />
                  <span className="diag-teaser-mini" />
                  <span className="diag-teaser-mini" />
                </div>
              </div>
              <span className="diag-teaser-lock">🔒</span>
            </div>
            <span className="diag-step-n">Quase lá 🔥</span>
            <h2>Seu mapa de IA está pronto.</h2>
            <p className="diag-sub">
              Pra onde envio o relatório completo? Mando também por WhatsApp.
            </p>
            <label className="diag-field">
              <span className="diag-field-ico" aria-hidden="true">
                👤
              </span>
              <input
                className="diag-input"
                placeholder="Seu nome"
                value={r.nome}
                onChange={(e) => setR({ ...r, nome: e.target.value })}
                required
              />
            </label>
            <label className="diag-field">
              <span className="diag-field-ico" aria-hidden="true">
                💬
              </span>
              <input
                className="diag-input"
                placeholder="WhatsApp (com DDD) ou e-mail"
                value={r.contato}
                onChange={(e) => setR({ ...r, contato: e.target.value })}
                required
              />
            </label>
            <button className="btn-cta full" type="submit">
              Ver meu diagnóstico →
            </button>
            <p className="diag-mini">Sem spam. É só pra te entregar o diagnóstico.</p>
          </form>
        )}

        {/* ---------- GERANDO ---------- */}
        {fase === 'gerando' && (
          <div className="diag-step diag-center">
            <div className="diag-thinking" aria-hidden="true">
              <span className="diag-thinking-core" />
              <span className="diag-thinking-ring" />
              <span className="diag-thinking-ring r2" />
            </div>
            <h2>Analisando seu negócio…</h2>
            <p className="diag-sub">A IA está cruzando suas respostas com casos reais.</p>
            <div className="diag-skel" aria-hidden="true">
              <span className="diag-skel-line w80" />
              <span className="diag-skel-line w60" />
              <span className="diag-skel-line w90" />
            </div>
          </div>
        )}

        {/* ---------- RELATÓRIO ---------- */}
        {fase === 'relatorio' && relatorio && (
          <div className="diag-step diag-relatorio">
            <span className="diag-badge">Seu Mapa de IA</span>
            <p className="diag-diagnostico">{relatorio.diagnostico}</p>

            <div className="diag-ops">
              {relatorio.oportunidades.map((op, i) => (
                <div className="diag-op" key={i}>
                  <div className="diag-op-top">
                    <span className="diag-op-n">{i + 1}</span>
                    <h3>{op.titulo}</h3>
                    <span className={`diag-tag esf-${op.esforco.toLowerCase()}`}>
                      Esforço {op.esforco}
                    </span>
                  </div>
                  <p className="diag-op-oq">{op.o_que}</p>
                  <p className="diag-op-ganho">📈 {op.ganho_estimado}</p>
                  {op.exemplo && <p className="diag-op-ex">💡 {op.exemplo}</p>}
                </div>
              ))}
            </div>

            <p className="diag-impacto">{relatorio.impacto_consolidado}</p>

            <div className="diag-fechamento">
              <p>{relatorio.cta}</p>
              <a className="btn-cta full" href={LINK_AGENDA} target="_blank" rel="noreferrer">
                Quero colocar isso no ar — agendar 30 min →
              </a>
            </div>
          </div>
        )}

        {/* ---------- ERRO ---------- */}
        {fase === 'erro' && (
          <div className="diag-step diag-center">
            <h2>Ops, deu um nó aqui.</h2>
            <p className="diag-sub">Tenta de novo em instantes.</p>
            <button className="btn-cta" onClick={() => setFase('captura')}>
              Tentar de novo
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
