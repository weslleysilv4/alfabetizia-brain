---
tipo: spec
titulo: Hook useTouchSafe para prevenir scroll/zoom durante traçado
id: SPEC-03
dominio: engenharia
status: pendente
estimativa: S
prioridade: alta
criado: 2026-06-13
atualizado: 2026-06-13
adr_pai: ["[[interacao-tactil-tracado-pontilhado]]"]
conceitos: ["[[grafomotricidade]]"]
depends_on: []
tags: [spec, refactor, fundacao, touch, hook, tracado, mvp]
aliases: [SPEC-03]
---

# SPEC-03 — Hook `useTouchSafe` para prevenir scroll/zoom durante traçado

## Contexto

A [[interacao-tactil-tracado-pontilhado]] determinou que o componente de traçado precisa prevenir scroll/pan/zoom acidentais enquanto a criança traça. [[spec-viewport-touch-action|SPEC-01]] configura `touch-action: manipulation` global, mas o SVG do tracer precisa especificamente `touch-action: none` para capturar todos os gestos, e o documento ao redor precisa ignorar gestos durante o traço ativo.

## Objetivo

Encapsular toda a lógica defensiva de toque num hook React `useTouchSafe` que pode ser chamado por componentes que precisam capturar pointer ininterruptamente (LetterTracer, futuras animações interativas).

## Escopo

### Dentro
- Hook `useTouchSafe({ active: boolean, targetRef: RefObject<HTMLElement> })` que, enquanto `active=true`:
  - Aplica `touch-action: none` no targetRef.
  - Previne `gesturestart` / `gesturechange` / `gestureend` (Safari iOS).
  - Captura `pointerdown` com `setPointerCapture` para evitar perda de tracking.
  - Suprime `contextmenu` em pressão longa.
- Quando `active=false`, restaura comportamento padrão.
- Tipos TS completos.
- Limpeza completa de event listeners no unmount.

### Fora
- Implementar o LetterTracer em si — vira [[spec-letter-tracer-base]].
- Lógica de validação de stroke — vira [[spec-letter-tracer-validacao]].

## Critérios de aceitação

- [ ] Hook exportado de `src/hooks/useTouchSafe.ts`.
- [ ] Type-safe: aceita `RefObject<HTMLElement | SVGElement>`.
- [ ] Quando `active=true`, `touch-action` resolve para `none` no target.
- [ ] Quando `active=true`, `gesturestart` é suprimido (não dispara handler default).
- [ ] Pointer capture aplicado em `pointerdown` para id único.
- [ ] Testes unitários com `@testing-library/react`: ativar/desativar hook, verificar attribute change, verificar event listener attach/detach.
- [ ] Documentação inline JSDoc com exemplo de uso.
- [ ] Sem dependências externas além de React.

## Arquivos

### Novos
- `fontes/codigo/alfabetizIA-code/src/hooks/useTouchSafe.ts`
- `fontes/codigo/alfabetizIA-code/src/hooks/__tests__/useTouchSafe.test.ts`

## Dependências (specs precedentes)
Nenhuma.

## Plano de verificação

1. `npm test src/hooks/__tests__/useTouchSafe.test.ts` — todos verdes.
2. Criar `src/pages/__sandbox__/TouchSafePlayground.tsx` (temporário, removido depois) com um `<div>` que aplica o hook; tentar fazer pinch zoom em DevTools tablet emulado — deve ser bloqueado dentro do div.
3. No iPad real, fazer pinch dentro vs fora do div — comportamento diferenciado confirmado.
4. Verificar via DevTools que ao desmontar o componente, listeners são removidos (não há vazamento).

## Rastreabilidade pedagógica

[[grafomotricidade]] requer que o canal cinestésico seja **ininterrupto** — qualquer gesto interpretado como zoom ou scroll quebra o ciclo visual-motor-proprioceptivo que [[web-vandermeer-2024-eeg-handwriting-tablet|Van der Meer (2024)]] mostrou ser a base neural do benefício do handwriting. `useTouchSafe` materializa essa proteção.

## Riscos

- Safari iOS é notoriamente teimoso com `touch-action` em SVG nested — testar especificamente em iPad real, não apenas em emulador.
- `setPointerCapture` em iOS pode falhar silenciosamente em alguns cenários — logar warning se capture falhar.
