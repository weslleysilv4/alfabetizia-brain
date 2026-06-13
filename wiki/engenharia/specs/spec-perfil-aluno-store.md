---
tipo: spec
titulo: Perfil de aluno no studentStore (idade, modo, prontidão)
id: SPEC-08
dominio: engenharia
status: pendente
estimativa: M
prioridade: alta
criado: 2026-06-13
atualizado: 2026-06-13
adr_pai: ["[[abordagem-didatica-dual-progressiva]]"]
conceitos: ["[[grafomotricidade]]", "[[consciencia-fonologica]]"]
depends_on: []
tags: [spec, refactor, zustand, store, perfil, modo-dual, mvp]
aliases: [SPEC-08]
---

# SPEC-08 — Perfil de aluno no studentStore (idade, modo, prontidão)

## Contexto

A [[abordagem-didatica-dual-progressiva]] define que o app tem dois modos, com **transição baseada em prontidão observada**, não automática por idade. O `studentStore` atual (Zustand) tem dados básicos do aluno mas não modela idade/modo/prontidão. Esta spec estende o store para suportar a lógica de modo dual.

## Objetivo

Modelar perfil do aluno no `studentStore` com idade, modo ativo, modo sugerido (computado), e indicadores de prontidão grafomotora; expor seletores derivados.

## Escopo

### Dentro
- Estender o tipo `Student` em `src/types/`:
  ```ts
  type Student = {
    id: string;
    name: string;
    birthDate: string;       // ISO; permite calcular idade dinâmica
    activeMode: 'sound' | 'trace' | 'auto';   // 'auto' deixa app decidir
    readiness: {
      phonemicAwareness: number;  // 0..1, agregado de InitialPhonemeGame
      graphomotor: number;        // 0..1, agregado de tracing accuracy
      lastUpdated: string;        // ISO
    };
  };
  ```
- Selectors no `studentStore`:
  - `getAgeMonths(state)` → idade em meses.
  - `getSuggestedMode(state)` → `'sound' | 'trace'` baseado em idade + readiness.
  - `getEffectiveMode(state)` → respeita `activeMode` se ≠ 'auto', senão `getSuggestedMode`.
- Regra inicial de sugestão (refinável):
  - idade < 5 anos OU `phonemicAwareness < 0.6` → `'sound'`.
  - idade ≥ 5 anos E `phonemicAwareness ≥ 0.6` → `'trace'`.
- Persistência: sincronizar com Supabase (tabela `students`) — usar TanStack Query para sync.
- Default values seguros: novo aluno começa em `activeMode: 'auto'`, `readiness: { phonemicAwareness: 0, graphomotor: 0 }`.

### Fora
- UI do seletor de modo — [[spec-seletor-modo]].
- Cálculo dos indicadores (vem da telemetria) — [[spec-telemetria-cliente]] alimenta.
- Migrations do Supabase para incluir os campos — [[spec-supabase-telemetria-schema]].

## Critérios de aceitação

- [ ] Tipo `Student` atualizado com novos campos.
- [ ] `studentStore.getSuggestedMode()` retorna corretamente em casos: criança 4 anos sem dados → 'sound'; criança 5 anos sem dados → 'sound' (porque phonemicAwareness < 0.6); criança 5 anos com phonemicAwareness ≥ 0.6 → 'trace'.
- [ ] `getEffectiveMode` honra override do `activeMode`.
- [ ] Testes unitários para selectors com >5 casos sintéticos.
- [ ] Persistência funciona: alterar `activeMode` reflete em next session.
- [ ] Migração leve dos dados de aluno existentes (default seguro para perfis antigos).

## Arquivos

### Modificados
- `fontes/codigo/alfabetizIA-code/src/stores/studentStore.ts`
- `fontes/codigo/alfabetizIA-code/src/types/student.ts` (ou similar; criar se inexistente)

### Novos
- `fontes/codigo/alfabetizIA-code/src/stores/__tests__/studentStore.test.ts`

## Dependências (specs precedentes)
Nenhuma — task independente, mas seus selectors são consumidos por [[spec-seletor-modo]] e [[spec-rotas-app]].

## Plano de verificação

1. `npm test src/stores/__tests__/studentStore.test.ts` — todos verdes.
2. Adicionar/editar perfil em DevTools (Redux DevTools com Zustand) e observar `getSuggestedMode` mudar conforme dados.
3. Validar que sessões salvas reaparecem com `activeMode` correto após reload.

## Rastreabilidade pedagógica

A [[abordagem-didatica-dual-progressiva]] explicitamente postula que a transição entre modos seja **baseada em prontidão** (não só idade) — Bretz alertou contra forçar traçado antes de [[grafomotricidade]] estar pronta. Este store materializa esse princípio.

## Riscos

- Regra de sugestão é heurística inicial — pode estar errada. Mitigação: regra documentada centralizada, refinável após dados da pesquisa-piloto.
- Sync com Supabase pode falhar offline. Mitigação: store é local-first; sync best-effort.
