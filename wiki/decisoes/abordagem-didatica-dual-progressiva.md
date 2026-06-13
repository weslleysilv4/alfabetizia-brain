---
tipo: decisao
titulo: Abordagem didática dual progressiva (jogos de som + traçar letras)
dominio: ambos
status: rascunho
criado: 2026-06-13
atualizado: 2026-06-13
fontes: ["[[pdf-alfabetiza-ia-parte-1]]", "[[pdf-leitura-escrita-interdisciplinar]]", "[[web-bretz-2025-tracado-pre-escolar]]", "[[web-kiefer-2015-handwriting-vs-typing-preescolar]]", "[[web-vandermeer-2024-eeg-handwriting-tablet]]", "[[web-bncc-2018-educacao-infantil]]"]
derivado_de: ["[[problematica]]", "[[consciencia-fonologica]]", "[[principio-alfabetico]]", "[[associacao-fonema-grafema-objeto]]", "[[aprendizagem-multissensorial]]", "[[grafomotricidade]]", "[[maria-regina-maluf]]"]
tags: [adr, pedagogia, didatica, faixa-etaria, modo-dual, decisao-pivotal]
aliases: [adr-didatica-dual, modo-dual]
---

# ADR — Abordagem didática dual progressiva (jogos de som + traçar letras)

> **Pedra angular** das decisões pedagógicas do projeto. Define que o MVP terá **dois modos** complementares, ativados por idade/perfil de prontidão da criança. Resolve a tensão entre a hipótese da [[problematica]] (Parte I) e a posição de [[maria-regina-maluf]] sobre alfabetização precoce, com triangulação cross-cultural.

## Contexto

A [[problematica]] do projeto, derivada da [[pdf-alfabetiza-ia-parte-1|Parte I]], propõe um MVP que apoie crianças de **4 a 6 anos** na [[associacao-fonema-grafema-objeto]] usando integração multissensorial (som + imagem + narrativa lúdica). A hipótese central é que essa integração aumenta engajamento e favorece retenção das associações fonema–grafema.

Durante a ingestão do [[pdf-leitura-escrita-interdisciplinar]], emergiu uma **tensão pedagógica** explícita registrada em [[problematica]]:

- [[maria-regina-maluf]] (Cap 5 do livro 2022) sustenta que crianças em idade pré-escolar (até ~5 anos) **não devem ser submetidas a alfabetização sistemática formal**. O foco deve ser **jogos metalinguísticos** (rimas, segmentação silábica, identificação de som inicial) que desenvolvem [[consciencia-fonologica]] sem introduzir o grafema sistemático.
- A Parte I, ao propor "associação fonema–grafema–objeto" desde os 4 anos, opera mais perto do polo de alfabetização sistemática do que do polo de jogos metalinguísticos.

A pesquisa web da Fase 0 do plano de evolução pedagógica trouxe três triangulações que convergem com Maluf, vindas de tradições independentes:

- **EUA, terapia ocupacional ([[web-bretz-2025-tracado-pre-escolar|Bretz 2025]])**: "By kindergarten, children begin formal handwriting instruction" — kindergarten ≈ 5 anos. Antes disso: motor fino lúdico, manipulação, exploração simbólica. E alerta: "When young children are asked to write, trace, or copy letters before prerequisite skills are developed, bad habits can form."
- **Brasil, normativo ([[web-bncc-2018-educacao-infantil|BNCC 2018]])**: Educação Infantil (até 5a11m) **não prevê alfabetização formal**. O campo "Escuta, Fala, Pensamento e Imaginação" institucionaliza rimas, aliterações e escrita espontânea, não traçado sistemático.
- **Europa, ciência cognitiva ([[web-kiefer-2015-handwriting-vs-typing-preescolar|Kiefer 2015]])**: o estudo é feito em pré-escolares **com idade média de 5 anos e 6 meses** — não em crianças de 4 anos. Os ganhos observados (d=0,76) foram em crianças no limiar superior da pré-escola.

Há um **subgrupo restrito de fontes** que apoiariam introdução mais precoce: [[web-chmiliar-2017-ipad-tracing-pre-escolar|Chmiliar 2017]] reporta ganhos em traçado em crianças de 3–5 anos, mas com amostra de crianças com deficiências, sem grupo controle, e em contexto fortemente apoiado por adultos.

