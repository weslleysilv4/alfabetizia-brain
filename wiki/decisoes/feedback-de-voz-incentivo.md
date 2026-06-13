---
tipo: decisao
titulo: Feedback de voz do Dino — parâmetros ElevenLabs e padrões de fala por situação
dominio: ambos
status: rascunho
criado: 2026-06-13
atualizado: 2026-06-13
fontes: ["[[pdf-alfabetiza-ia-parte-1]]", "[[pdf-leitura-escrita-interdisciplinar]]"]
derivado_de: ["[[problematica]]", "[[abordagem-didatica-dual-progressiva]]", "[[autoestima-alfabetizacao]]", "[[motivacao-leitora]]", "[[autoeficacia]]", "[[sintese-de-voz-neural]]", "[[elevenlabs]]"]
tags: [adr, voz, tts, elevenlabs, mascote, dino, feedback, afetivo]
aliases: [adr-voz, feedback-voz, dino-voz]
---

# ADR — Feedback de voz do Dino: parâmetros ElevenLabs e padrões de fala por situação

## Contexto

A [[problematica]] define a "narrativa lúdica conduzida por um personagem" como elemento central da hipótese de engajamento. O personagem é o **Dino** (definido em outra ADR futura sobre mascote). Esta ADR cobre o **canal de voz** do Dino: provedor, voz específica, parâmetros do modelo, e os **padrões de fala** por contexto (acerto, erro parcial, congelamento, transição, etc.).

A Parte I já fixou [[elevenlabs]] como provedor de TTS. A voz específica e os parâmetros do modelo permanecem em aberto. O cluster afetivo do [[pdf-leitura-escrita-interdisciplinar|livro 2022]] ([[autoestima-alfabetizacao]] Cap 11, [[motivacao-leitora]] Cap 12, [[autoeficacia]]) sustenta que **o tom e a oportunidade do feedback** são tão críticos quanto a qualidade técnica da voz.

## Opções consideradas (provedor e voz)

### Opção 1 — Web Speech API nativa (sem ElevenLabs)
- **Prós**: zero custo, zero latência, sem dependência externa.
- **Contras**: qualidade fonética insuficiente para o foco em [[principio-alfabetico]] e [[grafema]]; vozes PT-BR sem entonação infantil; sem controle de prosódia.
- **Rastreabilidade**: contraria a Parte I.

### Opção 2 — ElevenLabs com voz adulta neutra
- **Prós**: qualidade alta; padrão atual do MVP.
- **Contras**: voz adulta neutra é fria; não constrói relação afetiva — contraria [[motivacao-leitora]] e [[autoestima-alfabetizacao]].
- **Rastreabilidade**: parcial.

### Opção 3 — ElevenLabs com voz "Dino" customizada (recomendada)
- Voz infantil/jovem em PT-BR, com timbre amistoso e expressivo. Características-alvo: clareza fonética (essencial para [[principio-alfabetico]]), entonação variada (engajamento), pronúncia precisa de palavras isoladas e fonemas.
- Modelo: `eleven_multilingual_v2` ou superior (suporte robusto a PT-BR).
- Parâmetros: estabilidade média (0.4–0.5) para permitir variação prosódica sem perder consistência; clarity boost ativado para precisão fonética.

- **Prós**: alinha-se à hipótese da Parte I; sustenta relação afetiva com a criança; permite expressar emoção (alegria ao acerto, gentileza ao erro).
- **Contras**: custo por caractere; necessita cache agressivo; latência variável; voice ID precisa ser **estável** (não pode mudar entre versões do app — afeta consistência percebida pela criança).
- **Rastreabilidade**: completa.

## Decisão

### Provedor e voz

- **Provedor**: ElevenLabs (confirma Parte I).
- **Voz**: a ser selecionada de catálogo PT-BR com critérios:
  1. Timbre amistoso, percebido como amigável (avaliação informal com 2–3 adultos antes da pesquisa).
  2. Articulação fonética precisa (testar especificamente: vogais nasais "ã/õ", consoante "lh", "nh", "rr").
  3. Capacidade de variação prosódica (alegria, ternura, suspense narrativo).
- **Modelo**: `eleven_multilingual_v2`.
- **Parâmetros**:
  - `stability`: 0.45 (permite variação emocional)
  - `similarity_boost`: 0.75
  - `style`: 0.3 (leve expressividade extra)
  - `use_speaker_boost`: true
- **Voice ID**: a fixar após seleção; documentar em `engenharia/integracao-elevenlabs`. A mesma voz é usada em toda a aplicação para preservar identidade do Dino.

### Cache e fallback

