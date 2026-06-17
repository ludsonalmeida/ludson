# Ludson Brício — Funil de IA

Landing page de resposta direta + **diagnóstico de IA automático**. Tráfego frio →
LP → diagnóstico (isca + demo + captura) → lead quente → call → projeto sob medida.

Stack: Vite + React 18 + TypeScript, CSS puro. Projeto standalone (domínio próprio).

## Rodar local

```bash
npm install
npm run dev
```

A v1 já funciona **sem API key**: o diagnóstico usa um gerador mock local que monta
um relatório personalizado a partir das respostas. Bom pra demonstrar e validar copy.

## Ligar a IA de verdade

1. Suba o handler `api/diagnostico.example.js` no seu backend (Express/Railway/serverless).
2. `npm i openai`, defina `OPENAI_API_KEY`.
3. No `.env`, aponte `VITE_DIAGNOSTICO_API` pra essa rota.
4. (Opcional) No handler, pluga o disparo do lead pro **EngineUp** + WhatsApp automático.

## Estrutura

- `src/App.tsx` — a landing (hero, prova, como funciona, quem sou, CTAs).
- `src/Diagnostico.tsx` — o fluxo interativo de 6 passos + captura + relatório.
- `src/diagnostico.ts` — perguntas, biblioteca de cases, tipos, mock e chamada de API.
- `api/diagnostico.example.js` — backend de referência com o system prompt embutido.

## Próximos passos

- [ ] Trocar `VITE_LINK_AGENDA` pelo seu link de agenda real.
- [ ] Plugar OpenAI + EngineUp (captura + WhatsApp automático).
- [ ] Pixel/CAPI (Meta) e tag do Google pra rodar tráfego.
- [ ] Demo viva do agente de WhatsApp na própria LP (opcional, fortíssimo).