A tensão é **real**: a faixa 4–6 anos atravessa precisamente a transição entre pré-grafomotricidade (4–5) e grafomotricidade formal (5–6+). Tratá-la como bloco único força um compromisso pedagógico — ou viola Maluf/Bretz/BNCC ao começar traçado aos 4, ou viola a hipótese de "associação fonema–grafema desde 4 anos" da Parte I ao postergar tudo para 5–6.

## Opções consideradas

### Opção 1 — Seguir Parte I literalmente: traçar palavras dos 4 aos 6
- **Prós**: máxima fidelidade à proposta original da Parte I; um único fluxo facilita engenharia.
- **Contras**: contraria três tradições convergentes (Maluf, Bretz, BNCC); risco de fixar hábitos motores inadequados (Bretz); a literatura empírica (Kiefer) cobre principalmente 5+; engajamento de criança de 4 anos com traçado pode ser baixo ou frustrante; defesa do mestrado ficaria com flanco aberto.
- **Rastreabilidade**: viola §14 — não há fonte que sustente traçado sistemático aos 4 anos para crianças neurotípicas.

### Opção 2 — Pivotar para só jogos sonoros: abandonar traçado no MVP
- **Prós**: máximo alinhamento com Maluf/Bretz/BNCC; risco zero de fixar hábitos motores ruins; engajamento garantido na faixa toda.
- **Contras**: desperdiça a hipótese central da Parte I sobre associação fonema–**grafema**; abandona a evidência empírica (Kiefer 2015, Van der Meer 2024) de que handwriting traz benefícios mensuráveis; reduz o escopo da pesquisa de mestrado.
- **Rastreabilidade**: contradiz a Parte I sem necessidade — a tensão pode ser resolvida sem abandonar grafema.

### Opção 3 — Modo dual progressivo (recomendada)
Dois modos no MVP, ativados por perfil de idade/prontidão:
- **Modo "Jogos de Som"** (4–5 anos): rimas, aliterações, segmentação silábica, identificação de som inicial, associação som ↔ imagem. **Sem grafema sistemático.** Alinha-se a [[consciencia-fonologica]], EI03EF02 da BNCC, Maluf, Bretz.
- **Modo "Traçar Letras"** (5–6 anos ou perfil de prontidão): a proposta da Parte I — imagem → som → fonemas isolados → traçar grafema → traçar sílaba → traçar palavra. Operacionaliza [[associacao-fonema-grafema-objeto]] com canal cinestésico via [[grafomotricidade]].
- **Progressão** entre modos: a criança avança de "som" para "traçar" quando atinge prontidão grafomotora (consciência fonológica madura + motor fino consolidado). Indicador inicial: idade ≥ 5 anos; refinável conforme observação na pesquisa empírica (Parte II).

- **Prós**: respeita as três tradições convergentes (Maluf/Bretz/BNCC); preserva a hipótese da Parte I como **ativa** a partir dos 5 anos; aproveita evidência empírica de Kiefer/Van der Meer/Chmiliar para o modo traçar; expande escopo do mestrado (compara modos? observa transição?); engaja toda a faixa-alvo sem forçar criança de 4 anos a traçar.
- **Contras**: duplica o esforço de UX e conteúdo no MVP; requer perfil/onboarding para escolher modo; introduz nova dimensão de avaliação (qual modo, quanto tempo, transição).
- **Rastreabilidade**: completa — cada modo ancora em conceitos e fontes claras.

## Decisão

**Adotamos a Opção 3 — Modo dual progressivo.**

O MVP terá dois trilhos pedagógicos paralelos:

- **Modo "Jogos de Som"** para crianças de 4–5 anos ou em fase pré-grafomotora. Foco em [[consciencia-fonologica]] via brincadeira, sem grafema sistemático.
- **Modo "Traçar Letras"** para crianças de 5–6 anos ou com prontidão grafomotora demonstrada. Foco em [[associacao-fonema-grafema-objeto]] com canal cinestésico de traçado.

