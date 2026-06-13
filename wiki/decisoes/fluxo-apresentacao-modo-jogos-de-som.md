---
tipo: decisao
titulo: Fluxo do modo "Jogos de Som" — três minijogos para consciência fonológica sem grafema
dominio: ambos
status: rascunho
criado: 2026-06-13
atualizado: 2026-06-13
fontes: ["[[pdf-leitura-escrita-interdisciplinar]]", "[[web-bncc-2018-educacao-infantil]]", "[[web-bretz-2025-tracado-pre-escolar]]"]
derivado_de: ["[[problematica]]", "[[abordagem-didatica-dual-progressiva]]", "[[consciencia-fonologica]]", "[[habilidades-metalinguisticas]]", "[[motivacao-leitora]]", "[[maria-regina-maluf]]"]
tags: [adr, fluxo, modo-som, consciencia-fonologica, brincadeira, pre-escola]
aliases: [adr-fluxo-som, jogos-de-som]
---

# ADR — Fluxo do modo "Jogos de Som": três minijogos para consciência fonológica

## Contexto

A [[abordagem-didatica-dual-progressiva]] define o modo "Jogos de Som" para crianças de 4–5 anos, **sem grafema sistemático**, alinhado a [[maria-regina-maluf]] (Cap 5 do [[pdf-leitura-escrita-interdisciplinar]]), [[web-bretz-2025-tracado-pre-escolar|Bretz (2025)]] e [[web-bncc-2018-educacao-infantil|BNCC]] (campo "Escuta, Fala, Pensamento e Imaginação", EI03EF02). Falta definir **quais atividades concretas** compõem esse modo.

[[consciencia-fonologica]] tem 4 níveis (do livro 2022): léxica, silábica, intrassilábica, fonêmica. Para a faixa 4–5 anos, os níveis adequados são **léxico, silábico e intrassilábico** (rima, aliteração), com **fonêmica emergente** apenas no final da faixa.

## Opções consideradas

### Opção 1 — Replicar minijogos comerciais (Khan Kids, Lalilo)
- **Prós**: rápido; comprovado em mercado.
- **Contras**: muitos misturam grafema desde o início (violando Maluf); design comercial maximiza retenção, não aprendizagem.
- **Rastreabilidade**: critério estético/mercadológico, não pedagógico.

### Opção 2 — Adaptar [[instrumento-ideia|IDEIA]] (Naschold) como jogo
- **Prós**: instrumento brasileiro validado; cobre níveis pertinentes.
- **Contras**: IDEIA é instrumento **diagnóstico**, não didático; usar como jogo confunde papéis e contamina pré/pós-teste.
- **Rastreabilidade**: parcial — contamina metodologia.

### Opção 3 — Três minijogos clássicos baseados nos níveis de consciência fonológica (recomendada)

Três minijogos compõem o modo, com curva de dificuldade interna:

#### 3.1 — RhymeGame (Rimas) — nível intrassilábico

Dino apresenta uma palavra-âncora (ex: "bola"). Mostra 3–4 imagens com palavras dentre as quais uma rima com a âncora (ex: "cola", "mesa", "lápis"). Criança toca a que rima. Sem grafema visível.

Cobre EI03EF02 da BNCC ("rimas, aliterações, ritmos").

#### 3.2 — InitialPhonemeGame (Som inicial) — nível fonêmico emergente

Dino fala uma palavra-âncora destacando o som inicial (ex: "Aaaapple… Apple começa com /a/"). Mostra 3 imagens; criança toca aquela cujo nome começa com o mesmo som (ex: "água" entre "água", "casa", "mesa").

Prepara para [[principio-alfabetico]] **sem introduzir o grafema** — a criança identifica o som, não a letra.

#### 3.3 — SegmentationGame (Quantos sons?) — nível silábico

Dino fala uma palavra (ex: "bola"). Criança toca um botão **para cada sílaba** ("BO… LA…" = 2 toques). Visualização: pequenos círculos aparecem a cada toque correto. Sem grafema.

Trabalha [[memoria-de-trabalho]] (segurar a palavra na mente enquanto segmenta) e prepara para decomposição posterior em fonemas.

