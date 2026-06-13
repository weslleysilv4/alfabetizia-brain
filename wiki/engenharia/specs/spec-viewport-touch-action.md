---
tipo: spec
titulo: Viewport e touch-action para tablet
id: SPEC-01
dominio: engenharia
status: pendente
estimativa: S
prioridade: alta
criado: 2026-06-13
atualizado: 2026-06-13
adr_pai: ["[[dispositivo-alvo-tablet-touch]]"]
conceitos: ["[[grafomotricidade]]", "[[amplitude-visuoatencional]]"]
depends_on: []
tags: [spec, refactor, fundacao, touch, viewport, mvp]
aliases: [SPEC-01]
---

# SPEC-01 — Viewport e touch-action para tablet

## Contexto

Primeira etapa da subfase 2.1 (Fundação touch). A [[dispositivo-alvo-tablet-touch]] fixou tablet como dispositivo primário em orientação paisagem. O `index.html` atual usa viewport padrão (gerado pelo Vite), sem prevenção de zoom acidental nem `touch-action` configurado — o que permite scroll e zoom acidentais durante traçado.

## Objetivo

Configurar o HTML e o build para que o app se comporte como aplicativo nativo em tablet: viewport fixo, sem zoom por pinch, sem scroll vertical acidental, com `touch-action: manipulation` como padrão global.

## Escopo

### Dentro
- Ajustar `<meta name="viewport">` para escala fixa, com `viewport-fit=cover` e `user-scalable=no`.
- Adicionar `touch-action: manipulation` como padrão global no `<body>` via CSS base.
- Configurar `<meta name="apple-mobile-web-app-capable">` e `<meta name="mobile-web-app-capable">` para comportamento "instalável".
- Adicionar `theme-color` alinhado à paleta do design system.
- Revisar `vite.config.ts` quanto a chunks e PWA básico (sem ativar PWA — apenas garantir que o server roda em tablets via rede).

### Fora (explicitamente não-objetivos)
- Implementar PWA completa (manifest, service worker) — vira [[spec-pwa-cache]].
- Definir tokens visuais (cores, tipografia) — vira [[spec-design-system-tokens]].
- Prevenir scroll durante traçado especificamente — vira [[spec-use-touch-safe]].

## Critérios de aceitação

- [ ] `index.html` tem `<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">`.
- [ ] `body` em `src/index.css` aplica `touch-action: manipulation` por padrão.
- [ ] Em um iPad/tablet real (ou Chrome DevTools modo tablet 1024×768), pinch zoom é bloqueado.
- [ ] Double-tap-to-zoom é bloqueado.
- [ ] Conteúdo se ajusta sem rolagem horizontal em orientação paisagem (768–1366 lados curtos).
- [ ] Toque em botões responde em ≤100ms (sem o delay legado de 300ms do clique móvel).
- [ ] `npm run build` permanece limpo, sem warnings novos.

## Arquivos

### Modificados
- `fontes/codigo/alfabetizIA-code/index.html`
- `fontes/codigo/alfabetizIA-code/src/index.css`
- `fontes/codigo/alfabetizIA-code/vite.config.ts` (mínimas revisões; possivelmente nenhuma)

## Dependências (specs precedentes)
Nenhuma — task de fundação.

## Plano de verificação

1. `cd fontes/codigo/alfabetizIA-code && npm run dev` — abrir em Chrome DevTools modo dispositivo "iPad Air" (paisagem).
2. Verificar via DevTools que `touch-action` resolve para `manipulation` no body.
3. Tentar pinch zoom no trackpad emulado — não deve responder.
4. Abrir no navegador do iPad real conectado à mesma rede: validar com toque real.
5. Capturar screenshot via MCP browser (`mcp__claude-in-chrome__navigate` + `gif_creator`) confirmando o app preenche a tela em paisagem.
6. Rodar `npm run build` — sem erros nem warnings novos.

## Rastreabilidade pedagógica

A [[problematica]] depende de **engajamento sustentado** numa interface que não compete pela atenção. Scroll acidental ou zoom durante uma sessão de criança de 4–6 anos quebra a sequência didática orquestrada pelo Dino (ver [[fluxo-apresentacao-palavra-modo-tracar]]). Esta spec garante a base física para que [[amplitude-visuoatencional]] não seja invadida por gestos não-intencionais.

## Riscos

- `user-scalable=no` pode ser revertido por navegadores em modos de acessibilidade. Não há mitigação direta no app — documentar como limitação conhecida.
- iOS Safari pode aplicar overscroll bounce mesmo com `touch-action`. Caso afete, adicionar `overscroll-behavior: none` no body como follow-up.
