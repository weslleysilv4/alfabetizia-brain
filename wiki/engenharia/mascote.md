---
tipo: meta
titulo: Mascote — Dinossauro Animado
dominio: engenharia
status: stub
criado: 2026-06-12
atualizado: 2026-06-12
fontes: ["[[pdf-alfabetiza-ia-parte-1]]"]
tags: [mascote, personagem, ux-infantil, dinossauro]
aliases: [dinossauro]
---

# Mascote — Dinossauro Animado

> Stub. Decisões de design ficam em `wiki/decisoes/` com rastreabilidade até [[problematica]].

Personagem narrador previsto em [[pdf-alfabetiza-ia-parte-1]] (p. 1): "um dinossauro mascote" que conduz a narrativa lúdica do MVP.

## Função pedagógica

Operacionaliza o componente **"narrativa lúdica conduzida por um personagem"** da hipótese de trabalho ([[problematica]]). Concretamente:

- Narra os fonemas com voz consistente via [[engenharia/integracao-elevenlabs]] ([[sintese-de-voz-neural]]).
- Reforça emocionalmente a [[associacao-fonema-grafema-objeto]].
- Sustenta o engajamento da criança ao longo das sessões, sobretudo na faixa 4–6 anos.

## Identidade visual

_Pendente. Decisões abertas: nome, paleta, estilo (cartoon vs. ilustrativo), expressões._

## Comportamento

_Pendente. Estados a definir: idle, fala, comemoração de acerto, encorajamento de erro._

## Voz

_Pendente. Conectar com [[engenharia/integracao-elevenlabs]] quando a escolha de voz for decidida._

## Decisões abertas

- Por que um dinossauro? (registrar fundamentação a partir de [[problematica]] e literatura sobre personagens animados em aprendizagem).
- Como o mascote interage com a tela (sobreposto? em um canto? em tela cheia entre fases?).
- Animações: 2D (CSS/Lottie/Rive) vs. sprites vs. vídeo gerado?
- Variação de expressões em resposta a acertos/erros: quantos estados? como evitar reforço negativo em caso de erro?
