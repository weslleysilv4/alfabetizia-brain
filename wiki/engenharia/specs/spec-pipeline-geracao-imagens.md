---
tipo: spec
titulo: Pipeline de pré-geração de imagens dos objetos-referentes
id: SPEC-18
dominio: ambos
status: pendente
estimativa: L
prioridade: media
criado: 2026-06-13
atualizado: 2026-06-13
adr_pai: ["[[geracao-imagem-objeto-referente]]", "[[progressao-curricular-fonemas-palavras]]"]
conceitos: ["[[associacao-fonema-grafema-objeto]]", "[[ia-generativa]]"]
depends_on: []
tags: [spec, refactor, imagens, ia-generativa, pipeline, curadoria, mvp]
aliases: [SPEC-18]
---

# SPEC-18 — Pipeline de pré-geração de imagens

## Contexto

A [[geracao-imagem-objeto-referente]] determinou imagens **pré-geradas com curadoria humana** (não runtime). Esta spec entrega o **pipeline reproduzível** que gera, revisa e exporta as imagens do corpus.

## Objetivo

Script + processo de curadoria para gerar 3-5 candidatas por palavra via IA, registrar a escolha do revisor, e exportar a vencedora como `.webp` otimizado para `public/assets/words/`.

## Escopo

### Dentro
- Script Node `scripts/generate-word-images.ts`:
  - Lê lista de palavras de `src/data/wordImagePromptList.ts` (a criar).
  - Para cada palavra, monta o **prompt-base** padronizado:
    > "Friendly cartoon illustration of [OBJETO em inglês ou descrição clara], for preschool children. Simple flat design. White background. No text. Clear contour. Bright friendly colors. Suitable for ages 4-6."
  - Chama API de geração (provedor escolhido em sub-ADR futura — por ora, deixar interface plugável com mock).
  - Salva 3-5 candidatas em `assets-staging/<slug>/candidate-N.png`.
- Script `scripts/curate-images.ts` (interativo CLI ou simples viewer HTML):
  - Itera por palavras pendentes; mostra candidatas; aceita índice da escolhida.
  - Salva escolha em `assets-staging/<slug>/decision.json` (`{ chosen: "candidate-2.png", chosenAt: "...", reviewer: "weslley" }`).
- Script `scripts/export-images.ts`:
  - Para cada decisão, converte `candidate-N.png` → `.webp` (qualidade 85, redimensiona para 1024×1024 max) e copia para `public/assets/words/<slug>.webp`.
- Documentar todo o processo em `wiki/engenharia/assets-imagens.md` (página de engenharia a criar).

### Fora
- Escolher o provedor — sub-ADR futura.
- Geração efetiva das ~30 imagens — esta spec entrega só o pipeline; rodar o pipeline e curar é trabalho separado (estimativa ~15h fora desta spec).
- Substituir `mockWords.ts` no app — [[spec-corpus-palavras-real]].

## Critérios de aceitação

- [ ] Três scripts em `scripts/` funcionando com mock de provedor (zero chamadas pagas em testes).
- [ ] Smoke test com 2 palavras: rodar `generate` → `curate` → `export` produz 2 arquivos `.webp` válidos em `public/assets/words/`.
- [ ] Documentação em `wiki/engenharia/assets-imagens.md` cobre prompt-base, critérios de seleção, como adicionar nova palavra.
- [ ] Pipeline é reproduzível: rodar novamente com mesma entrada produz mesma saída (assumindo seed da IA).
- [ ] README dos scripts em `scripts/README.md`.

## Arquivos

### Novos
- `fontes/codigo/alfabetizIA-code/scripts/generate-word-images.ts`
- `fontes/codigo/alfabetizIA-code/scripts/curate-images.ts`
- `fontes/codigo/alfabetizIA-code/scripts/export-images.ts`
- `fontes/codigo/alfabetizIA-code/scripts/README.md`
- `fontes/codigo/alfabetizIA-code/src/data/wordImagePromptList.ts`
- `fontes/codigo/alfabetizIA-code/.gitignore` — adicionar `assets-staging/`
- `wiki/engenharia/assets-imagens.md` (página de engenharia)

## Dependências (specs precedentes)
Nenhuma — task independente.

## Plano de verificação

1. `npm run generate:images -- --mock` → produz candidatas em `assets-staging/`.
2. `npm run curate:images` → CLI interativo permite escolher.
3. `npm run export:images` → arquivos `.webp` em `public/assets/words/`.
4. Verificar via `open public/assets/words/maca.webp` que arquivo abre como imagem válida.
5. Documentação em `wiki/engenharia/assets-imagens.md` cobre o processo.

## Rastreabilidade pedagógica

[[geracao-imagem-objeto-referente]] estabelece que **clareza referencial inequívoca** é condição da [[associacao-fonema-grafema-objeto]]. O pipeline com curadoria é a operacionalização dessa exigência — IA gera, humano garante qualidade.

## Riscos

- Custo de geração: ~30 palavras × 5 candidatas = 150 imagens. Em DALL-E 3 (~$0.04 cada) custa ~$6. Aceitável para MVP. Documentar em comentário.
- Diferença de estilo entre rodadas pode introduzir inconsistência. Mitigação: prompt-base **fixo** e seed quando provedor permitir.
- Rejeição por moderação do provedor para certas palavras (rara em vocabulário infantil neutro, mas registrar).
