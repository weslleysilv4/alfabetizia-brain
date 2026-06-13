---
tipo: spec
titulo: Substituir mockWords pelo corpus real (estrutura + lazy-load)
id: SPEC-19
dominio: engenharia
status: pendente
estimativa: M
prioridade: alta
criado: 2026-06-13
atualizado: 2026-06-13
adr_pai: ["[[progressao-curricular-fonemas-palavras]]", "[[geracao-imagem-objeto-referente]]"]
conceitos: ["[[associacao-fonema-grafema-objeto]]"]
depends_on: ["[[spec-pipeline-geracao-imagens]]"]
tags: [spec, refactor, corpus, palavras, dados, lazy-load, mvp]
aliases: [SPEC-19]
---

# SPEC-19 — Substituir mockWords pelo corpus real

## Contexto

`src/data/mockWords.ts` atualmente tem dados de placeholder. A [[progressao-curricular-fonemas-palavras]] define o corpus alvo (4 blocos, ≤30 palavras no MVP) e [[spec-pipeline-geracao-imagens]] fornece as imagens. Esta spec entrega a **estrutura de dados real** + **lazy-loading** para evitar payload pesado.

## Objetivo

Substituir o mock por estrutura tipada do corpus real, com palavras decompostas em sílabas e grafemas, áudios mapeados, imagens com lazy-load.

## Escopo

### Dentro
- Novo tipo `WordEntry` em `src/types/word.ts`:
  ```ts
  type WordEntry = {
    slug: string;          // 'maca'
    word: string;          // 'MAÇÃ' (exibição)
    spoken: string;        // 'maçã' (TTS-friendly)
    syllables: string[];   // ['MA', 'ÇÃ']
    graphemes: string[];   // ['M', 'A', 'Ç', 'A'] — para [[spec-corpus-svg-paths]]
    phonemes: string[];    // ['/m/', '/a/', '/s/', '/ɐ̃/'] — alvo do destaque
    imageUrl: string;      // '/assets/words/maca.webp'
    theme: 'frutas' | 'animais' | 'objetos' | 'cores';
    block: 1 | 2 | 3 | 4;  // bloco curricular da [[progressao-curricular-fonemas-palavras]]
  };
  ```
- Substituir `src/data/mockWords.ts` por `src/data/words.ts` com o corpus real estruturado por bloco/tema.
- Selectors:
  - `getWordsByTheme(theme)` 
  - `getWordsByBlock(block)`
  - `getWordBySlug(slug)`
- Lazy-loading: imagens via `<img loading="lazy">`; pré-carregar a próxima palavra durante a atual.
- Atualizar `WordCard.tsx` para consumir o novo tipo e fazer lazy-load.
- Atualizar `Activities.tsx` (grade de temas) e `WordPracticeTrace.tsx` para usar selectors novos.
- Migrar componentes que dependem de `mockWords.ts` (verificar com grep global).

### Fora
- Adicionar TODAS as 30 palavras com imagens reais — esta spec aceita placeholders por palavra sem imagem ainda, contanto que estrutura suporte.
- Geração das imagens em si — [[spec-pipeline-geracao-imagens]].

## Critérios de aceitação

- [ ] `src/data/words.ts` substitui `mockWords.ts` (arquivo antigo deletado ou marcado como deprecated com re-export temporário).
- [ ] Tipo `WordEntry` exportado e completo.
- [ ] Selectors funcionam (testes unitários).
- [ ] `WordCard` exibe imagem com lazy-load (verificável no DevTools Network).
- [ ] `Activities` mostra grade correta dos temas (mantém comportamento atual).
- [ ] `WordPracticeTrace` carrega palavra a partir do slug da URL (`/tracar/:theme/:slug`?) ou conforme [[spec-maquina-estados-tracar]] decidir.
- [ ] `npm run lint` e `npm run build` limpos.
- [ ] Imagens placeholder (`/placeholder.svg`) substituídas por reais onde disponíveis; restantes mantêm placeholder até pipeline finalizar.

## Arquivos

### Novos
- `fontes/codigo/alfabetizIA-code/src/types/word.ts`
- `fontes/codigo/alfabetizIA-code/src/data/words.ts`
- `fontes/codigo/alfabetizIA-code/src/data/__tests__/words.test.ts`

### Modificados (ou removidos)
- `fontes/codigo/alfabetizIA-code/src/data/mockWords.ts` (deprecate/remover)
- `fontes/codigo/alfabetizIA-code/src/components/WordCard.tsx`
- `fontes/codigo/alfabetizIA-code/src/pages/Activities.tsx`
- `fontes/codigo/alfabetizIA-code/src/pages/WordPracticeTrace.tsx`

## Dependências (specs precedentes)
- [[spec-pipeline-geracao-imagens]] — para ter imagens reais; estrutura pode adiantar.

## Plano de verificação

1. Testes unitários verdes para `selectors`.
2. `npm run dev` → grid de temas com imagens reais ou placeholders consistentes.
3. DevTools Network: confirmar lazy-load (imagens carregam só quando visíveis ou na imagem-alvo da palavra atual).
4. Verificar que `WordPracticeTrace` recebe `WordEntry` completo (não objeto truncado).
5. Lighthouse Performance: payload inicial não inflado.

## Rastreabilidade pedagógica

Estrutura de dados rica suporta múltiplas decisões pedagógicas: decomposição fonética ([[spec-decomposicao-fonetica-visual]]), traçado letra-a-letra ([[spec-maquina-estados-tracar]]), classificação por bloco ([[progressao-curricular-fonemas-palavras]]). Dados pobres comprometem todos esses fluxos.

## Riscos

- Fonemas em IPA (`/ɐ̃/`) podem dificultar curadoria. Mitigação: usar notação simplificada brasileira (`/ã/`) ou ASCII (`/an/`) — decidir em consulta com Weslley.
- Tamanho do bundle se imagens forem inline (não devem ser). Manter imagens em `public/`, não importá-las como modules.
