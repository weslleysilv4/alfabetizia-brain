---
tipo: spec
titulo: Integração LetterTracer ↔ NarrationContext (fala + traçado sem race)
id: SPEC-13
dominio: engenharia
status: pendente
estimativa: M
prioridade: alta
criado: 2026-06-13
atualizado: 2026-06-13
adr_pai: ["[[fluxo-apresentacao-palavra-modo-tracar]]", "[[feedback-de-voz-incentivo]]"]
conceitos: ["[[aprendizagem-multissensorial]]", "[[autoestima-alfabetizacao]]"]
depends_on: ["[[spec-letter-tracer-base]]", "[[spec-letter-tracer-feedback-visual]]"]
tags: [spec, refactor, integracao, narration, modo-tracar, mvp, caminho-critico]
aliases: [SPEC-13]
---

# SPEC-13 — Integração LetterTracer ↔ NarrationContext

## Contexto

[[spec-letter-tracer-base|SPEC-04]]–[[spec-letter-tracer-feedback-visual|SPEC-06]] entregam o LetterTracer com captura, validação e feedback visual. A [[feedback-de-voz-incentivo]] e a [[fluxo-apresentacao-palavra-modo-tracar]] exigem que **a voz do Dino** acompanhe o fluxo: Dino convida ao traço → criança traça → Dino comemora ou encoraja. Esta spec entrega o **acoplamento sem race conditions** entre estado visual e fila de áudio.

Caminho crítico.

## Objetivo

Wrapper `<LetterTracerWithVoice />` (ou hook `useLetterTracerWithVoice`) que orquestra: convite → ativação do tracer → resultado → fala apropriada — sem que o usuário possa traçar antes do Dino terminar de convidar, e sem que o Dino fale "tente de novo" antes do feedback visual aparecer.

## Escopo

### Dentro
- Componente `LetterTracerWithVoice.tsx` em `src/components/student/`.
- Props:
  ```ts
  type LetterTracerWithVoiceProps = {
    grapheme: string;
    pathData: string;
    samplePoints: Point[];
    inviteText: string;          // ex: "Faça o M com o dedinho"
    onComplete: (result: TraceResult) => void;
    maxAttempts?: number;        // default 3
  };
  ```
- Estados internos: `waiting-invite | listening | tracing | feedback-success | feedback-retry | feedback-final`.
- Fluxo:
  1. Em mount → estado `waiting-invite` → enfileira `speak(inviteText)`. LetterTracer renderizado mas `active=false`.
  2. `onSpeakEnd` → estado `tracing`, LetterTracer `active=true`.
  3. Criança traça → `onComplete(result)` do tracer.
  4. Se `result.cleared` → estado `feedback-success`, enfileira fala "Boa!", aguarda fim, chama `props.onComplete`.
  5. Senão se `attempts < maxAttempts` → estado `feedback-retry`, fala encorajadora, retorna a `tracing`.
  6. Se `attempts == maxAttempts` → estado `feedback-final`, fala protetiva ("Tudo bem!"), `props.onComplete` mesmo com cleared=false.
- Falas: sortear de pools definidas na [[feedback-de-voz-incentivo]] (passadas via prop ou consumidas de uma lib utilitária `src/utils/dinoSpeech.ts`).
- Garantia: tracer sempre inativo durante TTS — nenhum stroke começa enquanto Dino fala.

### Fora
- Geração/cache do TTS — já é responsabilidade do NarrationContext atual.
- State machine externa do fluxo de palavra inteira — [[spec-maquina-estados-tracar]].
- Decomposição fonética — [[spec-decomposicao-fonetica-visual]].

## Critérios de aceitação

- [ ] Componente `LetterTracerWithVoice` exportado.
- [ ] Em cada montagem, Dino fala o convite ANTES do tracer aceitar input. Verificável por: tentar traçar durante a fala → nenhum sample capturado.
- [ ] Após traço com cleared, Dino fala uma das falas de sucesso da pool antes de `onComplete` ser chamado.
- [ ] Após traço falho, Dino encoraja, tracer reseta, criança pode tentar novamente.
- [ ] Na 3ª tentativa falha, Dino fala fala protetiva e `onComplete` é chamado.
- [ ] Falas variadas: 3 invocações do componente em sequência produzem combinações diferentes (pools de ≥3).
- [ ] Testes unitários cobrindo todos os estados.

## Arquivos

### Novos
- `fontes/codigo/alfabetizIA-code/src/components/student/LetterTracerWithVoice.tsx`
- `fontes/codigo/alfabetizIA-code/src/components/student/__tests__/LetterTracerWithVoice.test.tsx`
- `fontes/codigo/alfabetizIA-code/src/utils/dinoSpeech.ts` — pools de falas por situação (acerto, encorajamento, proteção).

### Modificados
- Possivelmente `src/contexts/NarrationContext.tsx` se precisar expor melhor o ciclo de vida das falas (start/end/cancel).

## Dependências (specs precedentes)
- [[spec-letter-tracer-base]] — `LetterTracer` em si.
- [[spec-letter-tracer-feedback-visual]] — animação de sucesso visual acompanha a fala de sucesso.

## Plano de verificação

1. Testes unitários verdes para todos os caminhos (sucesso 1ª tentativa, falha → sucesso 2ª, 3 falhas).
2. Sandbox: traçar M, ver Dino convidar → traço → Dino comemorar.
3. Forçar 3 falhas seguidas → ouvir fala protetiva.
4. Tentar traçar **durante** a fala → nada acontece (esperado).
5. Verificar variação de fala em 5 invocações sucessivas.

## Rastreabilidade pedagógica

Sem este wrapper, o canal auditivo e o canal cinestésico podem se atropelar — quebrando a integração de [[aprendizagem-multissensorial]] (Pinto, Cap 9) e podendo introduzir frustração caso a criança traçe enquanto o Dino ainda fala. [[autoestima-alfabetizacao]] requer que o feedback sonoro siga regras de proteção; este componente as materializa.

## Riscos

- Se ElevenLabs falhar (rede ruim), tracer pode ficar travado em `waiting-invite`. Mitigação: timeout (~5s) que aplica fallback Web Speech ou avança silenciosamente para `tracing`.
- Cancelamento do TTS no meio (criança apertou "voltar") precisa limpar estado. Adicionar `useEffect` de cleanup.
