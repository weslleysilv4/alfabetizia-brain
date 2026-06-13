---
tipo: decisao
titulo: Interface infantil — tipografia, contraste, hit targets e prevenção de toques acidentais
dominio: engenharia
status: rascunho
criado: 2026-06-13
atualizado: 2026-06-13
fontes: ["[[web-sherwin-nielsen-2019-ux-criancas]]", "[[web-bondi-2022-grafomotricidade]]"]
derivado_de: ["[[problematica]]", "[[abordagem-didatica-dual-progressiva]]", "[[dispositivo-alvo-tablet-touch]]", "[[amplitude-visuoatencional]]", "[[motivacao-leitora]]"]
tags: [adr, ui, ux-infantil, acessibilidade, tipografia, hit-target, design-system]
aliases: [adr-interface-infantil, ui-infantil]
---

# ADR — Interface infantil: tipografia, contraste, hit targets e prevenção de toques acidentais

## Contexto

A [[dispositivo-alvo-tablet-touch]] fixou tablet+touch como primário. Resta definir os **parâmetros visuais e de interação** específicos para crianças de 4–6 anos: tamanho mínimo de elementos tocáveis, escala tipográfica, contrastes, densidade de elementos por tela, gestos suportados, prevenção de toques acidentais durante traçado, e padrões de feedback.

[[web-sherwin-nielsen-2019-ux-criancas|Sherwin & Nielsen (2019)]] fornece a base operacional para a faixa "jovem" (3–5) e "intermediária" (6–8). [[amplitude-visuoatencional]] sustenta a necessidade de simplificação visual extrema na faixa 4–6 (poucos elementos, espaçamento generoso, foco único). A literatura sobre [[motivacao-leitora]] aponta animação e som como reforçadores positivos.

## Opções consideradas

### Opção 1 — Aplicar Material Design / Apple HIG sem adaptação
- **Prós**: padrões maduros, testados, baixo esforço.
- **Contras**: 48dp/44pt são mínimos **para adultos**; crianças têm dedos menores (8–10 mm), mas **motor fino menos preciso** — alvos do mínimo padrão são frequentemente errados; tipografia padrão é otimizada para leitores fluentes.
- **Rastreabilidade**: NN/g indica que adaptação por faixa etária é necessária.

### Opção 2 — Reproduzir UI de apps comerciais infantis (Khan Kids, ABCmouse)
- **Prós**: visual atraente, comprovado em mercado.
- **Contras**: muitos apps comerciais saturam de elementos animados/sonoros para "prender" engajamento, contrariando [[amplitude-visuoatencional]]; design comercial é otimizado para retenção, não para aprendizado.
- **Rastreabilidade**: critério estético, não pedagógico.

### Opção 3 — Design system específico baseado em síntese das fontes (recomendada)
Definir tokens com base em NN/g + amplitude visuoatencional + dimensões físicas do tablet, otimizando para a faixa-alvo.

- **Prós**: alinhamento pedagógico explícito; rastreabilidade clara; reduz risco de UX comercial agressiva.
- **Contras**: requer trabalho de design system, mais lento que reuso direto.
- **Rastreabilidade**: completa.

## Decisão

Adotamos a **Opção 3** — design system específico, expresso em tokens do Tailwind / CSS custom properties.

### Parâmetros operacionais

| Parâmetro | Valor | Justificativa |
|---|---|---|
| Hit target mínimo (toque) | **56dp/56pt** (≥10,5mm físico) | Acima do mínimo Material 48dp; folga para motor fino imaturo da faixa 4–6 |
| Espaçamento mínimo entre alvos | **16dp** | Reduz toques acidentais (NN/g: crianças "mine-sweep") |
| Tipografia primária (corpo) | **28sp** (≈22pt físico) | Escala dobrada do padrão adulto; alinhada com NN/g "14pt web" (que corresponde a 24–28pt em tablet) |
| Tipografia palavras pedagógicas | **64sp+** | Palavras-alvo precisam ser visualmente dominantes (única ou principal coisa na tela) |
| Contraste mínimo | **WCAG AAA (7:1)** para texto pedagógico | Garante legibilidade em iluminação variável de sala/casa |
| Elementos interativos por tela | **≤ 5** | Amplitude visuoatencional na faixa 4–6 é restrita; reduz cognitive load |
| Animação de feedback | **≤ 600ms** | Suficiente para perceptível, curto para não atrasar |
| Som de feedback | **≤ 800ms** | Confirmação rápida; falas do Dino são à parte (NarrationContext) |
| Gestos suportados | **tap, traçado (no canvas)** | Sem swipe horizontal, sem drag-and-drop, sem multi-touch obrigatório |
| Prevenção de scroll | **touch-action: manipulation** + `useTouchSafe` hook durante traçado | Evita scroll/pan/zoom acidental |

### Cores e tipografia (alto nível)

- **Paleta**: cores saturadas mas não estridentes; fundo neutro claro para reduzir fatiga visual; **alto contraste** entre palavra pedagógica e fundo.
- **Tipografia**: fonte **sem serifa**, com letras "a" e "g" em forma de manuscrito didático (formas que crianças aprendem a traçar). Candidatas: KG Primary Penmanship, Andika, OpenDyslexic Alta.
- **Estados interativos**: cada toque deve produzir feedback visual (escala 0.95 → 1.05) + sonoro curto. Estado disabled deve ser visualmente óbvio (opacidade ≤ 0.4).

### Navegação

- **Botão "voltar" sempre visível e ≥56dp**, no mesmo canto inferior esquerdo de toda tela.
- **Sem menu hamburguer ou navegação aninhada profunda**.
- **Indicadores de progresso visuais e narrados** (Dino: "Você já fez 3 de 5 palavras!").

## Rastreabilidade pedagógica

- [[amplitude-visuoatencional]] → fundamenta densidade ≤5 elementos por tela e tipografia ampla.
- [[web-sherwin-nielsen-2019-ux-criancas|NN/g 2019]] → fundamenta 14pt mínimo (escalado para tablet), gestos simples, feedback animado/sonoro, segmentação etária estrita, navegação redundante.
- [[motivacao-leitora]] → fundamenta animação e som de feedback como reforço positivo.
- [[abordagem-didatica-dual-progressiva]] → tokens são compartilhados entre modos, mas elementos pedagógicos diferem (modo som não usa traçado; modo traçar usa).

## Consequências

**Positivas:**
- Define um design system rastreável que pode ser auditado por orientador/banca.
- Reduz erros de toque acidental (alvos grandes + espaçamento + prevenção de scroll).
- Estabelece base para futuro componente de design (publicável como contribuição secundária do mestrado).

**Negativas/Custos:**
- Esforço inicial maior que usar Material/HIG direto. Mitigação: começar pelos tokens essenciais (hit target, tipografia, contraste, gestos) e refinar ao longo das subfases do refactor.
- Fonte didática (KG Primary, Andika) precisa de licença verificada para uso em produto de pesquisa. Lacuna a fechar.

**Implicações para outras ADRs:**
- Estabelece base de tokens reaproveitada pelas ADRs de fluxo (modo traçar, modo som).
- Implica subfase 2.1 do refactor (`Fundação touch / tablet`) — index.html, Tailwind config, CSS variables.

## Revisão futura

Reabrir se:
- Surgirem dados empíricos da Parte II indicando que crianças têm dificuldade com hit targets ou tipografia atual.
- Houver mudança no parque de tablets-alvo (resolução, tamanho físico diferente).
- Acessibilidade requerer ajuste (modo daltonismo, alto contraste, redução de movimento — todos previstos como opções).
