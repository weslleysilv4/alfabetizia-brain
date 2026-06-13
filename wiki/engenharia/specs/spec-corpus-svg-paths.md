---
tipo: spec
titulo: Curadoria de SVG paths do corpus inicial (vogais + 9 consoantes)
id: SPEC-07
dominio: ambos
status: pendente
estimativa: L
prioridade: alta
criado: 2026-06-13
atualizado: 2026-06-13
adr_pai: ["[[interacao-tactil-tracado-pontilhado]]", "[[progressao-curricular-fonemas-palavras]]"]
conceitos: ["[[grafema]]", "[[grafomotricidade]]", "[[principio-alfabetico]]"]
depends_on: []
tags: [spec, refactor, corpus, svg, paths, didatico, mvp]
aliases: [SPEC-07]
---
	
# SPEC-07 — Curadoria de SVG paths do corpus inicial

## Contexto

[[spec-letter-tracer-base|SPEC-04]] e [[spec-letter-tracer-validacao|SPEC-05]] consomem `pathData` e `samplePoints` para cada grafema. Esta spec entrega o **corpus inicial de SVG paths curados** para as letras dos blocos 1–3 da [[progressao-curricular-fonemas-palavras]]: A, E, I, O, U + M, P, B, T, D, L, N, F, V (5 vogais + 9 consoantes = 14 letras maiúsculas).

## Objetivo

Gerar um JSON com `pathData` (atributo `d` do SVG) + `samplePoints` (~100 pontos pré-amostrados) + metadados (nome do grafema, viewBox) para cada letra do corpus inicial, com qualidade didática — formas que crianças aprendem a traçar (não estilizadas).

## Escopo

### Dentro
- Selecionar fonte didática validada (KG Primary Penmanship, Andika, Print Clearly ou alternativa open) — confirmar licença antes de gerar.
- Extrair paths via uma das duas vias:
  - **Via 1**: `opentype.js` script Node que extrai paths da fonte e exporta para SVG.
  - **Via 2**: desenhar manualmente em SVG editor (Inkscape, Figma) — mais trabalho, mais controle.
- Para cada letra, pré-computar `samplePoints` usando `SVGGeometryElement.getPointAtLength` em um script Node.js, gerando ~100 pontos uniformemente distribuídos.
- Empacotar como `src/data/graphemePaths.ts`:
  ```ts
  export const GRAPHEME_PATHS: Record<string, GraphemePathData> = {
    A: { pathData: "M…", samplePoints: [{x,y}, …], viewBox: { w: 100, h: 100 } },
    // …
  };
  ```
- Letras maiúsculas no MVP. Minúsculas e dígrafos compostos ficam para revisão futura.

### Fora
- Curadoria de palavras-alvo — [[spec-corpus-palavras-real]].
- Letras minúsculas, dígrafos (LH, NH, CH, RR, SS), padrões silábicos complexos.
- Conversão de TTF → SVG runtime (mantemos paths estáticos pré-computados).

## Critérios de aceitação

- [ ] Arquivo `src/data/graphemePaths.ts` exporta 14 entradas (A,E,I,O,U,M,P,B,T,D,L,N,F,V).
- [ ] Cada entrada tem `pathData` (string SVG válida) e `samplePoints` (array de ~100 pontos `{x: 0..100, y: 0..100}`).
- [ ] Renderizar cada path em browser produz a letra **inequivocamente reconhecível** (smoke test visual).
- [ ] Licença da fonte verificada e documentada em `src/data/graphemePaths.ts` (comentário).
- [ ] Script de extração/amostragem em `scripts/generate-grapheme-paths.ts` (reproduzível).
- [ ] Letras dimensionalmente compatíveis: todas no viewBox `100×100`, com margens ≥10 unidades.

## Arquivos

### Novos
- `fontes/codigo/alfabetizIA-code/src/data/graphemePaths.ts`
- `fontes/codigo/alfabetizIA-code/scripts/generate-grapheme-paths.ts`
- `fontes/codigo/alfabetizIA-code/public/fonts/<didactic-font>.ttf` (se self-hosted)

## Dependências (specs precedentes)
Nenhuma — task independente, mas crítica para SPEC-04 ter conteúdo real.

## Plano de verificação

1. `npm run generate:paths` (novo script) → arquivo atualizado.
2. Sandbox `TracerPlayground.tsx` itera por `GRAPHEME_PATHS` e renderiza cada letra. Cada uma visualmente clara.
3. Comparar lado a lado com a letra na fonte original — match visual.
4. Curador (Weslley) valida cada letra contra o critério: "criança de 5–6 anos reconheceria esta forma como a letra esperada?".
5. Testar traçado em sandbox: amostragem de 100 pontos é suficiente para detectar desvios típicos.

## Rastreabilidade pedagógica

[[grafema]] é um construto abstrato; sua **manifestação visual** precisa ser **canônica e estável** para que a criança internalize a forma. Fonte didática (não decorativa) é escolha não-óbvia que sustenta [[principio-alfabetico]] no canal visual. Falha aqui (letra estilizada demais) compromete toda a [[interacao-tactil-tracado-pontilhado]].

## Riscos

- Licença de fontes didáticas: KG (Kimberly Geswein) tem licenças por uso; Andika (SIL) é OFL open. Preferir Andika se equivalência didática for confirmada.
- Curadoria visual é subjetiva — alinhar com Weslley antes de aprovar.
- Letras com partes desconexas (i, j minúsculas; F maiúsculo com traço horizontal solto) podem confundir validação por proximidade. M, A, etc são contínuas — priorizar.
