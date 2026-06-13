---
tipo: spec
titulo: Tela mãe SoundGames + roteamento entre minijogos
id: SPEC-14
dominio: engenharia
status: pendente
estimativa: S
prioridade: media
criado: 2026-06-13
atualizado: 2026-06-13
adr_pai: ["[[fluxo-apresentacao-modo-jogos-de-som]]"]
conceitos: ["[[consciencia-fonologica]]", "[[motivacao-leitora]]"]
depends_on: ["[[spec-rotas-app]]"]
tags: [spec, refactor, sound-games, navegacao, modo-som, mvp]
aliases: [SPEC-14]
---

# SPEC-14 — Tela mãe SoundGames + roteamento

## Contexto

A [[fluxo-apresentacao-modo-jogos-de-som]] define 3 minijogos para o modo som: Rimas, Som Inicial, Segmentação. Esta spec entrega o **container** que os roteia, exibe Dino comum entre eles, e gerencia a sessão (sequência de turnos, transições). Os minijogos individuais vêm em [[spec-rhyme-game]], [[spec-initial-phoneme-game]], [[spec-segmentation-game]].

## Objetivo

Página `SoundGames` que abre com Dino, sequencia os três minijogos (RhymeGame → SegmentationGame → InitialPhonemeGame) com transições suaves e celebração final.

## Escopo

### Dentro
- `src/pages/SoundGames.tsx` (substitui o esqueleto da [[spec-rotas-app]]).
- Estados:
  1. `welcome` — Dino fala "Oi! Vamos brincar com sons?"
  2. `playing-rhyme` — embed RhymeGame com 3 turnos.
  3. `playing-segmentation` — SegmentationGame, 3 turnos.
  4. `playing-initial-phoneme` — InitialPhonemeGame, 3 turnos.
  5. `celebrate` — Dino comemora; mostra resumo (estrelas/visual de progresso); botão "Brincar mais" volta a `welcome`.
- Cada minijogo recebe `onTurnsDone(stats)` e a página avança ao próximo.
- Layout uniforme: Dino fixo em canto, área central para minijogo.
- Botão "descansar" sempre visível (mesmo padrão do modo traçar).

### Fora
- Implementação dos 3 minijogos (specs 15, 16, 17).
- Critério para transitar do modo som ao modo traçar (faz parte do `studentStore`, [[spec-perfil-aluno-store]]).
- Telemetria — [[spec-telemetria-cliente]].

## Critérios de aceitação

- [ ] `SoundGames.tsx` renderiza na rota `/jogos-de-som`.
- [ ] Sequência dos 3 minijogos completa sem erros (mesmo com stubs nos próprios minijogos).
- [ ] Dino narra welcome e celebração; transições suaves entre minijogos.
- [ ] Botão "descansar" sai do fluxo voltando para `/modo` ou home.
- [ ] Performance: nenhum jank entre transições.

## Arquivos

### Modificados
- `fontes/codigo/alfabetizIA-code/src/pages/SoundGames.tsx` (substituir esqueleto)

### Novos
- `fontes/codigo/alfabetizIA-code/src/components/games/MiniGameShell.tsx` — layout comum (Dino + área central + botões).

## Dependências (specs precedentes)
- [[spec-rotas-app]] — rota e esqueleto já existem.

## Plano de verificação

1. `npm run dev` → `/jogos-de-som` → ver Dino + welcome → avança por minijogos (mesmo stubs) → celebração.
2. Reset entre sessões: voltar e entrar novamente reinicia welcome.
3. Botão "descansar" sai corretamente.

## Rastreabilidade pedagógica

Container que serve a [[consciencia-fonologica]] sem grafema, alinhado a [[fluxo-apresentacao-modo-jogos-de-som]] (3 níveis: rima → segmentação → fonema inicial), respeitando [[motivacao-leitora]] (narrativa lúdica do Dino entre minijogos).

## Riscos

- Ordem fixa pode cansar criança que prefere um minijogo. Mitigação futura: permitir embaralhamento. MVP fica linear.
