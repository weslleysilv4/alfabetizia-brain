---
tipo: spec
titulo: PWA + cache de assets (TTS, imagens, SVG paths)
id: SPEC-24
dominio: engenharia
status: pendente
estimativa: M
prioridade: baixa
criado: 2026-06-13
atualizado: 2026-06-13
adr_pai: ["[[dispositivo-alvo-tablet-touch]]"]
conceitos: []
depends_on: ["[[spec-corpus-palavras-real]]"]
tags: [spec, refactor, pwa, cache, performance, opcional, mvp]
aliases: [SPEC-24]
---

# SPEC-24 — PWA + cache de assets

## Contexto

Spec **opcional** de polimento. A [[dispositivo-alvo-tablet-touch]] menciona PWA como ganho de UX (instalável, funciona offline parcialmente). Cache reduz latência de áudio TTS (já cacheado em `localStorage`), imagens e SVG paths.

Esta spec é **última prioridade** — pode ser executada após Parte II se tempo escasso. Não bloqueia outras specs.

## Objetivo

Configurar Vite PWA plugin para gerar manifest + service worker que cacheia agressivamente assets estáticos (imagens, fontes, SVG paths) e respeita TTL adequado para áudios cacheados.

## Escopo

### Dentro
- Instalar `vite-plugin-pwa`.
- Configurar `vite.config.ts` com:
  - Manifest: nome, ícones, orientação `landscape`, `display: 'standalone'`, `theme_color` e `background_color` do design system.
  - Workbox precache: imagens em `public/assets/words/`, SVG paths bundled, fontes didáticas.
  - Runtime caching: chamadas para edge function do ElevenLabs com NetworkFirst (fallback cache) — só áudios curtos (<200KB).
- Ícones em múltiplos tamanhos (192px, 512px, 1024px maskable) em `public/icons/`.
- Estratégia: app shell precached, dados dinâmicos network-first.
- Suporte a "Adicionar à tela inicial" no iPad e Android.

### Fora
- Sync offline de telemetria (já há fila local em [[spec-telemetria-cliente]]).
- Push notifications (não aplicável ao caso).

## Critérios de aceitação

- [ ] App instalável no iPad (botão "Add to Home Screen" mostra ícone correto).
- [ ] App instalável no Android (banner de instalação aparece após critérios PWA).
- [ ] Ao reabrir offline, app shell carrega e mostra mensagem amigável "Sem internet — algumas funções podem não funcionar".
- [ ] Imagens já visitadas carregam de cache em re-visita (Network tab confirma).
- [ ] TTS cacheado: re-falar mesma frase usa cache (já funcionalidade atual + PWA reforça).
- [ ] Lighthouse PWA: score ≥90.
- [ ] Build não infla além de +50KB de SW.

## Arquivos

### Novos
- `fontes/codigo/alfabetizIA-code/public/manifest.webmanifest` (ou gerado pelo plugin)
- `fontes/codigo/alfabetizIA-code/public/icons/icon-192.png`
- `fontes/codigo/alfabetizIA-code/public/icons/icon-512.png`
- `fontes/codigo/alfabetizIA-code/public/icons/icon-maskable.png`

### Modificados
- `fontes/codigo/alfabetizIA-code/vite.config.ts`
- `fontes/codigo/alfabetizIA-code/index.html` (link manifest, theme-color)
- `fontes/codigo/alfabetizIA-code/package.json` (nova dependência `vite-plugin-pwa`)

## Dependências (specs precedentes)
- [[spec-corpus-palavras-real]] — imagens em `public/assets/words/` precisam existir para precaching fazer sentido.

## Plano de verificação

1. `npm run build && npm run preview` → app em modo prod local.
2. Chrome DevTools → Application → Manifest: validar.
3. DevTools → Application → Service Workers: SW registrado.
4. Offline mode (DevTools): app shell carrega.
5. Lighthouse PWA audit: ≥90.
6. iPad real: testar "Add to Home Screen" → ícone correto, abre em modo standalone.

## Rastreabilidade pedagógica

Indireta — PWA não tem rastreabilidade pedagógica direta, mas suporta o cenário onde família/escola não tem internet confiável durante uma sessão. Defende a sustentabilidade do uso do MVP em contexto real (pesquisa de campo).

## Riscos

- SW pode servir versões antigas se estratégia de update for muito conservadora. Mitigação: `skipWaiting: true` + `clientsClaim: true` + prompt "Nova versão disponível" para criança.
- Cache excessivo em dispositivos com pouco armazenamento. Mitigação: limitar precache a ~10MB (audit no build).
- iOS Safari tem suporte parcial a PWA — funcionalidades como push notification não funcionam, mas Add to Home Screen + cache offline funcionam.
