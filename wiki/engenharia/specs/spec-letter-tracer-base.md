---
tipo: spec
titulo: LetterTracer base (renderização SVG + captura de pointer)
id: SPEC-04
dominio: engenharia
status: pendente
estimativa: M
prioridade: alta
criado: 2026-06-13
atualizado: 2026-06-13
adr_pai: ["[[interacao-tactil-tracado-pontilhado]]"]
conceitos: ["[[grafomotricidade]]", "[[aprendizagem-multissensorial]]", "[[principio-alfabetico]]"]
depends_on: ["[[spec-design-system-tokens]]", "[[spec-use-touch-safe]]"]
tags: [spec, refactor, letter-tracer, svg, pointer-events, mvp, caminho-critico]
aliases: [SPEC-04]
---

# SPEC-04 — LetterTracer base (renderização SVG + captura de pointer)

## Contexto

Componente **central** do MVP. A [[interacao-tactil-tracado-pontilhado]] define a arquitetura: SVG nativo + `PointerEvent` API + validação por proximidade. Esta spec entrega a **camada base**: renderizar grafema pontilhado, capturar trajetória do usuário, expor stroke bruto. Validação e feedback visual vêm em [[spec-letter-tracer-validacao]] e [[spec-letter-tracer-feedback-visual]].

Faz parte do **caminho crítico** do refactor.

## Objetivo

Componente React `LetterTracer` que renderiza um grafema como path SVG pontilhado e captura a trajetória do toque/caneta como série de pontos `{x, y, t, pressure?, pointerType}`, sem ainda validar ou colorir.

## Escopo

### Dentro
- Componente `LetterTracer.tsx` com API:
  ```ts
  type LetterTracerProps = {
    grapheme: string;           // ex: "M"
    pathData: string;           // SVG path d
    width?: number;             // default 400
    height?: number;            // default 400
    onStroke?: (samples: StrokeSample[]) => void;  // chamado a cada move
    onStrokeEnd?: (samples: StrokeSample[]) => void;
    active: boolean;            // habilita captura
  };
  type StrokeSample = {
    x: number; y: number; t: number;
    pressure?: number;
    pointerType: 'mouse' | 'pen' | 'touch';
  };
  ```
- Renderiza:
  - `<svg viewBox="0 0 100 100">` (coordenadas normalizadas).
  - Path do gabarito em `stroke-dasharray` cinza claro (tokens do design system).
  - Path do usuário (inicialmente vazio) que cresce conforme samples.
- Captura `pointerdown`, `pointermove`, `pointerup` (e `pointercancel`).
- Usa [[spec-use-touch-safe|`useTouchSafe`]] internamente com `active`.
- Normaliza coordenadas: amostras são salvas em espaço do `viewBox` (não pixels da tela).

### Fora
- Validação de acurácia — [[spec-letter-tracer-validacao]].
- Coloração progressiva por proximidade — [[spec-letter-tracer-feedback-visual]].
- Fala do Dino integrada — [[spec-letter-tracer-narration]].
- Catálogo de paths — [[spec-corpus-svg-paths]] (mas este componente deve aceitar qualquer `pathData`).

## Critérios de aceitação

- [ ] Componente exportado de `src/components/student/LetterTracer.tsx` com tipos completos.
- [ ] Renderiza grafema "M" com paths fornecido manualmente (teste smoke).
- [ ] Em pointerdown + pointermove, `onStroke` é chamado com array crescente.
- [ ] Em pointerup, `onStrokeEnd` é chamado com array final.
- [ ] Amostras em viewBox space (x e y entre 0 e 100, não pixels).
- [ ] Funciona com mouse, dedo (touch) e caneta (pen) — `pointerType` reflete corretamente.
- [ ] Multi-touch é ignorado (só o primeiro `pointerId` é seguido).
- [ ] `active=false` desativa captura e libera scroll.
- [ ] Sem dependências de libs de drawing externas.
- [ ] Testes unitários: simular sequência de PointerEvents, verificar samples capturados.

## Arquivos

### Novos
- `fontes/codigo/alfabetizIA-code/src/components/student/LetterTracer.tsx`
- `fontes/codigo/alfabetizIA-code/src/components/student/__tests__/LetterTracer.test.tsx`
- `fontes/codigo/alfabetizIA-code/src/types/tracing.ts` (StrokeSample, TraceResult)

## Dependências (specs precedentes)
- [[spec-design-system-tokens]] — tokens de cor para o path pontilhado.
- [[spec-use-touch-safe]] — hook que o componente consome internamente.

## Plano de verificação

1. `npm test src/components/student/__tests__/LetterTracer.test.tsx` — todos verdes.
2. Sandbox temporário `src/pages/__sandbox__/TracerPlayground.tsx` rendering LetterTracer com path "M" hardcoded.
3. Em DevTools tablet (iPad Air paisagem): mouse-drag emulando dedo → ver linha sendo desenhada.
4. No iPad real (rede local): touch-drag funciona; nenhum scroll/zoom acidental.
5. Apple Pencil em iPad com suporte: `pointerType: 'pen'` capturado corretamente.
6. Logar samples no console e verificar coordenadas em [0, 100].

## Rastreabilidade pedagógica

LetterTracer materializa o **canal cinestésico** da [[aprendizagem-multissensorial]] em tablet, validado por [[web-vandermeer-2024-eeg-handwriting-tablet|Van der Meer (2024)]] como neuralmente equivalente a caneta tradicional. Ao integrar com o restante do MVP, conecta o som ([[feedback-de-voz-incentivo]]) e a imagem (objeto) na tríade da [[associacao-fonema-grafema-objeto]].

## Riscos

- `pointercancel` no iOS pode disparar inesperadamente (interrupção por notificação, multitarefa) — tratar como `pointerup` com flag `cancelled`.
- Pressure (`PointerEvent.pressure`) não é suportado em todos os dispositivos. Spec não exige uso ativo, apenas captura quando disponível.
- Re-renders do React durante stroke podem perder samples. Mitigação: usar `useRef` para acumular, `requestAnimationFrame` para flush para state.
