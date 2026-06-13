---
tipo: spec
titulo: Validação de traço por proximidade ao gabarito
id: SPEC-05
dominio: engenharia
status: pendente
estimativa: M
prioridade: alta
criado: 2026-06-13
atualizado: 2026-06-13
adr_pai: ["[[interacao-tactil-tracado-pontilhado]]"]
conceitos: ["[[grafomotricidade]]", "[[principio-alfabetico]]"]
depends_on: ["[[spec-letter-tracer-base]]"]
tags: [spec, refactor, letter-tracer, validacao, algoritmo, mvp, caminho-critico]
aliases: [SPEC-05]
---

# SPEC-05 — Validação de traço por proximidade ao gabarito

## Contexto

[[spec-letter-tracer-base|SPEC-04]] entrega captura bruta do stroke. Esta spec adiciona o **algoritmo de validação**: dado o stroke da criança e o path do gabarito, computar uma acurácia normalizada em [0, 1] e expor o resultado.

A [[interacao-tactil-tracado-pontilhado]] define a abordagem: amostragem do path do gabarito em N pontos, distância euclidiana mínima do usuário a cada ponto, acurácia = 1 - média/tolerância. Tolerância configurável por `pointerType` (caneta mais estrita, dedo mais permissiva).

Caminho crítico.

## Objetivo

Função pura `validateStroke(samples, gabarito, tolerance)` que retorna um `TraceResult` com acurácia, tempo, pointer type, e mapa por-segmento (input para [[spec-letter-tracer-feedback-visual|feedback visual]]).

## Escopo

### Dentro
- Função pura em `src/utils/traceValidation.ts`:
  ```ts
  function validateStroke(
    userSamples: StrokeSample[],
    gabarito: { samples: Point[] /* ~100 pts pré-amostrados */ },
    options: {
      toleranceMm: number;     // 5 para caneta, 8 para dedo
      viewBoxSize: number;     // 100 (default)
      physicalSizeMm: number;  // tamanho real do SVG na tela
    }
  ): TraceResult;
  
  type TraceResult = {
    accuracy: number;        // 0..1
    timeMs: number;
    pointerType: 'mouse' | 'pen' | 'touch';
    perSampleDistance: number[];  // para feedback visual
    cleared: boolean;        // accuracy >= 0.7 default
  };
  ```
- Algoritmo:
  1. Para cada sample do usuário, encontrar ponto do gabarito mais próximo (distância euclidiana em viewBox space).
  2. Converter distância para mm físicos via `physicalSizeMm / viewBoxSize`.
  3. Normalizar: `normalized = min(1, distanceMm / toleranceMm)`.
  4. `accuracy = 1 - mean(normalized)`.
  5. `cleared = accuracy >= 0.7`.
- Integrar com LetterTracer: chamar `validateStroke` em `onStrokeEnd`, emitir `onComplete(result)`.
- Configuração de tolerância vem do `pointerType` (default mapeado).

### Fora
- Validação de **ordem/direção** de stroke (literatura clínica em handwriting valoriza, mas MVP aceita só espacial).
- Múltiplos strokes para uma única letra (M tem 3 strokes naturalmente) — MVP trata como um único path contínuo.
- Coloração visual — [[spec-letter-tracer-feedback-visual]].
- Persistência do resultado — outro spec (telemetria).

## Critérios de aceitação

- [ ] `validateStroke` é função pura (sem side effects, sem React).
- [ ] Stroke perfeito sobre o gabarito retorna `accuracy >= 0.95`.
- [ ] Stroke a 10mm de distância retorna `accuracy < 0.5` (tolerância 8mm dedo).
- [ ] `pointerType: 'pen'` aplica tolerância default 5mm; `'touch'` aplica 8mm.
- [ ] `cleared = true` quando `accuracy >= 0.7` (configurável).
- [ ] Testes unitários cobrem: stroke perfeito, stroke deslocado, stroke vazio (retorna 0), stroke fora do canvas (retorna 0).
- [ ] LetterTracer emite `onComplete(result)` em pointerup.
- [ ] Performance: ~100 samples × ~100 pontos gabarito completa em <16ms em hardware típico.

## Arquivos

### Novos
- `fontes/codigo/alfabetizIA-code/src/utils/traceValidation.ts`
- `fontes/codigo/alfabetizIA-code/src/utils/__tests__/traceValidation.test.ts`

### Modificados
- `fontes/codigo/alfabetizIA-code/src/components/student/LetterTracer.tsx` (adicionar prop `onComplete` e chamar `validateStroke`).
- `fontes/codigo/alfabetizIA-code/src/types/tracing.ts` (adicionar `TraceResult`).

## Dependências (specs precedentes)
- [[spec-letter-tracer-base]] — fornece o stroke bruto que esta spec valida.

## Plano de verificação

1. Testes unitários com casos sintéticos (path reto vertical; user sample exatamente sobre o path; user sample deslocado X mm).
2. Sandbox da SPEC-04 estendido para mostrar `accuracy` calculada em tela.
3. Em iPad: traçar M perfeito → ver accuracy ≥0.9; traçar próximo mas torto → ver accuracy ~0.7; traçar longe → accuracy <0.5.
4. Benchmark: chamar `validateStroke` 1000× e medir tempo médio — deve ser <16ms por chamada.

## Rastreabilidade pedagógica

A acurácia é o sinal primário de progresso em [[grafomotricidade]]. Crucial: este algoritmo **não pune** — apenas mede. A política de "3 tentativas com encorajamento" da [[fluxo-apresentacao-palavra-modo-tracar]] e [[feedback-de-voz-incentivo]] consome o resultado mas decide o que fazer com ele (que é proteger [[autoestima-alfabetizacao]]).

## Riscos

- Validação por proximidade ignora **direção** — criança pode traçar M de baixo para cima e passar. Aceito no MVP, registrado para revisão futura na ADR.
- Tolerância 8mm para dedo pode ser permissiva demais para letras pequenas (E vs F). Calibrar empiricamente após primeira sessão com criança-piloto.
- Performance pode degradar com paths complexos (dígrafos compostos) — não estão no MVP, mas registrar limite.
