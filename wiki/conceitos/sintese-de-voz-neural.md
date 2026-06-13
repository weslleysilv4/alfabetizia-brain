---
tipo: conceito
titulo: Síntese de Voz Neural
dominio: engenharia
status: rascunho
criado: 2026-06-12
atualizado: 2026-06-13
fontes: ["[[pdf-alfabetiza-ia-parte-1]]", "[[pdf-leitura-escrita-interdisciplinar]]"]
tags: [tts, sintese-de-voz, neural, audio]
aliases: [tts neural, text-to-speech neural, sintese vocal neural]
---

# Síntese de Voz Neural

Geração de fala a partir de texto (*text-to-speech*, **TTS**) usando redes neurais profundas, capaz de produzir prosódia, entonação e timbre próximos da fala humana. [[pdf-alfabetiza-ia-parte-1]] (p. 1) destaca-a como uma das três modalidades de [[ia-generativa]] que viabilizam o projeto, permitindo "narrações naturais e expressivas".

## Papel no MVP

É o canal auditivo da [[aprendizagem-multissensorial]]: o mascote ([[engenharia/mascote]]) fala fonemas, palavras e instruções com pronúncia consistente, sustentando a [[consciencia-fonologica]] e a [[associacao-fonema-grafema-objeto]]. A implementação está prevista via [[elevenlabs]] ([[engenharia/integracao-elevenlabs]]).

## Fundamentação ampliada (Caps 1, 4, 6, 9, 16)

O [[pdf-leitura-escrita-interdisciplinar]] reforça três pontos sobre o porquê de a qualidade do TTS importar tanto:

1. **Linguagem oral é a base** da linguagem escrita ([[linguagem-oral]]; Caps 4 — Monteiro & Viana; 6 — Lehnen). A entrada sonora consistente fortalece a integração das camadas fonológica, semântica, sintática.
2. **Cap 9 (Pinto)** caracteriza a "leitura indireta" mediada por terceiros como **modelo auditivo correto**, em oposição à fala cotidiana com adulterações — o TTS opera exatamente como essa "leitura indireta", entregando a imagem acústica de referência.
3. **Cap 16 (Marques & Naschold)** demonstra empiricamente, com [[instrumento-ideia]] em n=4, que a prosódia (ritmo, entonação, harmonia) "se converteu em precioso aliado motivador e potencializador" da aprendizagem — circuitos neurais musicais já estão desenvolvidos antes da alfabetização e podem ser recrutados.

## Critérios de qualidade derivados

- **Qualidade fonética** suficiente para alfabetização em português brasileiro (pronúncia precisa de fonemas-alvo, sem alofones espúrios).
- **Naturalidade prosódica** — entonação, ritmo, variação de altura próximos da fala expressiva humana (não robótica). Reforça [[motivacao-leitora]] e [[gosto-pela-leitura]].
- **Consistência de voz** ao longo das sessões (mesma identidade sonora do mascote — sustenta [[autoestima-alfabetizacao]] via figura familiar e acolhedora).
- **Tratamento explícito do PT-BR** — regras contextuais (`<x>`, `<s/c/ç>`, alofones contextuais) corretamente sintetizadas; ver [[principio-alfabetico]] e [[grafema]].

## Lacunas

- Critérios objetivos de qualidade fonética (BLEU para TTS? MOS? avaliação por especialistas fonoaudiólogos?) ainda não definidos. Decisão pendente em [[engenharia/integracao-elevenlabs]].
- Não há benchmark empírico publicado comparando TTS comerciais (ElevenLabs, OpenAI, Google) para PT-BR infantil.

> Termo: *text-to-speech* (TTS, síntese de voz).

> Atualizado por [[pdf-leitura-escrita-interdisciplinar]] em 2026-06-13.
