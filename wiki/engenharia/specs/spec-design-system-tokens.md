---
tipo: spec
titulo: Design system tokens (Tailwind + CSS variables)
id: SPEC-02
dominio: engenharia
status: pendente
estimativa: M
prioridade: alta
criado: 2026-06-13
atualizado: 2026-06-13
adr_pai: ["[[interface-infantil-toque-tipografia]]"]
conceitos: ["[[amplitude-visuoatencional]]", "[[motivacao-leitora]]"]
depends_on: []
tags: [spec, refactor, fundacao, design-system, tailwind, tokens, mvp]
aliases: [SPEC-02]
---

# SPEC-02 — Design system tokens (Tailwind + CSS variables)

## Contexto

A [[interface-infantil-toque-tipografia]] fixou parâmetros operacionais para a faixa 4–6 anos: hit target ≥56dp, tipografia primária ≥28sp, palavras pedagógicas ≥64sp, contraste WCAG AAA, ≤5 elementos interativos por tela, paleta saturada-mas-não-estridente. Esta spec materializa esses parâmetros como **tokens reutilizáveis** no Tailwind e em CSS variables.

## Objetivo

Estabelecer um design system mínimo onde toda dimensão visual relevante (hit target, espaçamento, tipografia, cor, contraste) seja consumida como token nomeado, não valor mágico. Isso permite revisão central e auditoria de rastreabilidade.

## Escopo

### Dentro
- Estender `tailwind.config.ts` com tokens novos: `spacing.touch` (56px), `fontSize.kid-body` (28px/1.4), `fontSize.kid-word` (64px/1.1), `fontSize.kid-headline` (44px/1.2), paleta `kid.*` (primária, secundária, sucesso, erro suave, fundo neutro).
- Definir CSS variables em `src/index.css` para os mesmos tokens (permite tematização futura — alto contraste).
- Criar `src/styles/tokens.ts` (TS) exportando os mesmos tokens para uso em código não-Tailwind (canvas, SVG inline).
- Selecionar fonte didática (KG Primary Penmanship, Andika, ou alternativa) e adicionar via `@font-face` ou Google Fonts. Critério: letras "a" e "g" em forma de manuscrito didático; suporte a acentos PT-BR.
- Auditar componentes shadcn/ui já no projeto e ajustar para consumir tokens (Button, Card padronizados).

### Fora
- Implementar tema "alto contraste" como toggle — vira [[spec-acessibilidade]].
- Substituir todos os componentes shadcn por versões customizadas — escopo do MVP é apenas tokens compartilhados, não rewrite.

## Critérios de aceitação

- [ ] `tailwind.config.ts` exporta os tokens listados.
- [ ] `src/styles/tokens.ts` exporta os mesmos valores em TS.
- [ ] Botão padrão `<Button>` usa classe Tailwind que resolve para min-height ≥56px.
- [ ] Tipografia padrão do `<body>` é ≥28px.
- [ ] Contraste medido entre texto principal e fundo padrão é ≥7:1 (WCAG AAA) — validar com axe-core ou contrast checker manual.
- [ ] Fonte didática carrega corretamente em produção (FOUT mitigado por `font-display: swap`).
- [ ] Snapshot visual em `/` (StudentHome) mostra Dino e botão "Começar" com proporções ampliadas.
- [ ] `npm run lint` e `npm run build` limpos.

## Arquivos

### Novos
- `fontes/codigo/alfabetizIA-code/src/styles/tokens.ts`
- `fontes/codigo/alfabetizIA-code/public/fonts/` (se fonte for self-hosted)

### Modificados
- `fontes/codigo/alfabetizIA-code/tailwind.config.ts`
- `fontes/codigo/alfabetizIA-code/src/index.css`
- `fontes/codigo/alfabetizIA-code/src/components/ui/button.tsx` (revisão de variants para usar tokens)
- `fontes/codigo/alfabetizIA-code/src/components/ui/card.tsx` (idem)

## Dependências (specs precedentes)
Nenhuma.

## Plano de verificação

1. `npm run dev` → abrir `/` e `/atividades`.
2. Inspecionar botões: `min-height` ≥56px confirmado no DevTools.
3. Inspecionar texto: `font-size` resolvido para ≥28px no corpo.
4. Rodar Lighthouse em `/` (modo mobile/tablet). Acessibilidade ≥95.
5. Capturar screenshot via MCP browser e validar tipografia/contraste visualmente.
6. Verificar carregamento da fonte didática na aba Network do DevTools (200, swap aplicado).

## Rastreabilidade pedagógica

Tokens cumprem três conceitos do wiki:

- [[amplitude-visuoatencional]] → tamanho tipográfico ≥28sp + ≤5 elementos por tela reduzem carga.
- [[motivacao-leitora]] → paleta saturada-mas-suave preserva apelo estético sem hiperestimular.
- [[interface-infantil-toque-tipografia|ADR]] → cada valor numérico vem da tabela operacional da ADR (rastreabilidade direta).

## Riscos

- Fonte didática pode ter licença restrita para uso comercial/pesquisa. Validar licença antes de finalizar — alternativa open: Andika (SIL).
- Tokens podem entrar em conflito com classes existentes do shadcn/ui (`text-xl` vs `text-kid-body`). Mitigação: prefixar todos os tokens novos com `kid-` para evitar colisão.
