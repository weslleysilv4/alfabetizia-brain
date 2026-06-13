---
tipo: entidade
titulo: ElevenLabs
dominio: engenharia
status: stub
criado: 2026-06-12
atualizado: 2026-06-12
fontes: ["[[pdf-alfabetiza-ia-parte-1]]"]
tags: [ferramenta, tts, sintese-de-voz, fornecedor]
aliases: [11labs, eleven labs]
---

# ElevenLabs

Fornecedor de [[sintese-de-voz-neural]] (TTS) escolhido no PDF Parte I como tecnologia de áudio do MVP: "síntese de voz neural (ElevenLabs)" ([[pdf-alfabetiza-ia-parte-1]], p. 1).

## Papel no projeto

Responsável pela voz do mascote ([[engenharia/mascote]]). Detalhes operacionais (voz escolhida, plano da API, caching, geração on-demand vs. pré-renderizada, garantias de pronúncia em PT-BR) ficam em [[engenharia/integracao-elevenlabs]] e em decisões futuras (`wiki/decisoes/`).

## Lacunas

- A escolha da voz específica (identidade sonora do mascote) ainda não foi decidida.
- Custo previsto por sessão e estratégia de cache não estão estimados.
