---
tipo: decisao
titulo: Imagens dos objetos-referentes — pré-geradas e curadas em vez de runtime
dominio: engenharia
status: rascunho
criado: 2026-06-13
atualizado: 2026-06-13
fontes: ["[[pdf-alfabetiza-ia-parte-1]]", "[[pdf-leitura-escrita-interdisciplinar]]"]
derivado_de: ["[[problematica]]", "[[associacao-fonema-grafema-objeto]]", "[[aprendizagem-multissensorial]]", "[[ia-generativa]]", "[[progressao-curricular-fonemas-palavras]]"]
tags: [adr, geracao-imagem, ia-generativa, corpus, assets]
aliases: [adr-imagem, geracao-imagem]
---

# ADR — Geração de imagens dos objetos-referentes: pré-geradas e curadas

## Contexto

A [[problematica]] e a [[pdf-alfabetiza-ia-parte-1|Parte I]] estabelecem que o MVP usa "imagens geradas por IA" como um dos canais multissensoriais. A [[associacao-fonema-grafema-objeto]] requer que a imagem represente **inequivocamente** o referente da palavra-alvo: a imagem de "maçã" precisa ser claramente uma maçã, sem ambiguidade ou estilo distrativo. A [[progressao-curricular-fonemas-palavras]] define um corpus de ~30 palavras-alvo no MVP.

A decisão é sobre **quando** e **como** essas imagens são geradas:

- **Runtime**: cada execução do app gera uma imagem nova via API de IA generativa (DALL-E, Imagen, Stable Diffusion).
- **Build-time / pré-geradas**: imagens são geradas uma vez (com curadoria) e empacotadas como assets estáticos.

## Opções consideradas

### Opção 1 — Geração runtime (cada sessão gera nova imagem)
- **Prós**: variabilidade evita habituação; imagens "frescas" podem aumentar engajamento; demonstra uso de IA generativa de forma vívida (alinhamento explícito com a Parte I).
- **Contras**:
  - **Qualidade variável**: geração de imagem ainda produz erros (maçã com formato estranho, contagem de elementos errada, estilo inadequado para criança); criança de 4 anos pode confundir maçã mal-desenhada com outra fruta — **fere a tríade** da associação.
  - **Latência**: 5–30 segundos por imagem quebra o fluxo pedagógico.
  - **Custo recorrente** por sessão (especialmente em escala).
  - **Inconsistência**: a "maçã" muda entre sessões; criança pode não consolidar o conceito visual.
  - **Risco de conteúdo inadequado** (geração de imagem sem revisão).
- **Rastreabilidade**: viola precisão da tríade fonema-grafema-objeto.

### Opção 2 — Imagens fotográficas reais (banco de imagens)
- **Prós**: máxima clareza referencial; sem custos de IA; consistente.
- **Contras**: fotografias podem ter contexto distrativo (background, iluminação); difícil padronizar estilo entre as ~30 palavras; questões de licença/copyright; menos alinhamento com a proposta da Parte I (IA generativa).
- **Rastreabilidade**: parcial — atende à clareza mas afasta-se do paradigma IA.

### Opção 3 — Imagens pré-geradas via IA com curadoria humana (recomendada)
- Pipeline: para cada palavra do corpus, gerar **3–5 candidatas** via IA (DALL-E/Imagen/Stable Diffusion XL) com prompt padronizado. Revisor humano (Weslley + pedagoga consultada idealmente) seleciona a melhor. Imagem aprovada é empacotada como asset estático (`public/assets/words/<slug>.webp`).
- Estilo padronizado em **prompt-base reutilizado**: "Friendly cartoon illustration of [objeto] for preschool children, simple flat design, white background, no text, clear contour, suitable for ages 4–6".
- **Prós**:
  - Mantém alinhamento com a Parte I (uso de IA generativa).
  - Qualidade controlada: nenhuma imagem ambígua entra no MVP.
  - **Zero latência** em runtime.
  - **Consistência**: cada palavra tem **uma** imagem canônica → criança consolida associação.
  - Custo é único (geração + revisão).
  - Permite documentar o **prompt e revisão** como contribuição de pesquisa (decisões em design de prompts).
- **Contras**: requer trabalho de curadoria upfront (~30 palavras × 3–5 candidatas = 90–150 imagens a avaliar); estilo fixo reduz "novidade".
- **Rastreabilidade**: completa, mantendo IA generativa como compromisso da Parte I.