- **Cache localStorage** já implementado no MVP — manter, expandir para incluir hashing por (text, voiceId, params).
- **Fallback Web Speech API** mantido **apenas em caso de erro 5xx do ElevenLabs ou ausência de rede**. Quando ativo, registrar evento (telemetria) — sessões com fallback excessivo podem comprometer dados de pesquisa.

### Padrões de fala por situação

Cada situação tem **3–5 falas alternativas** sorteadas aleatoriamente para evitar previsibilidade.

| Situação | Tom | Exemplo de fala |
|---|---|---|
| Boas-vindas | acolhedor | "Oi! Que bom te ver de novo. Vamos brincar?" |
| Apresentar objeto | curioso | "Olha! O que é isso?" |
| Apresentar palavra | descritivo | "Maçã. Veja como se escreve." |
| Decompor fonema | explicativo, alongando o som | "Mmmmmm. A maçã começa com M." |
| Convidar ao traço | encorajador | "Agora você. Faça o M com o dedinho." |
| Acerto no traço | celebrante | "Boa! Você fez o M certinho!" |
| Erro parcial (tentativa válida mas baixa acurácia) | gentil | "Quase! Vamos tentar de novo, com calma." |
| Erro persistente (3ª tentativa) | protetor | "Tudo bem! Você fez sua parte. Vamos para a próxima." |
| Conclusão da palavra | comemorativa | "Você conseguiu! Conseguiu escrever maçã inteirinha!" |
| Erro em minijogo de som | gentil | "Hmm, escuta de novo…" |
| Acerto em minijogo de som | celebrante | "Isso! Você ouviu direitinho." |
| Convite à pausa | atencioso | "Você quer descansar um pouquinho?" |
| Transição entre temas | engajador | "Pronto para uma nova aventura?" |

### Princípios

1. **Nunca julgar a criança**, apenas a tentativa. Evitar "Você errou" — usar "Quase" / "Vamos tentar de novo".
2. **Nunca usar tom infantilizado em excesso** ("bebezinho"). Crianças de 4–6 reagem mal a infantilização exagerada (NN/g, observações de campo da literatura).
3. **Recompensa proporcional ao esforço**, não ao resultado: criança que tenta 3 vezes deve receber tanto reforço quanto criança que acerta na primeira.
4. **Variação lexical**: 3–5 alternativas por situação evita repetição que vira ruído.
5. **Pronúncia precisa** de palavras-alvo. Validar com pré-teste informal: dar palavra para o Dino e ouvir 3x; refazer se algum fonema estiver ambíguo.

## Rastreabilidade pedagógica

- [[motivacao-leitora]] (Cap 12) → tom acolhedor, variação, escolha de tom alinhado à situação sustentam o continuum motivacional intrínseco.
- [[autoestima-alfabetizacao]] (Cap 11) → "3-strikes-then-celebrate" + nunca julgar protegem a relação afetiva com a tarefa.
- [[autoeficacia]] (Bandura) → reforço proporcional ao esforço sustenta a crença "eu consigo".
- [[principio-alfabetico]] → pronúncia precisa de fonemas isolados é o substrato da associação fonema-grafema.
- [[sintese-de-voz-neural]] → o canal técnico que materializa todos os pontos acima.

## Consequências

**Positivas:**
- Padrões de fala documentados garantem consistência entre sessões e entre desenvolvedores.
- Cache reduz custo e latência.
- Voice ID fixo preserva identidade percebida do Dino.

**Negativas/Custos:**
- Custo ElevenLabs por caractere; cache atenua mas não elimina.
- Mudança futura de voz exigirá invalidar cache global.
- Pronúncia de fonemas isolados (M, A, Ç) pode produzir artefatos no TTS — testar antes de generalizar a etapa 3 do [[fluxo-apresentacao-palavra-modo-tracar]]; se necessário, gravar profissionalmente os 30–40 fonemas-alvo do MVP como assets.

**Implicações para outras ADRs:**
- Define qual TTS é invocado pelos fluxos das ADRs `fluxo-apresentacao-*`.
- Vincula-se a futura ADR `personagem-mascote-dinossauro` (a personalidade do Dino é coerente entre voz e visual).

## Revisão futura

Reabrir se:
- Pronúncia de fonemas isolados pelo ElevenLabs for inadequada — considerar gravação profissional dos ~40 fonemas-alvo.
- Custo ElevenLabs se tornar inviável — avaliar alternativas (Google Cloud TTS, Azure Neural, gravação dedicada).
- Pesquisa empírica revelar que algumas falas geram mais engajamento que outras — reorganizar pesos de sorteio.
- For necessário introduzir voz alternativa (ex: mãe gravada, professora) como recurso opcional.
