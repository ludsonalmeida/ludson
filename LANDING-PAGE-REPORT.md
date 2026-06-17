# Diagnóstico da Landing Page — Ludson Brício

**Pergunta-guia:** isso gera confiança suficiente pra um visitante frio (a) rodar o diagnóstico e (b) agendar uma reunião?

## Nota de saúde

```
Confiança (Trust)        45/100   ← maior gargalo
Clareza da oferta        82/100
Fricção do formulário    78/100
Mobile                   80/100
Velocidade               70/100
Message match            80/100
--------------------------------
Prontidão geral          ~62/100
```

## Veredito honesto
- **Rodar o diagnóstico grátis:** SIM, o suficiente. É baixo compromisso, entrega valor antes de pedir, "sem cadastro pra começar". A fricção é baixa e a oferta é clara. Vai converter.
- **Agendar uma REUNIÃO:** AINDA NÃO. Reunião é compromisso alto, e hoje a página pede confiança baseada só em **autodeclaração** (eu fiz, eu construí), sem: rosto humano, depoimento, logo de cliente, prova visual ou link verificável. É exatamente o que falta pro cético dar o passo.

## Os 3 furos críticos de confiança (P0)
1. **Link de agendamento quebrado.** `VITE_LINK_AGENDA` é placeholder (`wa.me/55SEUNUMERO`). Quem clicar em "agendar" não vai a lugar nenhum. Vazamento direto de conversão.
2. **Nenhum rosto.** Marca pessoal sem foto = desconfiança. O visitante quer ver com quem vai falar. Hoje é 100% texto.
3. **Zero prova verificável.** Os números (R$296k, +R$1mi, 104 jogos) são fortes, mas não há como o visitante confirmar. Faltam: link pros artigos do LinkedIn (onde está tudo documentado), nomes/logos de clientes (Mané, Porks), prints dos sistemas rodando.

## Alto impacto (P1)
4. **Mostrar, não falar.** Não há nenhuma imagem dos produtos reais — print do agente vendendo no WhatsApp, do dashboard, do bolão. "Show don't tell" é o maior multiplicador de credibilidade que falta.
5. **Depoimento.** 1–3 frases de cliente real, com nome e função. Prova de terceiro vale mais que qualquer afirmação sua.
6. **Stats band fala "techês", não negócio.** "153+ endpoints" não diz nada pro dono de empresa (e cheira a TI, não a resultado). Trocar por números que o COMPRADOR sente: "R$ 296 mil/ano economizados", "+ R$ 1 mi gerado", "3 unidades 24/7", "48h do zero ao ar".
7. **Rodapé sem contato nem privacidade.** Página que captura WhatsApp/e-mail precisa de: contato real + nota de privacidade. Isso é confiança E exigência das plataformas de anúncio (Meta/Google).

## Polimento (P2)
8. **Plugar a IA real** (hoje é mock) — se um visitante esperto rodar e sentir genérico, a confiança cai.
9. **Fontes Trajan → .woff2 + preload.** Hoje são .ttf/.otf (~570KB) não pré-carregadas — afeta velocidade/LCP.
10. **Campos do formulário:** teclado certo (tel/e-mail) e validação inline; CTA full-width no mobile.

## Quick wins por impacto (ordem de execução)
1. Corrigir link de agendamento (P0 #1) — minutos.
2. Adicionar foto do Ludson + link pro LinkedIn nos exemplos (P0 #2, #3).
3. Reescrever a stats band pra números de negócio (P1 #6).
4. Rodapé com contato + privacidade (P1 #7).
5. Adicionar 1 print/depoimento real (P1 #4, #5).
6. Plugar IA real + woff2 (P2).
