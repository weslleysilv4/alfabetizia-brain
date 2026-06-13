---
tipo: spec
titulo: Cliente de telemetria no app (hook + eventos)
id: SPEC-21
dominio: engenharia
status: pendente
estimativa: M
prioridade: media
criado: 2026-06-13
atualizado: 2026-06-13
adr_pai: ["[[fluxo-apresentacao-palavra-modo-tracar]]", "[[fluxo-apresentacao-modo-jogos-de-som]]"]
conceitos: ["[[grafomotricidade]]", "[[consciencia-fonologica]]"]
depends_on: ["[[spec-supabase-telemetria-schema]]", "[[spec-maquina-estados-tracar]]", "[[spec-sound-games-mae]]"]
tags: [spec, refactor, telemetria, hook, integracao, mvp]
aliases: [SPEC-21]
---

# SPEC-21 — Cliente de telemetria no app

## Contexto

[[spec-supabase-telemetria-schema|SPEC-20]] entrega o schema. Esta spec entrega o **cliente** no app: hook React, fila de eventos, retry com backoff em caso de erro, e integração nos pontos de captura (LetterTracer e minijogos de som).

## Objetivo

Hook `useTelemetry()` que abstrai chamadas de `track*` para o Supabase com fila local-first, retry exponencial, e proteção contra perda de dados se sessão termina abruptamente.

## Escopo

### Dentro
- `src/services/telemetry.ts`:
  - `startSession(studentId, mode)` → cria row em `student_session`, retorna `sessionId`.
  - `endSession(sessionId)` → atualiza `ended_at`.
  - `trackTraceAttempt(payload)` → insere row em `trace_attempt`.
  - `trackSoundGameTurn(payload)` → insere row em `sound_game_turn`.
  - Fila local em memória + persistência em `localStorage` para sobreviver a reload.
  - Retry exponencial em caso de erro de rede (1s, 2s, 4s, 8s) com cap de 5 tentativas.
- Hook `src/hooks/useTelemetry.ts` que expõe a API acima e gerencia `sessionId` no contexto.
- Integração:
  - Em `studentStore` ou onde sessão é iniciada: chamar `startSession` ao entrar em `/tracar` ou `/jogos-de-som`.
  - Em [[spec-letter-tracer-narration|LetterTracerWithVoice]]: ao completar uma tentativa, chamar `trackTraceAttempt`.
  - Em cada minijogo de som: ao completar um turno, chamar `trackSoundGameTurn`.
  - Em unmount da página do modo: chamar `endSession`.
- Privacy: nenhuma informação pessoal sensível além do `student_id` (UUID, sem nome no payload).

### Fora
- Schema do banco — já em [[spec-supabase-telemetria-schema]].
- Dashboard de visualização — Parte II.
- Análise estatística — Parte II.

## Critérios de aceitação

- [ ] `useTelemetry()` hook exportado e usado pelas páginas do modo.
- [ ] `trackTraceAttempt` insere row corretamente no Supabase.
- [ ] `trackSoundGameTurn` idem.
- [ ] Fila persiste em `localStorage` (recuperação após reload).
- [ ] Retry exponencial funciona (mockar falha de rede + verificar nova tentativa).
- [ ] Sem PII vazada (verificar payloads no Network tab — só `studentId` UUID).
- [ ] Testes unitários cobrem: payload válido, retry, persistência.
- [ ] Performance: chamadas não bloqueiam UI (fire-and-forget).

## Arquivos

### Novos
- `fontes/codigo/alfabetizIA-code/src/services/telemetry.ts`
- `fontes/codigo/alfabetizIA-code/src/hooks/useTelemetry.ts`
- `fontes/codigo/alfabetizIA-code/src/services/__tests__/telemetry.test.ts`

### Modificados
- `fontes/codigo/alfabetizIA-code/src/components/student/LetterTracerWithVoice.tsx`
- `fontes/codigo/alfabetizIA-code/src/components/games/RhymeGame.tsx`
- `fontes/codigo/alfabetizIA-code/src/components/games/InitialPhonemeGame.tsx`
- `fontes/codigo/alfabetizIA-code/src/components/games/SegmentationGame.tsx`
- `fontes/codigo/alfabetizIA-code/src/pages/WordPracticeTrace.tsx`
- `fontes/codigo/alfabetizIA-code/src/pages/SoundGames.tsx`

## Dependências (specs precedentes)
- [[spec-supabase-telemetria-schema]] — tabelas precisam existir.
- [[spec-maquina-estados-tracar]] — eventos emitidos pela state machine alimentam a fila.
- [[spec-sound-games-mae]] — eventos dos minijogos.

## Plano de verificação

1. Testes unitários verdes.
2. `npm run dev`: jogar 1 sessão completa em `/tracar/frutas`. Verificar via SQL Editor do Supabase que rows foram criadas em `student_session` e `trace_attempt`.
3. Idem para `/jogos-de-som`.
4. Network tab DevTools: chamadas POST para Supabase visíveis, sem PII.
5. Simular falha de rede (DevTools offline): eventos enfileiram localmente.
6. Reativar rede: fila é drenada com retries.

## Rastreabilidade pedagógica

Captura empírica é o que **fecha o ciclo** entre design pedagógico (ADRs) e validação (pesquisa). Sem telemetria, a Parte II vira observação informal; com ela, [[grafomotricidade]] e [[consciencia-fonologica]] viram variáveis mensuráveis em pré/pós-teste.

## Riscos

- Privacidade: dados de criança são sensíveis. Mitigação: sem PII no payload; documentar política em `wiki/engenharia/privacidade.md` (a criar).
- Bloqueio de Supabase em redes escolares restritas. Mitigação: fila local-first sobrevive a offline; sincroniza quando rede volta.
- Dados podem ser usados sem consentimento se TCLE não for assinado. Mitigação: bloquear `startSession` se flag de consentimento não estiver no perfil do aluno.
