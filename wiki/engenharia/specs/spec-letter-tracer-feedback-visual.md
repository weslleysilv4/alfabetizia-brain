---
tipo: spec
titulo: Feedback visual de stroke em tempo real (cor por segmento)
id: SPEC-06
dominio: engenharia
status: pendente
estimativa: S
prioridade: alta
criado: 2026-06-13
atualizado: 2026-06-13
adr_pai: ["[[interacao-tactil-tracado-pontilhado]]"]
conceitos: ["[[motivacao-leitora]]", "[[autoeficacia]]", "[[aprendizagem-multissensorial]]"]
depends_on: ["[[spec-letter-tracer-validacao]]"]
tags: [spec, refactor, letter-tracer, feedback-visual, mvp, caminho-critico]
aliases: [SPEC-06]
---

# SPEC-06 — Feedback visual de stroke em tempo real (cor por segmento)

## Contexto

[[spec-letter-tracer-base|SPEC-04]] captura stroke. [[spec-letter-tracer-validacao|SPEC-05]] valida. Esta spec **fecha o loop visual** — a criança vê em tempo real se está dentro ou fora do gabarito. A [[interacao-tactil-tracado-pontilhado]] determina: cor verde se próximo, amarelo intermediário, vermelho longe. Animação suave de conclusão ao acertar.

Caminho crítico.

## Objetivo

Renderizar o stroke do usuário com cor por segmento computada da proximidade ao gabarito (verde/amarelo/vermelho), atualizada em tempo real durante o pointermove, e animar uma "comemoração visual" curta ao concluir com `cleared=true`.

## Escopo

### Dentro
- A cada `pointermove`, calcular a distância do novo sample ao ponto mais próximo do gabarito (reusar lógica de [[spec-letter-tracer-validacao]] aplicada incrementalmente).
- Renderizar o stroke do usuário como **sequência de linhas curtas** (segmentos entre samples consecutivos), cada uma com `stroke` derivado da distância:
  - Distância < tolerância × 0.5 → `--kid-success` (verde)
  - Distância < tolerância × 1.0 → `--kid-warning` (amarelo)
  - Distância >= tolerância → `--kid-error` (vermelho, suave)
- Em `pointerup` com `cleared=true`: animação curta (≤600ms) com flash verde + scale 1.0 → 1.05 → 1.0 + som de sucesso (delegado para [[spec-letter-tracer-narration]]).
- Em `pointerup` com `cleared=false`: stroke fica visível em vermelho por ~800ms, depois desaparece (próxima tentativa começa limpa).
- Botão pequeno "tentar de novo" sempre visível depois de cada tentativa.

### Fora
- Som / fala do Dino — [[spec-letter-tracer-narration]].
- Avanço para próxima letra — [[spec-maquina-estados-tracar]].

## Critérios de aceitação

- [ ] Durante traço, segmentos coloridos refletem proximidade. Verificável visualmente.
- [ ] Pelo menos 3 níveis discretos de cor (verde/amarelo/vermelho), suaves não estridentes (tokens do design system).
- [ ] Animação de sucesso ≤600ms, respeita `prefers-reduced-motion`.
- [ ] Stroke falho desaparece após ~800ms sem ação do usuário.
- [ ] Botão "tentar de novo" reseta o canvas e prepara nova captura.
- [ ] Performance: zero jank perceptível em iPad de 4ª geração ou superior (>60fps durante move).
- [ ] Sem dependência de animação JS — usar CSS transitions / SVG `<animate>`.

## Arquivos

### Modificados
- `fontes/codigo/alfabetizIA-code/src/components/student/LetterTracer.tsx`

### Novos
- `fontes/codigo/alfabetizIA-code/src/components/student/LetterTracer.module.css` (animação de sucesso + transições)

## Dependências (specs precedentes)
- [[spec-letter-tracer-validacao]] — fornece a função de distância usada incrementalmente.

## Plano de verificação

1. Sandbox: traçar dentro do gabarito → ver verde uniforme.
2. Desviar gradualmente → ver transição verde → amarelo → vermelho ao longo do mesmo stroke.
3. Concluir com cleared → ver animação de sucesso.
4. Concluir com falha → ver stroke vermelho desaparecendo, botão "tentar de novo" pronto.
5. Ativar `prefers-reduced-motion` no DevTools → animação substituída por mudança instantânea de cor.
6. Em iPad: medir FPS via Safari Web Inspector. Acima de 60fps consistente.

## Rastreabilidade pedagógica

Feedback visual imediato sustenta [[motivacao-leitora]] (a criança vê seu progresso) e [[autoeficacia]] (sucesso visível reforça crença "eu consigo"). Cores **suaves** (não estridentes) evitam transformar o feedback em punição visual, alinhado à proteção de [[autoestima-alfabetizacao]] estabelecida pela [[fluxo-apresentacao-palavra-modo-tracar]].

## Riscos

- Mudar cor a cada move pode causar reflows. Mitigação: usar atributo `stroke` direto no `<line>` SVG (não classe CSS) para evitar style recalc.
- Cor vermelha mesmo "suave" pode ser interpretada como erro pela criança. Calibrar tom com Weslley antes de testar com piloto — opção: trocar vermelho por cinza neutro escuro como "fora do gabarito" não-julgador.
