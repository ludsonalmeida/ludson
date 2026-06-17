// =============================================================
// Cérebro do diagnóstico — perguntas, biblioteca de cases,
// tipos, e o gerador do relatório (API real OU mock local).
// =============================================================

export type Pergunta = {
  id: string
  titulo: string
  subtitulo?: string
  multi?: boolean
  opcoes: { valor: string; label: string; icon?: string }[]
}

export const PERGUNTAS: Pergunta[] = [
  {
    id: 'tipo',
    titulo: 'Que tipo de negócio é o seu?',
    opcoes: [
      { valor: 'food', label: 'Restaurante / food service', icon: '🍽️' },
      { valor: 'varejo', label: 'Varejo / loja física', icon: '🏪' },
      { valor: 'servicos', label: 'Serviços', icon: '🛠️' },
      { valor: 'saude', label: 'Clínica / saúde', icon: '🩺' },
      { valor: 'ecommerce', label: 'E-commerce', icon: '🛒' },
      { valor: 'industria', label: 'Indústria', icon: '🏭' },
      { valor: 'agencia', label: 'Agência / marketing', icon: '📣' },
      { valor: 'outro', label: 'Outro', icon: '✨' },
    ],
  },
  {
    id: 'porte',
    titulo: 'Qual o porte?',
    subtitulo: 'Atendimentos ou clientes por mês, mais ou menos.',
    opcoes: [
      { valor: 'ate100', label: 'Até 100', icon: '🌱' },
      { valor: '100a500', label: '100 a 500', icon: '📈' },
      { valor: '500a2k', label: '500 a 2 mil', icon: '🚀' },
      { valor: '2k+', label: '2 mil ou mais', icon: '🏆' },
    ],
  },
  {
    id: 'dores',
    titulo: 'Onde você mais perde tempo ou dinheiro hoje?',
    subtitulo: 'Pode marcar mais de uma.',
    multi: true,
    opcoes: [
      { valor: 'atendimento', label: 'Atendimento / WhatsApp na mão', icon: '💬' },
      { valor: 'leads', label: 'Leads que chegam e esfriam', icon: '🧊' },
      { valor: 'marketing', label: 'Marketing repetitivo', icon: '🔁' },
      { valor: 'agendamento', label: 'Agendamento / reservas', icon: '📅' },
      { valor: 'suporte', label: 'Suporte ao cliente', icon: '🎧' },
      { valor: 'dados', label: 'Dados espalhados, sem visão', icon: '📊' },
      { valor: 'naosei', label: 'Não sei dizer', icon: '🤔' },
    ],
  },
  {
    id: 'canal',
    titulo: 'Como você atende e vende hoje?',
    opcoes: [
      { valor: 'whatsapp', label: 'WhatsApp manual', icon: '📱' },
      { valor: 'equipe', label: 'Equipe de vendas', icon: '🤝' },
      { valor: 'site', label: 'Site / loja online', icon: '🌐' },
      { valor: 'presencial', label: 'Presencial', icon: '🏬' },
      { valor: 'misto', label: 'Um pouco de tudo', icon: '🔀' },
    ],
  },
  {
    id: 'maturidade',
    titulo: 'Você já usa alguma automação ou IA?',
    opcoes: [
      { valor: 'nada', label: 'Nada ainda', icon: '🆕' },
      { valor: 'pouco', label: 'Um pouco (ferramentas soltas)', icon: '🧩' },
      { valor: 'bastante', label: 'Bastante, quero evoluir', icon: '⚡' },
    ],
  },
]

export type Respostas = {
  tipo: string
  porte: string
  dores: string[]
  canal: string
  maturidade: string
  nome: string
  contato: string
}

export type Oportunidade = {
  titulo: string
  o_que: string
  ganho_estimado: string
  esforco: 'Baixo' | 'Médio' | 'Alto'
  exemplo: string | null
}

export type Relatorio = {
  diagnostico: string
  oportunidades: Oportunidade[]
  impacto_consolidado: string
  cta: string
}

// ---- Biblioteca de casos reais (os mesmos do system prompt) ----
const CASOS: Record<string, string> = {
  AGENTE_WHATSAPP:
    'foi exatamente isso que construí: um agente de IA no WhatsApp que atende 24/7 e transforma conversa em venda, sem equipe.',
  PLATAFORMA_AUTOMACAO:
    'construí uma plataforma que dispara campanha, segmenta cliente por comportamento e faz follow-up no automático.',
  ATENDIMENTO_IA_MULTILINGUE:
    'já fiz uma IA que conhece o cliente pelo histórico e faz recomendação com upsell, em 4 idiomas.',
  LOOP_INDICACAO:
    'montei um loop em que cada cliente vira canal de indicação, no automático.',
  GAMIFICACAO:
    'uma campanha gamificada que construí gerou 79 cadastros em 7 dias.',
}

// =============================================================
// Gerador do relatório
//  - Se VITE_DIAGNOSTICO_API estiver setada, chama o backend real.
//  - Senão, usa o mock local (totalmente funcional pra demo).
// =============================================================
export async function gerarRelatorio(r: Respostas): Promise<Relatorio> {
  const api = import.meta.env.VITE_DIAGNOSTICO_API as string | undefined
  if (api) {
    const resp = await fetch(api, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(r),
    })
    if (!resp.ok) throw new Error('Falha ao gerar diagnóstico')
    return (await resp.json()) as Relatorio
  }
  // Mock local — simula o tempo de "IA pensando"
  await new Promise((res) => setTimeout(res, 1800))
  return mockRelatorio(r)
}

