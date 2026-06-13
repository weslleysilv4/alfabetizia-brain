---
tipo: meta
titulo: Arquitetura
dominio: engenharia
status: stub
criado: 2026-06-12
atualizado: 2026-06-12
fontes: ["[[pdf-alfabetiza-ia-parte-1]]"]
tags: [arquitetura, stack, mvp]
aliases: [stack]
---

# Arquitetura

> Stub. Toda decisão de arquitetura é registrada em `wiki/decisoes/` com rastreabilidade até [[problematica]] (ver `[[CLAUDE]]` §11 e §14). Esta página é o índice/overview, não o local de decisão.

## Stack

Conhecido a priori ([[pdf-alfabetiza-ia-parte-1]], p. 1):

- Aplicação **web em React**.
- [[sintese-de-voz-neural]] via [[elevenlabs]] ([[engenharia/integracao-elevenlabs]]).
- Geração de imagens por [[ia-generativa]] (fornecedor a decidir).

Demais escolhas (hospedagem, persistência, backend) — a definir após primeira decisão registrada.

## Componentes

_Pendente._ Esperados:

- Camada de UI lúdica (componentes React).
- [[engenharia/mascote]] — personagem animado (dinossauro).
- Módulo de áudio (TTS via [[engenharia/integracao-elevenlabs]]).
- Módulo de imagem (geração e/ou catálogo) — operacionaliza o "objeto" da [[associacao-fonema-grafema-objeto]].
- Camada de progressão pedagógica (sequência de fonemas/grafemas).

## Fluxo de dados

_Pendente._

## Decisões abertas

_Lista de questões em aberto que viram operações Decide quando o contexto estiver maduro:_

- Hospedagem do app (local, web, PWA)?
- Geração de imagens: on-demand ou catálogo pré-gerado?
- Backend ou puramente client-side?
- Como persistir progresso da criança?
- Voz do mascote: única ou variável? (cruzar com [[engenharia/integracao-elevenlabs]])
- Sequência de fonemas: ordem (frequência? facilidade articulatória? BNCC?) e número de pares no MVP.
