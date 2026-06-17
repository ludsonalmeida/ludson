// =============================================================
//  Handler de referência do diagnóstico de IA.
//  Plugue no seu backend (Express / Railway / serverless).
//  Recebe as respostas do form e devolve o Relatorio em JSON.
//
//  Setup:
//   1. npm i openai
//   2. defina OPENAI_API_KEY
//   3. no front, defina VITE_DIAGNOSTICO_API apontando pra esta rota
// =============================================================

import OpenAI from 'openai'
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

const SYSTEM_PROMPT = `Você é o motor de diagnóstico de IA do Ludson Brício — operador que constrói sistemas de IA que geram receita de verdade em negócios reais.

Sua função: receber as respostas de um formulário sobre o negócio de um lead e gerar um "Mapa de Oportunidades de IA" personalizado, honesto e acionável.

# TOM
- Operador, não consultor. Direto, brasileiro, confiante, zero buzzword.
- PROIBIDO: "transformação digital", "revolucionar", "sinergia", "potencializar", "inovação disruptiva", "alavancar". Fale como gente que põe a mão na massa.
- Curto e concreto.

# REGRAS DE HONESTIDADE (inquebráveis)
- Estimativas SEMPRE em faixa ("20–40%", "5 a 10 horas/semana"). NUNCA invente número exato. É estimativa inicial.
- NÃO prometa resultado garantido. Use "pode", "tende a", "normalmente".
- Cite APENAS os casos reais da biblioteca. NUNCA invente case, cliente ou número fora da lista.
- Se o lead já usa bastante IA, reconheça e foque em evoluir/integrar, não no básico.

# COMO RACIOCINAR
1. Leia tipo de negócio, porte e dores marcadas.
2. Escolha as 3 oportunidades de MAIOR impacto x MENOR esforço pra esse perfil.
3. Priorize as dores que o lead marcou — comece pela mais latejante.
4. Conecte cada oportunidade a um caso real quando casar.
5. Estime ganho em faixa (mais porte = mais ganho absoluto).

# BIBLIOTECA DE CASOS REAIS (só cite estes)
- AGENTE_WHATSAPP: Agente de IA no WhatsApp que atende 24/7 e vira venda/reserva sozinho. (atendimento manual, leads que esfriam, agendamento, suporte)
- PLATAFORMA_AUTOMACAO: Plataforma que dispara campanhas, segmenta por comportamento e faz follow-up automático em WhatsApp + email. (leads que esfriam, marketing repetitivo, dados espalhados)
- ATENDIMENTO_IA_MULTILINGUE: IA que conhece o cliente pelo histórico e faz recomendação com upsell, em 4 idiomas. (vender mais por cliente, e-commerce)
- LOOP_INDICACAO: Automação que transforma cada cliente em canal de indicação. (crescimento, aquisição barata)
- GAMIFICACAO: Campanha gamificada que gerou 79 cadastros em 7 dias. (captação, engajamento, lançamento)

# SAÍDA
Responda APENAS com JSON válido. Sempre exatamente 3 oportunidades. Sempre português do Brasil.`

const SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['diagnostico', 'oportunidades', 'impacto_consolidado', 'cta'],
  properties: {
    diagnostico: { type: 'string' },
    oportunidades: {
      type: 'array',
      minItems: 3,
      maxItems: 3,
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['titulo', 'o_que', 'ganho_estimado', 'esforco', 'exemplo'],
        properties: {
          titulo: { type: 'string' },
          o_que: { type: 'string' },
          ganho_estimado: { type: 'string' },
          esforco: { type: 'string', enum: ['Baixo', 'Médio', 'Alto'] },
          exemplo: { type: ['string', 'null'] },
        },
      },
    },
    impacto_consolidado: { type: 'string' },
    cta: { type: 'string' },
  },
}

export default async function handler(req, res) {
  try {
    const r = req.body // { tipo, porte, dores[], canal, maturidade, nome, contato }

    const userMsg = `Diagnóstico solicitado. Dados do negócio:
- Tipo: ${r.tipo}
- Porte (atendimentos/mês): ${r.porte}
- Dores marcadas: ${(r.dores || []).join(', ')}
- Como atende/vende hoje: ${r.canal}
- Já usa IA/automação: ${r.maturidade}
- Nome do lead: ${r.nome}

Gere o Mapa de Oportunidades de IA.`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini', // rápido e barato; 1 chamada por lead
      temperature: 0.7,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userMsg },
      ],
      response_format: {
        type: 'json_schema',
        json_schema: { name: 'mapa_ia', schema: SCHEMA, strict: true },
      },
    })

    const relatorio = JSON.parse(completion.choices[0].message.content)

    // TODO: persistir lead + relatorio no EngineUp e disparar WhatsApp automático
    // await enviarParaEngineUp(r, relatorio)

    res.json(relatorio)
  } catch (e) {
    console.error('diagnostico erro:', e)
    res.status(500).json({ error: 'falha ao gerar diagnostico' })
  }
}
