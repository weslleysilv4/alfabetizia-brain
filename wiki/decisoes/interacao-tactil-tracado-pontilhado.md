---
tipo: decisao
titulo: Interação tátil — traçado de letras com guia pontilhado e validação por proximidade ao gabarito
dominio: engenharia
status: rascunho
criado: 2026-06-13
atualizado: 2026-06-13
fontes: ["[[web-kiefer-2015-handwriting-vs-typing-preescolar]]", "[[web-vandermeer-2024-eeg-handwriting-tablet]]", "[[web-chmiliar-2017-ipad-tracing-pre-escolar]]", "[[web-bondi-2022-grafomotricidade]]", "[[web-bretz-2025-tracado-pre-escolar]]"]
derivado_de: ["[[problematica]]", "[[abordagem-didatica-dual-progressiva]]", "[[dispositivo-alvo-tablet-touch]]", "[[grafomotricidade]]", "[[aprendizagem-multissensorial]]", "[[principio-alfabetico]]"]
tags: [adr, tracado, svg, pointer-events, grafomotricidade, modo-tracar]
aliases: [adr-tracado, letter-tracer]
---

# ADR — Interação tátil: traçado de letras com guia pontilhado e validação por proximidade

## Contexto

A [[abordagem-didatica-dual-progressiva]] estabelece que o modo "Traçar Letras" (5–6 anos) terá como interação central o **traçado da letra pela criança sobre um guia pontilhado**. Esta ADR define **como** isso será implementado tecnicamente, com rastreabilidade até [[grafomotricidade]] e [[aprendizagem-multissensorial]].

Requisitos do produto:

1. Renderizar grafemas como **guias visuais pontilhados** (tracejados).
2. Capturar a trajetória da criança via dedo ou caneta sobre o tablet.
3. Fornecer **feedback visual em tempo real** durante o traço (não apenas no final).
4. **Validar** se o traço atinge o gabarito com tolerância apropriada à faixa etária.
5. **Não punir**: encorajamento via [[motivacao-leitora]] e [[autoestima-alfabetizacao]] — repetir, não bloquear.
6. Suportar diferentes pointer types (caneta com mais precisão, dedo com mais tolerância).

## Opções consideradas

### Opção 1 — Canvas HTML + libs de drawing (react-konva, fabric.js)
- **Prós**: APIs maduras de drawing; suporte a stroke smoothing.
- **Contras**: complexidade desnecessária; grafemas como bitmaps ou paths externos; performance variável em tablets de baixo custo; difícil validar proximidade ao gabarito (depende de implementação do path original).
- **Rastreabilidade**: nenhuma fonte exige a complexidade dessas libs.

### Opção 2 — SVG nativo + PointerEvent API + validação por distância (recomendada)
- **Renderização**: grafema é um `<svg><path d="…" stroke-dasharray="…" /></svg>`.
- **Captura**: `onPointerDown / Move / Up` no SVG; cada amostra registra `{x, y, t, pressure?, pointerType}`.
- **Validação**: amostrar o path do gabarito em N pontos; para cada amostra do usuário, calcular distância ao ponto mais próximo do gabarito; média ponderada determina acurácia.
- **Feedback**: cor do stroke do usuário muda em tempo real (verde se dentro de tolerância, amarelo, vermelho) — implementado via classes CSS no path renderizado.
- **Prós**: zero dependências; debugável; vetor permite escala sem perda; tolerância configurável por idade; integração natural com Tailwind/React.
- **Contras**: precisa curar paths SVG das letras (corpus inicial restrito).
- **Rastreabilidade**: SVG+PointerEvent são tecnologias padrão; complexidade casa com requisitos pedagógicos.

### Opção 3 — Validação por ML/imagem
- **Prós**: poderia tolerar variações naturais melhor que distância geométrica.
- **Contras**: complexidade enorme; sem dataset disponível para 4–6 anos; precisão duvidosa; lentidão em tablet de baixo custo; opaco (não explica falha à criança).
- **Rastreabilidade**: overengineering — nenhuma fonte demanda isso para um MVP.

## Decisão

Adotamos a **Opção 2 — SVG nativo + PointerEvent + validação por proximidade**.

### Arquitetura (alto nível)

Componente central: `src/components/student/LetterTracer.tsx`. Recebe:

- `grapheme: string` (a letra/grafema a traçar)
- `pathData: string` (`d` do SVG, do corpus curado)
- `samplePoints: {x, y}[]` (pontos pré-amostrados do path para validação)
- `toleranceMm: number` (distância máxima permitida; ~5mm para caneta, ~8mm para dedo)
- `onComplete(result: TraceResult)` → `{ accuracy: 0..1, timeMs, attempts, pointerType }`

Comportamento:

