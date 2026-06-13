---
tipo: spec
titulo: Máquina de estados da sequência de 9 etapas (modo traçar)
id: SPEC-11
dominio: engenharia
status: pendente
estimativa: L
prioridade: alta
criado: 2026-06-13
atualizado: 2026-06-13
adr_pai: ["[[fluxo-apresentacao-palavra-modo-tracar]]"]
conceitos: ["[[associacao-fonema-grafema-objeto]]", "[[memoria-de-trabalho]]", "[[aprendizagem-multissensorial]]"]
depends_on: ["[[spec-rotas-app]]", "[[spec-letter-tracer-narration]]"]
tags: [spec, refactor, state-machine, fluxo, modo-tracar, mvp, caminho-critico]
aliases: [SPEC-11]
---

# SPEC-11 — Máquina de estados da sequência de 9 etapas (modo traçar)

## Contexto

A [[fluxo-apresentacao-palavra-modo-tracar]] definiu uma sequência de 9 etapas (apresentar objeto → palavra → fonemas → traçar grafemas → sílaba → palavra → conclusão) com transições baseadas em eventos (TTS terminou, traço concluído, tentativas esgotadas). Esta lógica é não-trivial: ramificações por tentativa (sucesso/falha/skip após 3 tentativas), persistência (criança sai e retoma), e cancelamento (botão "pausar/descansar").

Implementar como if-else cresce mal. Esta spec adota **máquina de estados explícita** para o orquestrador.

Caminho crítico.

## Objetivo

Implementar a sequência das 9 etapas como state machine (XState ou solução simples em TS) acoplada ao componente `WordPracticeTrace`, com persistência leve no `progressStore` e cancelamento controlado.

## Escopo

### Dentro
- Definir os estados explícitos:
  1. `present-object` — só imagem; Dino fala "O que é isso? É a maçã!"
  2. `present-word` — imagem + palavra; Dino fala "Maçã. Veja como se escreve."
  3. `decompose-phonemes` — palavra + destaque sequencial; Dino fala fonemas (loop por grafema). Consome [[spec-decomposicao-fonetica-visual]].
  4. `trace-grapheme` — LetterTracer ativo para o grafema atual; índice 0..n-1.
  5. `trace-grapheme-feedback` — pós-traço: comemora ou encoraja (transição a partir do TraceResult).
  6. `trace-syllable` — LetterTracer com path da sílaba (concatenação).
  7. `trace-word` — LetterTracer com path da palavra inteira.
  8. `complete` — comemoração + imagem + palavra final; atualiza `progressStore`.
  9. `paused` — estado especial; permite voltar a qualquer estado anterior.
- Transições:
  - `present-object → present-word` em `onTTSEnd`.
  - `decompose-phonemes → trace-grapheme` quando todos fonemas tocaram.
  - `trace-grapheme → trace-grapheme-feedback` em `onComplete`.
  - `trace-grapheme-feedback → trace-grapheme(i+1)` se cleared; `→ trace-grapheme(i)` repetir se falhou e attempts < 3; `→ trace-grapheme(i+1)` com elogio protetivo se attempts == 3.
  - `trace-grapheme(last) → trace-syllable` etc.
- Contexto da máquina (state): `wordIndex`, `graphemeIndex`, `attempts`, `lastTraceResult`.
- Persistência: salvar `wordIndex` + `graphemeIndex` em `progressStore` para retomada após sair/voltar.
- Cancelamento: botão "descansar" coloca em `paused`; retorno volta ao estado salvo.

### Fora
- Implementação visual da decomposição fonética — [[spec-decomposicao-fonetica-visual]].
- Integração com LetterTracer e NarrationContext — [[spec-letter-tracer-narration]].
- Telemetria de eventos — [[spec-telemetria-cliente]].

## Critérios de aceitação

- [ ] State machine definida em `src/state/wordTracerMachine.ts` (XState ou implementação simples).
- [ ] Diagrama (ASCII ou link Mermaid) documentando estados e transições no topo do arquivo ou em comentário.
- [ ] `WordPracticeTrace.tsx` consome a máquina e renderiza UI conforme estado atual.
- [ ] Política 3-strikes implementada: terceira falha avança com elogio (não bloqueio).
- [ ] Persistência funciona: matar e reabrir o app retoma na mesma palavra/grafema.
- [ ] Botão "descansar" disponível em qualquer momento; retorno volta ao estado salvo.
- [ ] Testes unitários da máquina cobrem: 1 palavra completa sem erro, 1 palavra com 3 falhas no 2º grafema, pausa + retomada, navegação para próxima palavra.
- [ ] Nenhuma race condition observada com TTS encadeado.

## Arquivos

### Novos
- `fontes/codigo/alfabetizIA-code/src/state/wordTracerMachine.ts`
- `fontes/codigo/alfabetizIA-code/src/state/__tests__/wordTracerMachine.test.ts`

### Modificados
- `fontes/codigo/alfabetizIA-code/src/pages/WordPracticeTrace.tsx` (consumir máquina, refatorar conteúdo)
- `fontes/codigo/alfabetizIA-code/src/stores/progressStore.ts` (campos de persistência)

## Dependências (specs precedentes)
- [[spec-rotas-app]] — esqueleto da página.
- [[spec-letter-tracer-narration]] — emite os eventos `onTTSEnd` e `onTraceComplete` que a máquina consome.

## Plano de verificação

1. Testes unitários cobrindo trajetórias críticas.
2. `npm run dev`: navegar `/tracar/frutas` (com 1 palavra mock) e percorrer todas as 9 etapas.
3. Simular 3 falhas em um grafema e verificar avanço com elogio.
4. Recarregar a página no meio → retomada correta.
5. Capturar GIF da sequência completa via MCP browser para revisão.

## Rastreabilidade pedagógica

A sequência das 9 etapas é a **operacionalização** da [[associacao-fonema-grafema-objeto]] respeitando a [[memoria-de-trabalho]] da faixa 5–6 (cada etapa retém poucos itens; carga distribuída). State machine explícita garante que essa operacionalização não regrida silenciosamente por refatorações futuras.

## Riscos

- XState adiciona dependência (~30KB). Mitigação: avaliar implementação simples em TS (reducer + actions) se tamanho do bundle for crítico.
- Persistência durante TTS em curso pode produzir estados inconsistentes (retomar com áudio cortado). Mitigação: persistir só estados estáveis (não durante TTS).