A **transição entre modos** é progressiva e baseada em prontidão observável (não automática por idade). A interface deve **sugerir** o modo, com possibilidade de override por professor/responsável.

## Rastreabilidade pedagógica

Esta decisão atende à hipótese da [[problematica]] da seguinte forma:

- A hipótese afirma que **estímulos auditivos de alta qualidade + reforço visual + narrativa lúdica** aumentam engajamento e favorecem retenção das associações fonema–grafema. A decisão **mantém todos os elementos**:
  - **Som**: TTS via [[elevenlabs]] em ambos os modos
  - **Imagem**: presente em ambos os modos
  - **Narrativa lúdica**: o mascote Dino (ver futura ADR `personagem-mascote`) atua em ambos
  - **Fonema↔grafema**: preservado no modo traçar (5–6 anos); preparado no modo som (4–5 anos) via consciência fonológica e identificação som-imagem
- **Não substitui** a hipótese — **operacionaliza** a faixa etária. A retenção das associações fonema–grafema é o desfecho primário **no modo traçar**; no modo som, o desfecho é desenvolvimento de pré-requisitos de [[consciencia-fonologica]] como mediador.

Cada conceito invocado tem cadeia explícita:

- [[consciencia-fonologica]] (preditor central, [[pdf-leitura-escrita-interdisciplinar]]) → fundamenta o modo som
- [[principio-alfabetico]] (preditor central) → fundamenta o modo traçar (grafema sistemático)
- [[associacao-fonema-grafema-objeto]] (tríade do MVP) → mantém-se como desfecho primário do modo traçar
- [[aprendizagem-multissensorial]] → mantém-se em ambos os modos, com cinestesia ativada no modo traçar
- [[grafomotricidade]] → critério de prontidão para entrar no modo traçar
- [[maria-regina-maluf]] (Cap 5) → critério de proteção: não forçar traçado antes da prontidão

## Consequências

**Positivas:**
- Resolve a tensão pedagógica registrada em [[problematica]] **sem abandonar** a hipótese da Parte I.
- Amplia o escopo da pesquisa de mestrado: comparação entre modos, observação de transição, indicadores de prontidão grafomotora.
- Aumenta cobertura de público sem violar normativos brasileiros (BNCC).
- Engaja faixa 4–5 com material apropriado, reduzindo risco de abandono precoce na coorte de pesquisa.

**Negativas/Custos:**
- Duplica trabalho de design e conteúdo no MVP: dois conjuntos de telas, dois tipos de minijogos, dois fluxos de avaliação.
- Requer perfil/onboarding por criança (idade, prontidão). Implica decisão técnica subsequente sobre como inferir prontidão (auto-declaração, observação inicial, ambos).
- Introduz necessidade de protocolo pré/pós-teste **por modo**, complexificando a metodologia (ver [[pesquisa/metodologia]]).

**Implicações para outras decisões (encadeamento):**
- Esta decisão **destrava** as ADRs subsequentes: `dispositivo-alvo-tablet-touch`, `interacao-tactil-tracado-pontilhado` (só faz sentido no modo traçar), `fluxo-apresentacao-modo-jogos-de-som`, `fluxo-apresentacao-palavra-modo-tracar`.
- Implica nova ADR futura: `criterio-prontidao-modo-tracar` (como decidir quando uma criança está pronta para o modo traçar).

## Revisão futura

Esta decisão **deve ser revisada** se:

- A **Parte II** (avaliação empírica) mostrar que crianças de 4 anos engajam-se bem com traçado adaptado (formas simples, motor fino preservado) sem produzir hábitos motores inadequados — nesse caso, reabrir para considerar antecipação de elementos do modo traçar.
- Surgirem fontes peer-reviewed específicas comparando **dedo vs caneta digital** em tablet para crianças neurotípicas de 4–6 anos. Lacuna atual no wiki.
- Mudanças no PNA, BNCC ou diretrizes do CNE alterarem a posição normativa brasileira sobre alfabetização na Educação Infantil.
- A pesquisa em consciência fonológica avançar a ponto de redefinir os indicadores de prontidão (ex: nova versão do [[instrumento-ideia]] com cutoffs para a faixa 4–5).