### Opção 4 — Híbrido: pré-gerada principal + variantes runtime ocasionais
- **Prós**: combina vantagens.
- **Contras**: complexidade desnecessária no MVP; mistura quebra consistência; pode introduzir imagens ruins em runtime.
- **Rastreabilidade**: parcial.

## Decisão

Adotamos a **Opção 3 — Imagens pré-geradas com curadoria humana**, mantendo IA generativa no pipeline mas com qualidade controlada.

### Pipeline

1. Para cada palavra do corpus ([[progressao-curricular-fonemas-palavras]], blocos 1–4), executar o **prompt-base padronizado**.
2. Gerar 3–5 candidatas por palavra (DALL-E 3, Imagen ou SDXL — provedor a definir conforme custo e disponibilidade).
3. **Revisão**: Weslley (autor) seleciona a melhor candidata por critérios:
   - Reconhecibilidade inequívoca pela faixa 4–6.
   - Estilo amigável (cartoon flat, cores saturadas mas não estridentes).
   - Fundo branco ou neutro (sem distrações).
   - Sem texto, sem elementos ambíguos, sem violência simbólica.
   - Inclusividade: quando o objeto envolve pessoa, diversidade racial e de gênero ao longo do corpus.
4. Imagem aprovada → exportada como `.webp` (otimizada) → `public/assets/words/<slug>.webp`.
5. Documentar: prompt usado, provedor, data, candidata escolhida. Armazenar em `wiki/engenharia/assets-imagens.md` (página a criar).

### Decisão sobre provedor

A definir, mas critérios:
- Qualidade em representação de objetos simples e crianças.
- Conformidade com uso em pesquisa (licença).
- Custo razoável para ~150 gerações iniciais.

Prováveis candidatos (a comparar): DALL-E 3 (via OpenAI), Imagen (Google), Stable Diffusion XL (via Replicate ou local). **Decisão de provedor fica para sub-ADR futura** (`provedor-geracao-imagem.md`) — não bloqueia o pipeline.

### Substituição do mockup atual

O MVP atual usa `/placeholder.svg` em `src/data/mockWords.ts:5` e algumas PNGs demo (`word-apple.png`, `word-cat.png`). Substituir gradualmente conforme imagens curadas são produzidas para o corpus do bloco em desenvolvimento.

## Rastreabilidade pedagógica

- [[associacao-fonema-grafema-objeto]] → exige **objeto inequívoco**. Imagens pré-curadas garantem; runtime arrisca.
- [[aprendizagem-multissensorial]] → canal visual precisa ser **claro** para somar aos canais auditivo e cinestésico, não competir com eles por atenção.
- [[ia-generativa]] → preserva a proposta da Parte I (uso de IA), agora **com curadoria** que diferencia o MVP de uma demonstração superficial.
- [[problematica]] → a hipótese assume "reforço visual" como variável independente; controlar essa variável (mesma imagem entre sessões) é metodologicamente necessário para o pré/pós-teste.

## Consequências

**Positivas:**
- Qualidade controlada elimina risco de confusão referencial.
- Zero latência em runtime → fluxo pedagógico fluido.
- Consistência visual entre sessões → consolidação de conceito.
- Custo previsível e único.
- Pipeline documentado pode ser publicado como contribuição secundária (engenharia de prompts para alfabetização).

**Negativas/Custos:**
- Esforço upfront de curadoria (~30 palavras × ~30 min cada = ~15h).
- Imagem fixa não explora a "fluidez" da IA — mas isso é vantagem aqui, não desvantagem.
- Atualização do corpus exige nova rodada de curadoria.

**Implicações para outras ADRs:**
- Vincula-se a [[progressao-curricular-fonemas-palavras]] (corpus define o que gerar).
- Implica subfase 2.6 do refactor — substituir mockWords por estrutura real.
- Demanda nova ADR no futuro: `provedor-geracao-imagem` (qual fornecedor).

## Revisão futura

Reabrir se:
- IA generativa runtime evoluir ao ponto de produzir imagens consistentes e rápidas sem revisão humana (improvável a curto prazo).
- Pesquisa empírica indicar que a consistência visual prejudica engajamento (mas a literatura aponta o contrário — consistência ajuda em alfabetização inicial).
- For necessário expandir o corpus rapidamente (escala) — pipeline pode ser semi-automatizado mas curadoria permanece.
- Surgir alternativa de banco de ilustrações didáticas validadas para PT-BR e faixa 4–6.
