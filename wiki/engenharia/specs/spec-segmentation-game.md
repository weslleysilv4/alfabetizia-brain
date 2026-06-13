---
tipo: spec
titulo: SegmentationGame — minijogo de segmentação silábica
id: SPEC-17
dominio: engenharia
status: pendente
estimativa: M
prioridade: media
criado: 2026-06-13
atualizado: 2026-06-13
adr_pai: ["[[fluxo-apresentacao-modo-jogos-de-som]]"]
conceitos: ["[[consciencia-fonologica]]", "[[memoria-de-trabalho]]"]
depends_on: ["[[spec-sound-games-mae]]", "[[spec-corpus-palavras-real]]"]
tags: [spec, refactor, sound-game, segmentacao, silaba, modo-som, mvp]
aliases: [SPEC-17]
---

# SPEC-17 — SegmentationGame (segmentação silábica)

## Contexto

Segundo minijogo da [[fluxo-apresentacao-modo-jogos-de-som]]. Trabalha consciência silábica via segmentação — a criança ouve uma palavra e toca um botão por sílaba ("BO-LA" = 2 toques).

## Objetivo

Minijogo em que Dino fala uma palavra (com pausa entre sílabas se possível); criança toca um botão grande "📣" uma vez por sílaba; após N toques, sistema valida se bate com o número correto.

## Escopo

### Dentro
- Componente `<SegmentationGame turns={3} onTurnsDone={...} />` em `src/components/games/`.
- Cada turno:
  1. Dino fala a palavra inteira ("BOLA").
  2. Aparece imagem da palavra (reforço da tríade) + botão central grande ("📣") + contador visual de toques (0 → N).
  3. Criança toca o botão; cada toque incrementa o contador e cria um círculo visual emergente ao lado.
  4. Após pausa de ~1s sem toque, sistema valida: número de toques == número de sílabas → acerto.
  5. Acerto/erro com mesmo padrão.
- Banco em `src/data/segmentationGameTurns.ts` com palavras de 1 a 3 sílabas (MVP).
- Visual sutil: círculos representando sílabas crescem ao lado do botão; criança vê o que produziu.

### Fora
- Avaliação fonêmica fina — não é objetivo deste jogo.

## Critérios de aceitação

- [ ] Componente exportado.
- [ ] 3 turnos com palavras de comprimento variável.
- [ ] Botão de toque ≥128dp (alvo extra-grande, único centro de atenção).
- [ ] Cada toque produz feedback visual + sonoro (clique suave).
- [ ] Validação após 1s sem novo toque.
- [ ] Acerto: Dino comemora + círculos brilham.
- [ ] Erro: Dino diz "Vamos ouvir de novo" e reinicia o turno (contador zera).
- [ ] `onTurnsDone(stats)` ao final.
- [ ] Testes unitários.

## Arquivos

### Novos
- `fontes/codigo/alfabetizIA-code/src/components/games/SegmentationGame.tsx`
- `fontes/codigo/alfabetizIA-code/src/components/games/__tests__/SegmentationGame.test.tsx`
- `fontes/codigo/alfabetizIA-code/src/data/segmentationGameTurns.ts`

## Dependências (specs precedentes)
- [[spec-sound-games-mae]]
- [[spec-corpus-palavras-real]]

## Plano de verificação

1. Testes unitários verdes.
2. Sandbox: jogar 3 turnos. Tocar o número certo → acerto. Tocar de menos ou de mais → erro com retomada.
3. iPad: botão central confortável para criança; toque generoso evita falsos positivos.
4. Captura GIF para revisão pedagógica.

## Rastreabilidade pedagógica

Segmentação silábica é nível básico de [[consciencia-fonologica]], abundantemente documentada no [[pdf-leitura-escrita-interdisciplinar]]. Trabalha [[memoria-de-trabalho]] (segurar a palavra na mente enquanto segmenta — Baddeley/Cap 9).

## Riscos

- Crianças podem tocar rítmico independente do conteúdo (esperar 1s pode ajudar a desencorajar). Acompanhar na pesquisa-piloto.
- Sílabas em PT-BR têm fronteiras intuitivas para criança nativa, mas casos com hiato (ex: "BA-LE-I-A" vs "BA-LEI-A") podem confundir. Banco de turnos deve evitar palavras ambíguas.
