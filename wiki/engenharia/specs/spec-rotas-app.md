---
tipo: spec
titulo: Renomeação WordPractice → WordPracticeTrace e novas rotas
id: SPEC-10
dominio: engenharia
status: pendente
estimativa: S
prioridade: alta
criado: 2026-06-13
atualizado: 2026-06-13
adr_pai: ["[[abordagem-didatica-dual-progressiva]]"]
conceitos: []
depends_on: ["[[spec-seletor-modo]]"]
tags: [spec, refactor, rotas, react-router, mvp]
aliases: [SPEC-10]
---

# SPEC-10 — Renomeação WordPractice → WordPracticeTrace e novas rotas

## Contexto

O fluxo atual usa `src/pages/WordPractice.tsx` como único destino de prática. A [[abordagem-didatica-dual-progressiva]] cria dois trilhos: o atual vira "modo traçar" (a ser refatorado em [[spec-maquina-estados-tracar]]) e um novo módulo "jogos de som" entra ao lado. Esta spec organiza a topologia de rotas.

## Objetivo

Reorganizar `App.tsx` para refletir os dois modos com rotas claras, renomear `WordPractice` para deixar explícito que é o trilho do modo traçar, e criar esqueletos (placeholders) das novas páginas para destravar specs subsequentes.

## Escopo

### Dentro
- Renomear arquivo `src/pages/WordPractice.tsx` → `WordPracticeTrace.tsx`. Atualizar imports.
- Adicionar rotas em `App.tsx`:
  - `/modo` → `SelectMode` (já criada em [[spec-seletor-modo]])
  - `/tracar/:theme` → `WordPracticeTrace` (renomeada acima, conteúdo será refatorado em [[spec-maquina-estados-tracar]])
  - `/jogos-de-som` → `SoundGames` (esqueleto novo, conteúdo em [[spec-sound-games-mae]])
- Atualizar `Activities` page para navegar conforme `getEffectiveMode`:
  - Se modo trace → `/tracar/:theme`
  - Se modo sound → `/jogos-de-som` (Activities pode até nem aparecer no modo som — fluxo será definido em SoundGames)
- Criar `src/pages/SoundGames.tsx` como esqueleto com Dino e mensagem "Em breve" para placeholder até [[spec-sound-games-mae]] preenchê-lo.
- Atualizar `StudentHome.tsx`: botão "Começar" leva para `/modo` (não direto para `/atividades`).

### Fora
- Implementar lógica de SoundGames — [[spec-sound-games-mae]].
- Refatorar fluxo de WordPracticeTrace — [[spec-maquina-estados-tracar]].
- Onboarding — [[spec-onboarding-dino]].

## Critérios de aceitação

- [ ] Arquivo renomeado: `WordPracticeTrace.tsx` existe, `WordPractice.tsx` removido.
- [ ] Todos os imports atualizados (sem broken imports).
- [ ] `App.tsx` lista as 3 novas rotas + as existentes.
- [ ] `/jogos-de-som` carrega placeholder funcional (Dino + "Em breve" temporário).
- [ ] Fluxo: StudentHome → toque "Começar" → `/modo` → seleciona "Traçar" → `/tracar/frutas` (placeholder funciona); seleciona "Jogos de Som" → `/jogos-de-som`.
- [ ] `npm run lint` limpo.
- [ ] `npm run build` limpo.
- [ ] Nenhuma rota antiga (`/palavra/:theme`) deixou de funcionar ou foi removida sem redirect — manter redirect 301 temporário para `/tracar/:theme` por segurança em testes manuais.

## Arquivos

### Renomeados
- `fontes/codigo/alfabetizIA-code/src/pages/WordPractice.tsx` → `WordPracticeTrace.tsx`

### Novos
- `fontes/codigo/alfabetizIA-code/src/pages/SoundGames.tsx` (esqueleto)

### Modificados
- `fontes/codigo/alfabetizIA-code/src/App.tsx`
- `fontes/codigo/alfabetizIA-code/src/pages/StudentHome.tsx`
- `fontes/codigo/alfabetizIA-code/src/pages/Activities.tsx`

## Dependências (specs precedentes)
- [[spec-seletor-modo]] — rota `/modo` precisa existir antes para o fluxo encadear.

## Plano de verificação

1. `npm run dev` → navegar StudentHome → "Começar" → ver `/modo`.
2. Selecionar cada modo, verificar destino correto.
3. `npm run lint` e `npm run build` limpos.
4. Acessar URL antiga `/palavra/frutas` → redirect funciona.
5. Capturar screenshots de cada rota via MCP browser.

## Rastreabilidade pedagógica

Reorganização topológica reflete a [[abordagem-didatica-dual-progressiva]] no nível da estrutura do app — sem isso, novos contribuidores/leitores não veem o modelo dual ao abrir o código. Reduz drift entre conceito e implementação.

## Riscos

- Renomeação pode quebrar links externos (deep-link em algum lugar). Mitigação: search global por `WordPractice` antes de remover.
- Risco baixo de circular dependencies em imports — usar paths absolutos `@/pages/...` consistentemente.
