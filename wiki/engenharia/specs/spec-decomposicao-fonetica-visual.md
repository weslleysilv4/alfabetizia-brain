---
tipo: spec
titulo: Decomposição fonética com destaque visual (highlight letra-a-letra)
id: SPEC-12
dominio: engenharia
status: pendente
estimativa: M
prioridade: alta
criado: 2026-06-13
atualizado: 2026-06-13
adr_pai: ["[[fluxo-apresentacao-palavra-modo-tracar]]"]
conceitos: ["[[principio-alfabetico]]", "[[associacao-fonema-grafema-objeto]]", "[[aprendizagem-multissensorial]]"]
depends_on: ["[[spec-maquina-estados-tracar]]", "[[spec-letter-tracer-narration]]"]
tags: [spec, refactor, decomposicao-fonetica, sincronizacao, modo-tracar, mvp]
aliases: [SPEC-12]
---

# SPEC-12 — Decomposição fonética com destaque visual

## Contexto

Etapa 3 da [[fluxo-apresentacao-palavra-modo-tracar]]: enquanto o Dino fala cada fonema isolado ("Mmmm… Aaa… Çh…"), a letra correspondente na palavra exibida deve **brilhar** sincronizada com a fala. Esta é a etapa onde a [[associacao-fonema-grafema-objeto]] se materializa para a criança — o som está sendo dito **e** mapeado **e** o objeto/palavra está visível.

## Objetivo

Componente que recebe a palavra (com grafemas em ordem) e a sequência de áudios de fonemas, e renderiza a palavra com letra atual destacada (escala + cor) em sincronia com cada áudio.

## Escopo

### Dentro
- Componente `<PhonemeDecomposer word={...} onDone={...} />` em `src/components/student/`.
- Props:
  ```ts
  type PhonemeDecomposerProps = {
    word: WordEntry;          // do corpus
    onPhonemeStart?: (graphemeIndex: number) => void;
    onDone: () => void;
  };
  ```
- Comportamento:
  1. Renderizar a palavra inteira em letras grandes (tokens do design system, `kid-word`).
  2. Para cada grafema da palavra, em ordem:
     - Chamar `NarrationContext.speak(audioFonema)` (atrás de uma fila — já existe).
     - No `onSpeakStart`, destacar a letra correspondente: scale 1 → 1.2 com leve glow.
     - No `onSpeakEnd`, desfocar para 1 e seguir para o próximo.
  3. Ao terminar todos os fonemas, chamar `onDone`.
- Sincronização: aproveitar callbacks do NarrationContext (já tem `onEnd`); evitar `setTimeout` para timing manual.
- Suporte a grafemas compostos (ç tem cedilha; dígrafos como CH, NH ficam para futuro) — apenas alertar logicamente caso o corpus do MVP os tenha.
- `prefers-reduced-motion`: substituir animação por mudança instantânea de cor.

### Fora
- Implementar TTS de fonemas isolados — fica em [[feedback-de-voz-incentivo|ADR]] e na curadoria de assets de áudio (decisão futura entre gerar via ElevenLabs ou pré-gravar). MVP usa o que tem.
- Avanço para a próxima etapa do fluxo — [[spec-maquina-estados-tracar]].

## Critérios de aceitação

- [ ] Componente `PhonemeDecomposer` exportado.
- [ ] Para palavra "MAÇÃ", letras M / A / Ç / A brilham em sequência sincronizadas com o áudio.
- [ ] Destaque visual respeita tokens (cor de destaque, scale 1.2, glow suave).
- [ ] `onDone` é chamado uma única vez ao final.
- [ ] `prefers-reduced-motion: reduce` substitui animação por mudança instantânea.
- [ ] Testes unitários simulam NarrationContext (mock) e verificam highlight muda no tempo certo.
- [ ] Performance: nenhum jank perceptível em iPad de 4ª geração+.

## Arquivos

### Novos
- `fontes/codigo/alfabetizIA-code/src/components/student/PhonemeDecomposer.tsx`
- `fontes/codigo/alfabetizIA-code/src/components/student/__tests__/PhonemeDecomposer.test.tsx`

### Modificados
- `fontes/codigo/alfabetizIA-code/src/contexts/NarrationContext.tsx` — pode precisar expor `onSpeakStart` se não já tiver.

## Dependências (specs precedentes)
- [[spec-maquina-estados-tracar]] — consumidor; este componente é usado no estado `decompose-phonemes`.
- [[spec-letter-tracer-narration]] — padroniza a fila do NarrationContext que este componente usa.

## Plano de verificação

1. Testes unitários verdes.
2. Sandbox `WordTracerPlayground` com palavra "MAÇÃ" → ver M brilhar quando "Mmmm" toca, A brilhar quando "Aaaa" toca etc.
3. Em iPad: verificar sincronia sem delay perceptível entre áudio e brilho.
4. Testar `prefers-reduced-motion` ativado.
5. Captura de GIF via MCP browser para revisão pedagógica com Weslley.

## Rastreabilidade pedagógica

Esta etapa **materializa** a tríade [[associacao-fonema-grafema-objeto]] simultaneamente: o som (TTS), o grafema (letra brilhando) e o objeto (imagem visível ao lado/acima). [[principio-alfabetico]] é construído nessa sincronia, que [[aprendizagem-multissensorial]] (Pinto, Cap 9) reforça como condição para consolidação cross-modal.

## Riscos

- Latência variável do ElevenLabs (cold start de cache) pode dessincronizar áudio e destaque. Mitigação: pre-fetch dos fonemas no estado anterior (`present-word`) → cache quente para a etapa de decomposição.
- TTS de fonemas isolados pode ter qualidade ruim (ver risco em [[feedback-de-voz-incentivo]]). Se for o caso, este componente continua funcionando com áudios pré-gravados — apenas o fornecedor muda.