### Estrutura comum dos minijogos

- **Dino narra** cada turno (mesma fila NarrationContext).
- **Imagens** ilustram as palavras (não palavras escritas — modo som é pré-grafêmico).
- **Tap como gesto único** (sem traçado, sem drag) — alinhado a [[web-sherwin-nielsen-2019-ux-criancas|NN/g]] para faixa 3–5.
- **Reforço positivo** sempre (ver [[feedback-de-voz-incentivo]]).
- **Sessões curtas**: 3–5 turnos por minijogo, 10–15 min por sessão (atenção sustentada limitada).
- **Progressão entre minijogos**: começar por RhymeGame (mais lúdico, menos abstrato), avançar para SegmentationGame, e finalmente InitialPhonemeGame (mais abstrato).

- **Prós**: cobertura completa dos níveis de consciência fonológica relevantes para 4–5 anos; sem violar BNCC/Maluf; engajamento alto (formato de jogo); modular.
- **Contras**: 3 telas de minijogo a desenvolver; áudio bem desenhado para fonemas isolados é não-trivial.
- **Rastreabilidade**: completa.

## Decisão

Adotamos a **Opção 3 — Três minijogos baseados nos níveis de consciência fonológica**: RhymeGame, InitialPhonemeGame, SegmentationGame.

### Sequência sugerida por sessão

1. Dino dá boas-vindas; pergunta como a criança está.
2. RhymeGame (3 turnos).
3. SegmentationGame (3 turnos).
4. InitialPhonemeGame (3 turnos).
5. Dino comemora; mostra progresso visual.

Variação aleatória nas palavras-âncora dentro de um corpus pré-curado (ver [[progressao-curricular-fonemas-palavras]]).

### Transição para o modo "Traçar Letras"

Após sucesso consistente em InitialPhonemeGame (indicador empírico de consciência fonêmica emergente) **e** idade ≥ 5 anos, o app **sugere** ao responsável/professor a transição para o modo traçar. Decisão de transição não é automática.

## Rastreabilidade pedagógica

- [[consciencia-fonologica]] → três jogos cobrem rima (intrassilábico), segmentação (silábico) e som inicial (fonêmico emergente).
- [[habilidades-metalinguisticas]] → atividade explicitamente reflexiva sobre a língua.
- [[web-bncc-2018-educacao-infantil|BNCC EI03EF02]] → "rimas, aliterações, ritmos" institucionalizados como atividade da Educação Infantil.
- [[maria-regina-maluf]] (Cap 5) → posição explícita pró-jogos metalinguísticos antes do grafema; esta ADR opera exatamente nesse terreno.
- [[motivacao-leitora]] → narrativa lúdica do Dino preserva engajamento sem instrução formal.
- [[memoria-de-trabalho]] → SegmentationGame trabalha o ciclo fonológico (segurar palavra → produzir sílabas).

## Consequências

**Positivas:**
- Atende faixa 4–5 que estaria mal-servida pelo modo traçar (Maluf/Bretz/BNCC).
- Produz indicadores empíricos de prontidão para transição ao modo traçar.
- Engaja sem requerer letras (alfabetização visual ainda não consolidada).

**Negativas/Custos:**
- 3 minijogos = 3 componentes a desenvolver. Mitigação: estrutura compartilhada (Dino + NarrationContext + grid de opções).
- Corpus de palavras com rimas e fonemas iniciais distintos precisa ser curado e gravado/sintetizado.
- Validação empírica do método requer protocolo separado do modo traçar.

**Implicações para outras ADRs:**
- Demanda [[progressao-curricular-fonemas-palavras]] com corpus específico para cada minijogo.
- Vincula-se a [[feedback-de-voz-incentivo]] (Dino com falas dedicadas a cada minijogo).
- Implica subfase 2.5 do refactor.

## Revisão futura

Reabrir se:
- Observação empírica mostrar que algum dos três minijogos é desproporcionalmente fácil ou difícil.
- For necessário adicionar minijogos para nível **léxico** (palavra como unidade — ex: contar palavras em uma frase) caso a faixa 4 anos apareça subatendida.
- Indicador de prontidão para transição precisar ser revisado após dados da Parte II.
