---
tipo: decisao
titulo: Progressão curricular — ordem de introdução de fonemas, grafemas e palavras
dominio: ambos
status: rascunho
criado: 2026-06-13
atualizado: 2026-06-13
fontes: ["[[pdf-leitura-escrita-interdisciplinar]]", "[[web-bncc-2018-educacao-infantil]]"]
derivado_de: ["[[problematica]]", "[[abordagem-didatica-dual-progressiva]]", "[[principio-alfabetico]]", "[[grafema]]", "[[consciencia-fonologica]]", "[[pna-2019]]"]
tags: [adr, curriculo, fonema, grafema, sequencia, corpus, palavras-alvo]
aliases: [adr-curriculo, progressao-curricular]
---

# ADR — Progressão curricular: ordem de fonemas, grafemas e palavras-alvo

## Contexto

A [[abordagem-didatica-dual-progressiva]] define dois modos com conteúdo distinto:
- Modo "Jogos de Som" trabalha **fonemas e sílabas** sem grafema.
- Modo "Traçar Letras" trabalha **grafemas, sílabas escritas e palavras**.

Ambos precisam de um **corpus curado** e de uma **ordem de introdução**. A literatura ingerida fornece princípios (transparência ortográfica em PT-BR via Scliar-Cabral e Maluf no [[pdf-leitura-escrita-interdisciplinar]]) mas não uma sequência operacional. Material de método fônico em PT-BR (Alfa e Beto, PNA-2019) sugere começar por vogais e avançar para consoantes mais simples — referência cinzenta a confirmar quando o PDF do PNA estiver acessível (lacuna registrada no log).

## Princípios derivados das fontes

1. **Começar pelo som transparente, evoluir para o opaco** (Scliar-Cabral, Cap 1): consoantes com correspondência fonema↔grafema 1:1 antes de consoantes contextuais.
2. **Começar pelo articulatoriamente simples**: oclusivas (M, P, B, T, D) e nasais antes de fricativas e africadas.
3. **Começar pelas vogais**: em PT-BR são núcleo de toda sílaba; reduzem carga de combinação.
4. **Palavras-alvo devem ser concretas e familiares**: imagens precisam ser inequívocas; vocabulário do cotidiano da criança brasileira de 4–6 anos.
5. **Padrão silábico mais simples primeiro**: CV (consoante+vogal) antes de CCV, VC, CVC.

## Opções consideradas (ordem)

### Opção 1 — Ordem alfabética estrita (A, B, C, D, …)
- **Prós**: previsível.
- **Contras**: viola transparência (C tem múltiplos sons) e simplicidade articulatória (C é mais complexo que M); criança alfabética tradicional não aprende assim.
- **Rastreabilidade**: contraria Scliar-Cabral.

### Opção 2 — Ordem por frequência no corpus do PT-BR
- **Prós**: alta utilidade prática.
- **Contras**: frequência ≠ facilidade pedagógica; "S" é frequente mas tem comportamento contextual complexo (/s/ vs /z/).
- **Rastreabilidade**: parcial.

### Opção 3 — Sequência fônica-articulatória progressiva (recomendada)

Ordenamento em 4 blocos:

#### Bloco 1 — Vogais (modo som + modo traçar)
A, E, I, O, U

#### Bloco 2 — Consoantes oclusivas/nasais 1:1 (modo traçar primeiro grafema)
M, P, B, T, D, N — todas com correspondência fonema↔grafema 1:1 em onset (início de sílaba) e padrão CV claro.

#### Bloco 3 — Consoantes líquidas e fricativas simples (introduzir após Bloco 2)
L, F, V — ainda 1:1 em onset.

#### Bloco 4 — Consoantes com comportamento contextual (introduzir mais tarde)
S, R, C, G, J, X, Z — comportamento depende de posição/vogal seguinte. Para o MVP, **adiar** estas consoantes ou usar apenas em palavras pré-escolhidas onde o som é claro.

Dígrafos (LH, NH, CH, RR, SS) e padrões silábicos complexos (CCV, CVC com R/S final) **ficam fora do MVP** — escopo Parte II ou expansões futuras.

