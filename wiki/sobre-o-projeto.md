---
tipo: meta
titulo: Sobre o Projeto
dominio: ambos
status: rascunho
criado: 2026-06-12
atualizado: 2026-06-12
fontes: []
tags: [overview, main-page]
aliases: [main, home, inicio]
---

# Sobre o Projeto

**Alfabetiza-IA** é o projeto de mestrado de Weslley Silva no Programa de Pós-Graduação em Informática (PPGI) da Universidade Tecnológica Federal do Paraná (UTFPR). Investiga como ferramentas de IA generativa — síntese de voz neural (ElevenLabs), geração de imagens e um mascote animado (dinossauro) — podem apoiar o processo de alfabetização de crianças de **4 a 6 anos**, com foco na associação **fonema–grafema–objeto**. A entrega é um MVP web em React, avaliado em estudo exploratório de caso único (pré-teste/pós-teste, n=1).

## Sobre este wiki

Este vault é o **second brain** do projeto. Diferente de uma pasta de notas, ele é o **contexto canônico que dirige todas as decisões técnicas**: cada escolha de stack, prompt, voz, design ou metodologia é registrada em `wiki/decisoes/` com rastreabilidade explícita até a problemática original (`[[problematica]]`).

O wiki é mantido por um agente LLM (Claude) seguindo as regras de `[[CLAUDE]]` (na raiz do vault). O fluxo é: o usuário traz fontes → o LLM ingere e estrutura conhecimento → o usuário pergunta ou pede decisões → o LLM responde com rastreabilidade. Ver `[[LLM Wiki]]` para o padrão de referência.

## Pontos de entrada

- `[[problematica]]` — **a bússola**. Problema, hipótese, restrições, critérios de sucesso. Toda decisão cita esta página.
- `[[index]]` — catálogo navegável de tudo no wiki.
- `[[log]]` — histórico cronológico de ingestões, queries, decisões e lints.

## Domínios

O wiki cobre dois domínios integrados:

### Pesquisa acadêmica

Literatura sobre ciência da leitura, consciência fonológica e princípio alfabético; metodologia (`[[pesquisa/metodologia]]`); revisão de literatura (`[[pesquisa/revisao-literatura]]`); cronograma (`[[pesquisa/cronograma]]`); redação da dissertação.

### Engenharia do MVP

Arquitetura do app React (`[[engenharia/arquitetura]]`); design do mascote dinossauro (`[[engenharia/mascote]]`); integração com ElevenLabs (`[[engenharia/integracao-elevenlabs]]`); prompts versionados; decisões técnicas em `wiki/decisoes/`.

## Estado atual

- Vault recém-criado em 2026-06-12.
- Schema (`[[CLAUDE]]`) instanciado.
- Estrutura de pastas montada (`fontes/` e `wiki/`).
- PDF Parte I em `fontes/pdf/`, ainda não ingerido.
- `[[problematica]]` é stub — será preenchida na primeira ingestão.
- Nenhuma decisão registrada ainda (rastreabilidade exige `[[problematica]]` preenchida primeiro).
