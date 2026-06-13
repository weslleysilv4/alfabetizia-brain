---
tipo: decisao
titulo: Fluxo de apresentação de palavra no modo "Traçar Letras"
dominio: ambos
status: rascunho
criado: 2026-06-13
atualizado: 2026-06-13
fontes: ["[[pdf-alfabetiza-ia-parte-1]]", "[[pdf-leitura-escrita-interdisciplinar]]", "[[web-kiefer-2015-handwriting-vs-typing-preescolar]]", "[[web-vandermeer-2024-eeg-handwriting-tablet]]"]
derivado_de: ["[[problematica]]", "[[abordagem-didatica-dual-progressiva]]", "[[interacao-tactil-tracado-pontilhado]]", "[[associacao-fonema-grafema-objeto]]", "[[aprendizagem-multissensorial]]", "[[principio-alfabetico]]", "[[memoria-de-trabalho]]"]
tags: [adr, fluxo, modo-tracar, sequencia-didatica, multissensorial]
aliases: [adr-fluxo-tracar, fluxo-tracar]
---

# ADR — Fluxo de apresentação de palavra no modo "Traçar Letras"

## Contexto

A [[abordagem-didatica-dual-progressiva]] define o modo "Traçar Letras" para crianças de 5–6 anos (ou com prontidão grafomotora demonstrada). A [[interacao-tactil-tracado-pontilhado]] define o componente técnico. Falta a **sequência pedagógica**: em que ordem mostrar imagem, palavra, fonemas, sílabas, traçado, e como dosar feedback.

Requisitos derivados das fontes:

- A [[associacao-fonema-grafema-objeto]] exige integração simultânea dos três elementos da tríade.
- [[aprendizagem-multissensorial]] (Pinto, Cap 9 do [[pdf-leitura-escrita-interdisciplinar]]) exige visão + audição + cinestesia em paralelo, com atenção sustentada por curtos períodos.
- [[memoria-de-trabalho]] na faixa 5–6 é limitada — sequências longas sobrecarregam e prejudicam aprendizado. Dividir é necessário.
- [[principio-alfabetico]] precisa ser construído por exposição repetida à correspondência grafema↔fonema dentro de palavras significativas.
- Reforço positivo do mascote ([[motivacao-leitora]], [[autoestima-alfabetizacao]]) deve permear todas as etapas, especialmente após erros.

## Opções consideradas

### Opção 1 — Apresentar tudo de uma vez (palavra inteira, imagem, sons em sequência)
- **Prós**: rápido por palavra.
- **Contras**: sobrecarrega [[memoria-de-trabalho]] da faixa 5–6; criança perde-se no que fazer; sem progressão evidente para reforço motivacional.
- **Rastreabilidade**: viola limites de memória de trabalho descritos no Cap 9 (Pinto) e Cap 12 do livro 2022.

### Opção 2 — Microetapas pequenas: fonema → grafema → traçar, sem nunca ver palavra inteira
- **Prós**: minimiza sobrecarga.
- **Contras**: perde-se a integração — criança não vê o todo, contraria [[aprendizagem-multissensorial]] e a tríade fonema-grafema-objeto que **inclui o objeto/palavra inteira**.
- **Rastreabilidade**: contraria Parte I e Pinto.

### Opção 3 — Sequência didática em 9 etapas (recomendada)

Cada palavra-alvo é trabalhada na seguinte ordem, com Dino orquestrando:

1. **Apresentação do objeto** — imagem grande, palavra ainda oculta. Dino fala: "Olha! O que é isso?" Pausa breve, depois Dino diz a palavra inteira. Conecta som ↔ imagem (princípio da tríade).
2. **Apresentação da palavra escrita** — surge a palavra em tipografia grande sobre a imagem ou ao lado. Dino fala a palavra novamente, agora com a escrita visível. Som ↔ grafema ↔ objeto integrados.
3. **Decomposição fonética** — Dino fala cada fonema isolado, **com destaque visual** sobre o grafema correspondente (ex: "M…M…M" enquanto o M brilha; depois "A…A…A" e o A brilha). Cria a unidade fonema↔grafema antes do traçado.
4. **Traçar o primeiro grafema** — surge o LetterTracer com o primeiro grafema pontilhado. Dino: "Agora você. Faça o M com o dedinho." Criança traça. Feedback em tempo real (cor do stroke).
5. **Sucesso ou tentativa** — se acurácia ≥ limiar, Dino comemora (estado `happy`). Se < limiar, Dino encoraja: "Quase! Vamos tentar de novo?" Sem punição. Após 3 tentativas, avança com elogio (proteger [[autoestima-alfabetizacao]]).
6. **Repetir para cada grafema** restante da palavra.
7. **Junção em sílaba** — após traçar todos os grafemas isolados, mostra as letras juntas formando a primeira sílaba (ex: "MA" pontilhado). Dino fala a sílaba. Criança traça em sequência. Reforça [[principio-alfabetico]] como combinação produtiva.
8. **Junção em palavra inteira** — palavra completa pontilhada. Criança traça. Dino fala a palavra ao concluir.
9. **Conclusão** — Dino comemora explicitamente. Imagem do objeto reaparece com a palavra escrita. Som de comemoração. Atualiza progresso visual (estrelas/medalhas dentro do tema). Avança para próxima palavra ou propõe pausa.

