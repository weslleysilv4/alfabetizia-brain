---
tipo: meta
titulo: Integração com ElevenLabs (TTS)
dominio: engenharia
status: stub
criado: 2026-06-12
atualizado: 2026-06-12
fontes: ["[[pdf-alfabetiza-ia-parte-1]]"]
tags: [tts, elevenlabs, sintese-de-voz, audio]
aliases: [elevenlabs, tts]
---

# Integração com ElevenLabs

> Stub. Decisões de uso ficam em `wiki/decisoes/` com rastreabilidade até [[problematica]].

Fornecedor declarado em [[pdf-alfabetiza-ia-parte-1]] (p. 1): [[elevenlabs]]. Conceito subjacente: [[sintese-de-voz-neural]].

## Propósito

[[Sintese-de-voz-neural]] para o mascote ([[engenharia/mascote]]) narrar fonemas, palavras e instruções, com qualidade fonética adequada para apoiar [[consciencia-fonologica]] e [[associacao-fonema-grafema-objeto]] em crianças de 4–6 anos.

## Decisões pendentes

- Voz escolhida (identidade sonora do mascote).
- Geração on-demand vs. pré-renderizada (custo, latência, offline).
- Como garantir pronúncia precisa de fonemas em **português brasileiro**.
- Tratamento de palavras-alvo (sílabas, ênfase, prosódia).
- Caching de áudios.
- Plano da API (free, starter, etc.) e custo previsto por sessão.

## Prompts e parâmetros

_A versionar em `wiki/engenharia/prompts/` quando forem definidos._

## Dependências

- [[engenharia/arquitetura]]
- [[engenharia/mascote]]
- [[problematica]] — critérios pedagógicos de qualidade fonética.
- [[elevenlabs]] — entidade fornecedora.
- [[sintese-de-voz-neural]] — conceito subjacente.
