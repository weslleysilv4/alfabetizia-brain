---
tipo: spec
titulo: Acessibilidade — silenciar Dino, alto contraste, redução de movimento
id: SPEC-22
dominio: engenharia
status: pendente
estimativa: M
prioridade: media
criado: 2026-06-13
atualizado: 2026-06-13
adr_pai: ["[[interface-infantil-toque-tipografia]]", "[[feedback-de-voz-incentivo]]"]
conceitos: ["[[amplitude-visuoatencional]]"]
depends_on: ["[[spec-design-system-tokens]]"]
tags: [spec, refactor, a11y, acessibilidade, polimento, mvp]
aliases: [SPEC-22]
---

# SPEC-22 — Acessibilidade

## Contexto

A [[interface-infantil-toque-tipografia]] já especifica contrastes WCAG AAA por padrão. Esta spec adiciona **opções de acessibilidade adicionais** para casos: criança com hipersensibilidade auditiva (silenciar Dino), contexto de baixa visão (alto contraste), criança com sensibilidade vestibular (`prefers-reduced-motion`). Também garante compatibilidade com leitores de tela onde fizer sentido (responsável navegando o app).

## Objetivo

Adicionar 3 opções de acessibilidade controláveis: silenciar Dino, alto contraste, reduzir animações; persistir preferências no `studentStore`; respeitar `prefers-reduced-motion` do SO.

## Escopo

### Dentro
- Página/modal de configurações de acessibilidade acessível pelo cabeçalho do app (ícone discreto, mas visível para responsável).
- Toggles:
  - **Silenciar Dino** (toda fala TTS é suprimida; legendas textuais aparecem como substituto).
  - **Alto contraste** (tema com fundo preto / texto branco; mantém estrutura de tokens, mas troca paleta).
  - **Reduzir animações** (animação de sucesso vira mudança instantânea; transições suavizadas).
- Persistir em `studentStore.accessibility` + sincronizar com `prefers-reduced-motion` na primeira carga.
- Aplicar globalmente via classe no `<html>` (`class="hc"`, `class="reduced-motion"`, `class="muted"`).
- Tokens do design system devem ter variante para alto contraste (CSS vars condicionais).
- Quando Dino silenciado: exibir balão de fala com texto da narração que estaria sendo dita.

### Fora
- Acessibilidade para crianças cegas (totalmente diferente, fora do escopo do MVP).
- Tradução para outros idiomas.
- Modo "tutor" (controle parental) — outro polimento futuro.

## Critérios de aceitação

- [ ] Modal/página de acessibilidade abrível.
- [ ] Toggles funcionam e persistem entre sessões.
- [ ] Alto contraste muda paleta sem quebrar layout (verificar todas as páginas: home, modo, traçar, jogos).
- [ ] Reduzir animações remove transições e usa instantâneo.
- [ ] Dino silenciado: balão de texto aparece como substituto sincronizado (timing da fala original respeitado).
- [ ] `prefers-reduced-motion` do OS é detectado e aplicado por default na primeira carga.
- [ ] Lighthouse Accessibility: ≥95 em todas as rotas.
- [ ] axe-core sem violações de severidade alta.

## Arquivos

### Novos
- `fontes/codigo/alfabetizIA-code/src/pages/Accessibility.tsx` (modal ou rota `/configuracoes/acessibilidade`)
- `fontes/codigo/alfabetizIA-code/src/components/SpeechBubble.tsx` (legenda visual da fala do Dino)
- `fontes/codigo/alfabetizIA-code/src/styles/high-contrast.css` (paleta alternativa)

### Modificados
- `fontes/codigo/alfabetizIA-code/src/stores/studentStore.ts` (campo `accessibility`)
- `fontes/codigo/alfabetizIA-code/src/contexts/NarrationContext.tsx` (suprimir TTS se muted; emitir transcript para SpeechBubble)
- `fontes/codigo/alfabetizIA-code/src/index.css` (classes globais)
- `fontes/codigo/alfabetizIA-code/tailwind.config.ts` (variantes de cor para `.hc`)

## Dependências (specs precedentes)
- [[spec-design-system-tokens]] — variantes de cor consumem os tokens.

## Plano de verificação

1. Toggle "Silenciar Dino" → fluxos seguem funcionando; balões de texto aparecem.
2. Toggle "Alto contraste" → verificar em cada rota; contraste medido com DevTools.
3. Toggle "Reduzir animações" → animação de sucesso vira instantâneo.
4. Mudar `prefers-reduced-motion` no DevTools (Settings → Rendering) → app aplica automaticamente.
5. Lighthouse + axe-core em cada rota principal.
6. Validar com leitor de tela em desktop (NVDA, VoiceOver) que botões de configuração têm rótulo claro.

## Rastreabilidade pedagógica

[[amplitude-visuoatencional]] varia entre crianças; alto contraste apoia subgrupos com baixa visão. Silenciar Dino apoia crianças hipersensíveis sem abandonar o app. Mantém alcance amplo da hipótese da Parte I.

## Riscos

- Alto contraste pode quebrar nuances visuais do LetterTracer (feedback de cor verde/amarelo/vermelho). Mitigação: testar e ajustar cores em modo HC; talvez usar padrões de hachura SVG como secondary signal.
- Balão de texto pode ser largo para crianças não-leitoras. Aceitar que se o adulto silenciou, ele provavelmente lê para a criança.