- **Prós**: dosa carga cognitiva; mantém integração da tríade; cria sensação de progressão (a palavra "se constrói" letra a letra → sílaba → palavra); cada etapa tem feedback claro.
- **Contras**: cada palavra leva mais tempo (estimado 2–4 min por palavra dependendo do número de grafemas); requer encadeamento robusto da fila de TTS (NarrationContext).
- **Rastreabilidade**: completa.

## Decisão

Adotamos a **Opção 3 — Sequência didática em 9 etapas**, orquestrada pelo Dino via NarrationContext.

### Estados visíveis por etapa

| Etapa | Visível na tela | Áudio do Dino |
|---|---|---|
| 1 | Imagem grande | "Olha! O que é isso? É a maçã!" |
| 2 | Imagem + palavra | "Maçã. Veja como se escreve." |
| 3 | Palavra + destaque sequencial | "M… A… Ç… A…" (cada fonema com brilho na letra) |
| 4–6 | LetterTracer por grafema | "Agora você. Faça o M." / encorajamento / comemoração |
| 7 | LetterTracer com sílaba | "MA! Vamos traçar MA juntos." |
| 8 | LetterTracer com palavra | "Agora a palavra toda: maçã!" |
| 9 | Imagem + palavra + animação | "Você conseguiu! Parabéns!" |

### Limites operacionais

- **3 tentativas máximas** por grafema antes de avançar com elogio.
- **Pausa configurável** entre palavras (botão "descansar").
- **Limite de 5 palavras por sessão** sugerido para 5–6 anos; ajustável (perfil/configuração).
- **Skip de etapa pelo professor/responsável**: modo "tutor" permite avançar manualmente (defesa, demonstração).
- **Persistência** do estado no `progressStore` — se a criança sair, retoma da palavra correta.

### Fila de áudio (NarrationContext)

A sequência de falas do Dino é enfileirada. Próximo passo visual só ocorre após `onEnd` do áudio anterior (já implementado no NarrationContext atual do MVP). Isso previne race conditions entre o que a criança vê e o que ouve.

## Rastreabilidade pedagógica

- [[associacao-fonema-grafema-objeto]] → etapas 1–3 estabelecem a tríade antes do traçado; o traçado depois **fixa** a associação via canal cinestésico (Kiefer 2015).
- [[principio-alfabetico]] → etapa 3 explicita correspondência grafema↔fonema; etapa 7 explicita combinação produtiva (M+A=MA).
- [[aprendizagem-multissensorial]] → visão (imagem + grafema) + audição (TTS) + cinestesia (traçado) ativos em paralelo (Pinto, Cap 9).
- [[memoria-de-trabalho]] → cada etapa é curta; carga é dosada; nenhuma exige reter mais que 2–3 itens.
- [[autoestima-alfabetizacao]] → 3-strikes-then-celebrate impede travamento e protege a relação afetiva.
- [[motivacao-leitora]] → comemorações + progressão visível + escolha de palavras dentro do tema.

## Consequências

**Positivas:**
- Sequência explícita facilita engenharia (cada etapa é um estado claro).
- Cada palavra produz métricas ricas (acurácia por grafema, tempo, tentativas) — ideal para a Parte II.
- Modular: futuras variantes (com/sem imagem inicial, com/sem decomposição) podem ser testadas.

**Negativas/Custos:**
- Tempo por palavra é maior — 5 palavras pode levar ~15 min. Pode requerer ajuste após observação empírica.
- TTS dinâmico de fonemas isolados precisa ser testado para qualidade (ElevenLabs pode produzir artefatos em sons muito curtos — ver [[feedback-de-voz-incentivo]]).
- Criança pode querer "pular para o traçado" — modo "tutor" + skip por toque longo pode atender, mas erode a sequência.

**Implicações para outras ADRs:**
- Demanda [[feedback-de-voz-incentivo]] com falas específicas por etapa.
- Demanda [[progressao-curricular-fonemas-palavras]] (qual palavra, qual ordem, complexidade).
- Demanda [[geracao-imagem-objeto-referente]] (imagens da etapa 1).

## Revisão futura

Reabrir se:
- Observação empírica mostrar que a criança se desengaja em alguma etapa específica (ex: decomposição fonética é cansativa). Possível: tornar etapa 3 opcional após N palavras dominadas.
- ElevenLabs não produzir fonemas isolados com qualidade adequada — talvez decompor em sílabas (não fonemas), ou usar bibliotecas pré-gravadas para fonemas.
- For necessário comparar a sequência completa vs simplificada como variável de pesquisa.