// ---- Mock inteligente: gera relatório personalizado por respostas ----
const TIPO_LABEL: Record<string, string> = {
  food: 'restaurante',
  varejo: 'varejo',
  servicos: 'negócio de serviços',
  saude: 'clínica',
  ecommerce: 'e-commerce',
  industria: 'indústria',
  agencia: 'agência',
  outro: 'negócio',
}

const PORTE_FAIXA: Record<string, string> = {
  ate100: 'até 100 atendimentos/mês',
  '100a500': '100 a 500 atendimentos/mês',
  '500a2k': '500 a 2 mil atendimentos/mês',
  '2k+': '2 mil+ atendimentos/mês',
}

const PORTE_GANHO: Record<string, string> = {
  ate100: 'algumas horas por semana de volta',
  '100a500': '10 a 20 horas/semana da equipe de volta',
  '500a2k': 'o equivalente a 1 atendente em tempo integral',
  '2k+': 'o equivalente a 2+ atendentes, além de receita recuperada',
}

type Catalogo = Omit<Oportunidade, 'exemplo'> & { caso: keyof typeof CASOS | null }

const CATALOGO: Record<string, Catalogo> = {
  atendimento: {
    titulo: 'Agente de IA no WhatsApp 24/7',
    o_que: 'Uma IA que responde na hora, qualifica e empurra pra venda — sem você na tela.',
    ganho_estimado: 'pode cobrir 60–80% do atendimento repetitivo sozinha',
    esforco: 'Médio',
    caso: 'AGENTE_WHATSAPP',
  },
  leads: {
    titulo: 'Follow-up automático de todo lead',
    o_que: 'Cadência que dá retorno em todo contato na hora e reaquece quem esfriou.',
    ganho_estimado: 'tende a recuperar 20–40% dos leads que hoje ficam sem resposta',
    esforco: 'Médio',
    caso: 'PLATAFORMA_AUTOMACAO',
  },
  marketing: {
    titulo: 'Campanhas e segmentação no automático',
    o_que: 'IA que separa cliente novo, fiel e sumido e fala com cada um na hora certa.',
    ganho_estimado: 'normalmente sobe a recompra sem aumentar o time de marketing',
    esforco: 'Médio',
    caso: 'PLATAFORMA_AUTOMACAO',
  },
  agendamento: {
    titulo: 'Agendamento e confirmação automáticos',
    o_que: 'A IA agenda, confirma e lembra — e ainda manda convite pra trazer mais gente.',
    ganho_estimado: 'reduz no-show e tira o agendamento manual da sua mão',
    esforco: 'Baixo',
    caso: 'LOOP_INDICACAO',
  },
  suporte: {
    titulo: 'Suporte de primeira linha com IA',
    o_que: 'Resolve as dúvidas repetidas na hora e só passa pra humano o que importa.',
    ganho_estimado: 'pode resolver 50–70% dos tickets sem humano',
    esforco: 'Médio',
    caso: 'AGENTE_WHATSAPP',
  },
  dados: {
    titulo: 'Visão única do cliente',
    o_que: 'Junta seus dados espalhados e mostra quem vale ouro e quem está sumindo.',
    ganho_estimado: 'transforma dado parado em ação de venda concreta',
    esforco: 'Médio',
    caso: 'PLATAFORMA_AUTOMACAO',
  },
}

const FALLBACK_OPORTUNIDADES: string[] = ['atendimento', 'leads', 'marketing']

function mockRelatorio(r: Respostas): Relatorio {
  const tipo = TIPO_LABEL[r.tipo] ?? 'negócio'
  const porte = PORTE_FAIXA[r.porte] ?? 'seu porte'

  // Prioriza as dores marcadas; completa com fallback até ter 3.
  const escolhidas = r.dores.filter((d) => d in CATALOGO)
  for (const f of FALLBACK_OPORTUNIDADES) {
    if (escolhidas.length >= 3) break
    if (!escolhidas.includes(f)) escolhidas.push(f)
  }
  const top3 = escolhidas.slice(0, 3)

  const oportunidades: Oportunidade[] = top3.map((key) => {
    const c = CATALOGO[key]
    return {
      titulo: c.titulo,
      o_que: c.o_que,
      ganho_estimado: c.ganho_estimado,
      esforco: c.esforco,
      exemplo: c.caso ? CASOS[c.caso] : null,
    }
  })

  const dorPrincipal = r.dores[0]
  const dorTxt =
    dorPrincipal && dorPrincipal !== 'naosei'
      ? CATALOGO[dorPrincipal]?.titulo.toLowerCase() ?? 'tarefas manuais'
      : 'tarefas que se repetem todo dia'

  const evolui = r.maturidade === 'bastante'
  const diagnostico = evolui
    ? `Você é um ${tipo} com ${porte} e já usa automação — então o jogo aqui não é começar, é integrar e turbinar. Olhando suas respostas, há 3 frentes onde a IA pode subir um nível.`
    : `Um ${tipo} com ${porte} que ainda toca ${dorTxt} na mão costuma perder tempo e deixar dinheiro na mesa. A boa notícia: os 3 pontos abaixo dá pra automatizar hoje.`

  return {
    diagnostico,
    oportunidades,
    impacto_consolidado: `No seu porte, dá pra ganhar ${
      PORTE_GANHO[r.porte] ?? 'tempo e receita'
    } — estimativa inicial, a gente refina na conversa.`,
    cta: `${r.nome ? r.nome.split(' ')[0] + ', e' : 'E'}ssas 3 frentes são reais — eu construí cada uma no meu próprio negócio. A primeira pode estar no ar em até 14 dias. Bora marcar 30 min e eu te mostro exatamente como sai cada uma no seu caso?`,
  }
}