- **Prós**: rastreabilidade clara (Scliar-Cabral + princípios fônicos); manejável (≤14 grafemas no MVP); palavras-alvo abundantes; risco reduzido de criança encontrar exceção precocemente.
- **Contras**: corpus de palavras inicial é menor; algumas letras "esperadas" (R, S) ficam para depois.
- **Rastreabilidade**: completa para os blocos 1–3; bloco 4 é decisão de adiamento explicita.

## Decisão

Adotamos a **Opção 3 — Sequência fônica-articulatória progressiva**.

### Corpus de palavras-alvo do MVP

Cada bloco habilita um conjunto de palavras. Exemplos (precisam ser validados com imagens curadas):

**Bloco 1 — Vogais ativadas**:
- Modo som: identificar som inicial em "abelha", "elefante", "igreja", "ovo", "uva".
- Modo traçar: traçar a vogal isolada antes de palavra.

**Bloco 2 — Consoantes oclusivas/nasais**:
- Palavras CV+V simples: **mão, pé, boi, dado, mamãe, papai, tio, dedo, dado, pato, nó, bode**.
- Palavras CV+CV: **bola, dado, dedo, pato, mato, bota, mapa**.

**Bloco 3 — Líquidas e fricativas simples**:
- **lua, lobo, fada, fogo, vaca, vela**.

**Bloco 4 (adiado/cuidadoso)**:
- Apenas palavras com /s/, /r/, /c/ em posições inequívocas: **sapo, rato, casa** (palavras claras, mas introduzir após Bloco 3 dominado).

### Sequência sugerida no app

1. Sessão inicial: vogais (modo som primeiro, modo traçar depois se criança ≥5).
2. Sessões 2–6: bloco 2 com palavras CV simples crescentes.
3. Sessões 7+: bloco 3.
4. Bloco 4 apenas após domínio dos blocos 1–3.

### Critério de "domínio" de um bloco

- Modo som: ≥80% de acerto em 3 sessões consecutivas no minijogo relevante para os fonemas do bloco.
- Modo traçar: ≥70% de acurácia média em traçado de cada letra do bloco, em 3 palavras distintas.

(Limiares preliminares, refinar com dados da Parte II.)

## Rastreabilidade pedagógica

- [[principio-alfabetico]] → blocos 1–3 trabalham correspondência grafema-fonema 1:1, base do princípio.
- [[grafema]] (Scliar-Cabral, Cap 1) → transparência PT-BR justifica priorizar grafemas 1:1.
- [[consciencia-fonologica]] → blocos no modo som operam em níveis silábico e fonêmico emergente.
- [[abordagem-didatica-dual-progressiva]] → corpus é compartilhado entre os dois modos; a complexidade cresce em ambos juntos.
- [[memoria-de-trabalho]] → blocos pequenos (5–6 letras cada) cabem dentro do limite atencional da faixa.
- [[pna-2019]] → método fônico explícito é o framework normativo brasileiro (ainda a confirmar com PDF oficial).

## Consequências

**Positivas:**
- Corpus pequeno (≤30 palavras no MVP) cabe em curadoria manual de imagens (ver [[geracao-imagem-objeto-referente]]).
- Progressão clara permite mensuração empírica de domínio por bloco.
- Reduz risco de criança encontrar exceção ortográfica antes de dominar a regra.

**Negativas/Custos:**
- Letras "esperadas pela criança" (R, S, vogal final acentuada) podem ficar de fora — pode frustrar criança avançada; mitigação: bloco 4 introduzido conforme prontidão.
- Mudança de bloco precisa de critério operacional; demanda telemetria robusta ([[problematica]] pré/pós-teste).

**Implicações para outras ADRs:**
- Define o corpus que [[geracao-imagem-objeto-referente]] precisa cobrir.
- Define os assets de áudio (palavras + fonemas) para [[feedback-de-voz-incentivo]].
- Define os SVG paths que [[interacao-tactil-tracado-pontilhado]] precisa curar.

## Revisão futura

Reabrir se:
- Ingestão de PNA-2019 oficial confirmar ou alterar a sequência sugerida.
- Pesquisa empírica indicar que a ordem proposta é inadequada para a faixa específica (criança travando em alguma transição).
- For necessário adicionar dígrafos ou padrões silábicos complexos no MVP (decisão de escopo).
- Surgirem dados sobre sequência didática validada para PT-BR especificamente.