1. Renderiza o grafema como SVG path com `stroke-dasharray` (pontilhado, **cinza claro**).
2. Sobreposto, um path da trajetória da criança, **inicialmente vazio**, que cresce conforme `pointerMove`.
3. A cada amostra do `pointerMove`: distância ao ponto mais próximo do gabarito é computada → cor do segmento do stroke (verde/amarelo/vermelho).
4. Ao `pointerUp`: cálculo final da acurácia. Se ≥ limiar (configurável, padrão 0.7), emite `onComplete` com sucesso. Se < limiar, oferece "Tente de novo" sem punição.
5. `pointerType` é capturado para diagnóstico (caneta vs dedo) e ajuste de tolerância.

### Validação por proximidade — operacionalmente

- Pré-amostrar o path do gabarito em ~100 pontos por letra (via `getPointAtLength` do SVG ou pré-computado no build).
- Para cada amostra de toque do usuário, achar o ponto mais próximo do gabarito → distância euclidiana → normalizar pela diagonal do canvas → classificar.
- Acurácia final = 1 − (média das distâncias normalizadas / tolerância).

### Corpus de grafemas

- **MVP**: vogais (A, E, I, O, U) + 8 consoantes mais frequentes em PT-BR (M, P, B, T, D, L, S, N) + dígrafos básicos para palavras-alvo do corpus.
- **Fonte de paths**: SVG paths curados manualmente a partir de fonte didática (ex: KG Primary Penmanship) ou desenhados em SVG editor; **letras maiúsculas** no MVP (mais simples motoramente, mais transparentes para a faixa).
- **Decisão correlata futura**: quando introduzir minúsculas, cursiva, dígrafos compostos.

### Prevenção de toques acidentais

- `touch-action: none` no SVG do tracer (override do `manipulation` global).
- Hook `useTouchSafe` (proposto no roadmap) **previne scroll/pan/zoom** durante traçado.
- Validação de `pointerId` para garantir que um único pointer está ativo (rejeitar multi-touch durante traço).

## Rastreabilidade pedagógica

- [[grafomotricidade]] → traçar com dedo/caneta sobre superfície ativa visão + motor + propriocepção (cf. [[web-vandermeer-2024-eeg-handwriting-tablet|Van der Meer 2024]]); preserva o componente grafomotor que [[web-kiefer-2015-handwriting-vs-typing-preescolar|Kiefer (2015)]] mostrou crítico em pré-escolares.
- [[principio-alfabetico]] → o traçado é o canal cinestésico que ajuda a fixar a forma do grafema associada ao fonema.
- [[aprendizagem-multissensorial]] → traçado adiciona o canal cinestésico aos canais auditivo (TTS) e visual (imagem + grafema) já presentes.
- [[autoestima-alfabetizacao]] → "não punir" + "tente de novo" + feedback colorido suave preserva a relação afetiva da criança com a tarefa, evitando o ciclo de evitamento descrito no Cap 11 do [[pdf-leitura-escrita-interdisciplinar]].

Comparativo: tocar em letra pronta (sem traçar) **não** preserva o componente grafomotor — base ausente em [[web-kiefer-2015-handwriting-vs-typing-preescolar|Kiefer]]. O traçado é, portanto, a interação que **realiza** os ganhos esperados, não substituível por tap.

## Consequências

**Positivas:**
- Componente isolado, testável, com API clara. Pode evoluir sem afetar resto do app.
- Performance previsível (SVG nativo, sem libs pesadas).
- Tolerância configurável permite progressão (mais permissiva no início, mais estrita ao longo do treino).
- Feedback em tempo real engaja a criança (vê o traço melhorando).

**Negativas/Custos:**
- Curadoria de paths SVG das letras é trabalho artesanal. Mitigação: começar com as ~13 letras do MVP e expandir.
- Validação por proximidade pode penalizar traços corretos mas em ordem/direção inesperada (ex: traçar M de baixo para cima). Mitigação: aceitar acurácia espacial sem exigir direção no MVP; refinar na Parte II se necessário.
- Sem validação por ordem de stroke (a literatura clínica em handwriting valoriza isso); decisão futura.

**Implicações para outras ADRs:**
- Destrava [[fluxo-apresentacao-palavra-modo-tracar]] — sequência fonema→sílaba→palavra usa este componente.
- Demanda [[geracao-imagem-objeto-referente]] para imagens do contexto da palavra a ser traçada.
- Vincula-se a [[feedback-de-voz-incentivo]] — Dino verbaliza o resultado.

## Revisão futura

Reabrir se:
- Pesquisa empírica revelar que crianças traçam corretamente mas falham na validação por proximidade (calibrar tolerâncias).
- Surgir necessidade de validação por **ordem/direção** de stroke (literatura clínica em handwriting).
- For necessário avaliar a precisão grafomotora como **outcome de pesquisa** (não apenas como filtro de avanço) — pode requerer log mais detalhado.
- Lacuna sobre dedo vs caneta for fechada com fonte específica e justificar reabertura das tolerâncias.
