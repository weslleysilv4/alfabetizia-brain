---
tipo: spec
titulo: RhymeGame — minijogo de rimas (nível intrassilábico)
id: SPEC-15
dominio: engenharia
status: pendente
estimativa: M
prioridade: media
criado: 2026-06-13
atualizado: 2026-06-13
adr_pai: ["[[fluxo-apresentacao-modo-jogos-de-som]]"]
conceitos: ["[[consciencia-fonologica]]", "[[habilidades-metalinguisticas]]"]
depends_on: ["[[spec-sound-games-mae]]", "[[spec-corpus-palavras-real]]"]
tags: [spec, refactor, sound-game, rima, modo-som, mvp]
aliases: [SPEC-15]
---

# SPEC-15 — RhymeGame (rimas, nível intrassilábico)

## Contexto

Primeiro dos 3 minijogos da [[fluxo-apresentacao-modo-jogos-de-som]]. Trabalha consciência intrassilábica via rima — habilidade preditora de alfabetização. Implementa a habilidade EI03EF02 da BNCC ("rimas, aliterações, ritmos").

## Objetivo

Minijogo em que Dino apresenta uma palavra-âncora e a criança escolhe entre 3-4 imagens aquela cujo nome rima com a âncora. Sem letras visíveis (somente imagens + áudio).

## Escopo

### Dentro
- Componente `<RhymeGame turns={3} onTurnsDone={(stats) => …} />` em `src/components/games/RhymeGame.tsx`.
- Cada turno:
  1. Dino fala a palavra-âncora ("BOLA").
  2. Mostra 3 imagens em grid grande (≥256×256 cada), uma rima ("COLA"), duas não ("MESA", "PATO").
  3. Criança toca uma imagem.
  4. Acerto: Dino comemora, imagem brilha verde, próximo turno.
  5. Erro: Dino fala "Escuta de novo…", repete a palavra-âncora, criança tenta novamente. Sem punição.
- Banco de turnos: pré-curado em `src/data/rhymeGameTurns.ts` (lista de `{ anchor, options, correctIndex }`). MVP: ≥15 turnos disponíveis para variar entre sessões.
- Embaralhamento da posição da imagem correta entre 3 alternativas.
- Stats acumuladas: `{ turnsCompleted, firstTryAcerto, totalAttempts }`.
- Layout via `MiniGameShell` da [[spec-sound-games-mae]].

### Fora
- Gerar/curar imagens — vem de [[spec-pipeline-geracao-imagens]] / [[spec-corpus-palavras-real]].
- Telemetria — [[spec-telemetria-cliente]].

## Critérios de aceitação

- [ ] Componente exportado.
- [ ] 3 turnos por sessão, com palavras-âncora diferentes entre sessões.
- [ ] Imagens carregam de `public/assets/words/`.
- [ ] Hit target das imagens ≥256dp.
- [ ] Acerto na primeira tentativa: comemoração visual + sonora.
- [ ] Erro: Dino encoraja sem julgar; criança pode tentar até acertar.
- [ ] `onTurnsDone` chamado uma vez ao final, com stats.
- [ ] Testes unitários: stub do banco de turnos, simular cliques, verificar transições.
- [ ] Acessibilidade: aria-label em cada imagem com o nome da palavra.

## Arquivos

### Novos
- `fontes/codigo/alfabetizIA-code/src/components/games/RhymeGame.tsx`
- `fontes/codigo/alfabetizIA-code/src/components/games/__tests__/RhymeGame.test.tsx`
- `fontes/codigo/alfabetizIA-code/src/data/rhymeGameTurns.ts`

## Dependências (specs precedentes)
- [[spec-sound-games-mae]] — wrapper / Dino comum.
- [[spec-corpus-palavras-real]] — imagens disponíveis no corpus.

## Plano de verificação

1. `npm test src/components/games/__tests__/RhymeGame.test.tsx` verde.
2. Sandbox: jogar 3 turnos, verificar variação de palavras e posições.
3. Testar com tap rápido em sucessão (não deve aceitar segundo toque enquanto fala anterior toca).
4. Em iPad real: imagens grandes confortáveis para tap; nenhum scroll/zoom.

## Rastreabilidade pedagógica

[[consciencia-fonologica]] nível intrassilábico é preditor de alfabetização (Wagner & Torgesen, citados em [[pdf-leitura-escrita-interdisciplinar]]). Implementa EI03EF02 da BNCC. Sem grafema, alinhado a [[maria-regina-maluf]] (Cap 5) e à faixa-alvo do modo (4–5 anos).

## Riscos

- Curadoria do banco de turnos: nem todas as palavras do corpus rimam entre si. Pode ser necessário expandir corpus específico para este jogo. Documentar em comentário.
- Criança pode aprender por exclusão (mesmas 3 imagens em ordem fixa) — embaralhamento + variação entre sessões mitigam.
