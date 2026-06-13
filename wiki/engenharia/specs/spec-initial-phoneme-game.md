---
tipo: spec
titulo: InitialPhonemeGame — minijogo de som inicial
id: SPEC-16
dominio: engenharia
status: pendente
estimativa: M
prioridade: media
criado: 2026-06-13
atualizado: 2026-06-13
adr_pai: ["[[fluxo-apresentacao-modo-jogos-de-som]]"]
conceitos: ["[[consciencia-fonologica]]", "[[principio-alfabetico]]"]
depends_on: ["[[spec-sound-games-mae]]", "[[spec-corpus-palavras-real]]"]
tags: [spec, refactor, sound-game, fonema-inicial, modo-som, mvp]
aliases: [SPEC-16]
---

# SPEC-16 — InitialPhonemeGame (som inicial)

## Contexto

Terceiro minijogo da [[fluxo-apresentacao-modo-jogos-de-som]] (mais abstrato dos 3). Trabalha consciência fonêmica emergente sem ainda introduzir grafema — a criança identifica o som inicial **comum** entre palavras.

## Objetivo

Minijogo em que Dino destaca o som inicial de uma palavra-âncora (alongando: "Aaaapple… começa com /a/") e a criança escolhe entre 3 imagens aquela cujo nome começa com o mesmo som.

## Escopo

### Dentro
- Componente `<InitialPhonemeGame turns={3} onTurnsDone={...} />` em `src/components/games/`.
- Cada turno:
  1. Dino fala a palavra-âncora alongando o som inicial ("Aaaaaágua… 'A'!").
  2. Mostra 3 imagens, uma cujo nome começa com o mesmo fonema, duas não.
  3. Criança toca → acerto/erro com o mesmo padrão do RhymeGame.
- Banco em `src/data/initialPhonemeGameTurns.ts` com ≥15 turnos cobrindo as vogais e consoantes do Bloco 1–3 da [[progressao-curricular-fonemas-palavras]].
- Áudio alongado dos fonemas iniciais precisa ser gerado/cacheado com qualidade — pode requerer pré-gravação (ver risco em [[feedback-de-voz-incentivo]]).
- Indicar visualmente o "som inicial" só por áudio — **sem grafema visível** (princípio do modo).

### Fora
- Implementar TTS de fonemas alongados — recursos de áudio já curados.
- Indicador grafêmico — proibido neste minijogo.

## Critérios de aceitação

- [ ] Componente exportado.
- [ ] 3 turnos por sessão; alternância de fonemas iniciais.
- [ ] Áudio alongado do som inicial é claro (validar com 2-3 adultos antes de testar com piloto).
- [ ] Nenhuma letra visível na tela durante o jogo.
- [ ] Mesmos padrões de acerto/erro/sem punição.
- [ ] `onTurnsDone(stats)` ao final.
- [ ] Testes unitários.
- [ ] Stats inclui `phonemicAwarenessScore` calculado (acertos primeira tentativa / total) — alimenta [[spec-perfil-aluno-store]].

## Arquivos

### Novos
- `fontes/codigo/alfabetizIA-code/src/components/games/InitialPhonemeGame.tsx`
- `fontes/codigo/alfabetizIA-code/src/components/games/__tests__/InitialPhonemeGame.test.tsx`
- `fontes/codigo/alfabetizIA-code/src/data/initialPhonemeGameTurns.ts`

## Dependências (specs precedentes)
- [[spec-sound-games-mae]]
- [[spec-corpus-palavras-real]]

## Plano de verificação

1. Testes unitários verdes.
2. Sandbox: ouvir o som alongado claramente; conferir que nenhuma letra aparece.
3. Validação adulta antes do piloto: 3 adultos identificam o som inicial corretamente em 10/10 turnos.
4. iPad real: latência de áudio aceitável.

## Rastreabilidade pedagógica

[[consciencia-fonologica]] fonêmica é o **preditor mais consistente** de alfabetização (Hulme et al. citados no livro 2022). Este minijogo trabalha exatamente isso, sem precipitar o grafema. Stats deste jogo alimentam o critério de prontidão para transição ao modo traçar (ver [[abordagem-didatica-dual-progressiva]]).

## Riscos

- TTS pode falhar em fonemas alongados (artefatos). Mitigação: pré-gravar profissionalmente os ~30 fonemas alongados de interesse, fallback a TTS se asset ausente.
- Criança pode acertar por exclusão. Mitigação: variação ampla + telemetria por turno revela padrões.
