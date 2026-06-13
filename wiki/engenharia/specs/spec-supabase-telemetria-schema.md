---
tipo: spec
titulo: Schema Supabase para telemetria (sessions, trace_attempts, sound_game_turns)
id: SPEC-20
dominio: engenharia
status: pendente
estimativa: M
prioridade: media
criado: 2026-06-13
atualizado: 2026-06-13
adr_pai: ["[[fluxo-apresentacao-palavra-modo-tracar]]", "[[fluxo-apresentacao-modo-jogos-de-som]]"]
conceitos: ["[[grafomotricidade]]", "[[consciencia-fonologica]]", "[[preditores-alfabetizacao]]"]
depends_on: []
tags: [spec, refactor, supabase, schema, telemetria, banco-dados, mvp]
aliases: [SPEC-20]
---

# SPEC-20 — Schema Supabase para telemetria

## Contexto

A Parte I do projeto ([[pdf-alfabetiza-ia-parte-1]]) prevê **avaliação pré/pós-teste** e a [[problematica]] depende de medir engajamento e desempenho. Esta spec define as **tabelas Supabase** que capturam eventos pedagógicos brutos para análise posterior.

## Objetivo

Criar schema relacional no Supabase com tabelas `student_session`, `trace_attempt`, `sound_game_turn` + RLS apropriado, mais migrations versionadas.

## Escopo

### Dentro
- **Tabela `student_session`**: representa uma sessão de uso.
  ```sql
  id uuid PK,
  student_id uuid FK,
  mode text CHECK (mode IN ('sound', 'trace')),
  started_at timestamptz,
  ended_at timestamptz nullable,
  device_info jsonb,  -- pointerType primário, userAgent, viewport
  app_version text
  ```
- **Tabela `trace_attempt`**: cada tentativa de traçar uma letra.
  ```sql
  id uuid PK,
  session_id uuid FK,
  word_slug text,
  grapheme text,
  grapheme_index int,
  attempt_index int,         -- 1..3
  accuracy numeric,          -- 0..1
  cleared boolean,
  time_ms int,
  pointer_type text,         -- 'mouse' | 'pen' | 'touch'
  created_at timestamptz
  ```
- **Tabela `sound_game_turn`**: cada turno de um minijogo de som.
  ```sql
  id uuid PK,
  session_id uuid FK,
  game_type text CHECK (game_type IN ('rhyme', 'initial_phoneme', 'segmentation')),
  turn_index int,
  anchor_word text,           -- palavra-âncora ou palavra-alvo
  correct_first_try boolean,
  total_attempts int,
  time_ms int,
  metadata jsonb,             -- específico do jogo (ex: número de toques na segmentação)
  created_at timestamptz
  ```
- **RLS (Row-Level Security)**: alunos veem só seus próprios dados; pesquisador (role específica) vê todos para análise. Definir policies explícitas.
- Migrations versionadas em `supabase/migrations/<timestamp>_telemetria.sql`.
- Indexes em `student_id`, `session_id`, `created_at`.
- Tipos TypeScript gerados via `supabase gen types typescript` ou ajuste manual em `src/integrations/supabase/types.ts`.

### Fora
- Cliente de telemetria no app — [[spec-telemetria-cliente]].
- Dashboard de pesquisa — futuro (Parte II).
- Migração de dados existentes (mock) — não há dados reais para migrar.

## Critérios de aceitação

- [ ] Migration SQL aplicável via `supabase db push` sem erros.
- [ ] Tabelas criadas com tipos corretos, constraints, FKs.
- [ ] RLS habilitado em todas as 3 tabelas com policies que: (a) permitem INSERT pelo cliente anônimo autenticado como aluno, (b) permitem SELECT só dos próprios dados, (c) permitem SELECT global para role `researcher`.
- [ ] Indexes criados para queries típicas.
- [ ] `src/integrations/supabase/types.ts` atualizado.
- [ ] README na pasta `supabase/migrations/` explica como aplicar.
- [ ] Smoke test: insert direto via SQL Editor do Supabase + select via cliente anônimo respeita RLS.

## Arquivos

### Novos
- `fontes/codigo/alfabetizIA-code/supabase/migrations/20260613_telemetria_schema.sql`

### Modificados
- `fontes/codigo/alfabetizIA-code/src/integrations/supabase/types.ts`

## Dependências (specs precedentes)
Nenhuma — task independente; pode ser feita em paralelo a outras.

## Plano de verificação

1. `supabase db push --linked` ou equivalente local: migration aplica sem erros.
2. Via SQL Editor: inserir 1 row em cada tabela, validar constraints.
3. Cliente anônimo (sem auth): tentar SELECT → bloqueado por RLS.
4. Cliente autenticado como aluno: SELECT retorna só dele.
5. Role `researcher`: SELECT retorna tudo.
6. Verificar tipos TS gerados refletem as tabelas.

## Rastreabilidade pedagógica

[[preditores-alfabetizacao]] depende de medidas longitudinais — capturar `accuracy`, `time_ms`, `correct_first_try` permite análise empírica do MVP na Parte II. Schema agora evita refatoração depois quando dados acumulados precisarão de migração.

## Riscos

- RLS mal configurado vaza dados de outros alunos. Mitigação: testes de policy explícitos antes de produção.
- `metadata jsonb` permite drift sem schema — documentar em comentário SQL os esquemas conhecidos por `game_type`.
- Custos do Supabase escalam com inserts. Para amostra pequena (n=1) é trivial; documentar limite.
