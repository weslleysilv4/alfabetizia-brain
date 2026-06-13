---
tipo: fonte
titulo: Alfabetiza-IA — Projeto Parcial (Parte I)
dominio: ambos
status: maduro
criado: 2026-06-12
atualizado: 2026-06-12
fontes: []
tags: [pdf, projeto-parcial, parte-1, fonte-semente]
aliases: [pdf-parte-1, projeto-parcial, parte-i]
---

# Alfabetiza-IA — Projeto Parcial (Parte I)

Fonte-semente do projeto. PDF entregue como projeto parcial do mestrado de [[weslley-silva]] no [[ppgi-utfpr]]. Delimita problema, hipótese e desenho metodológico; a implementação e a avaliação ficam para a Parte II.

## Metadados

- **Autor**: Weslley Silva ([[weslley-silva]])
- **Instituição**: [[ppgi-utfpr]] — Programa de Pós-Graduação em Informática, [[utfpr]]
- **Tipo**: projeto parcial de mestrado (Parte I)
- **Idioma**: português
- **Páginas com conteúdo**: 2
- **Arquivo**: `fontes/pdf/Alfabetiza-IA - Weslley Silva.pdf`
- **Palavras-chave (do autor)**: Inteligência Artificial; alfabetização infantil; IA generativa; síntese de voz; aprendizagem multissensorial; tecnologia educacional.

## Resumo executivo

O autor propõe o Alfabetiza-IA, um MVP web em React que combina síntese de voz neural ([[elevenlabs]]), imagens geradas por IA e um mascote dinossauro animado para apoiar a alfabetização de crianças de 4 a 6 anos, com foco na [[associacao-fonema-grafema-objeto]]. O argumento teórico ancora-se em ciência da leitura: a [[consciencia-fonologica]] e o [[principio-alfabetico]] são apresentados como preditores do sucesso na alfabetização inicial. A hipótese é que a integração multissensorial som–imagem, mediada por um personagem narrador, aumenta engajamento e retenção em comparação a materiais estáticos. Para avaliar essa hipótese, propõe-se um estudo exploratório de **caso único (n=1)** no formato pré-teste/pós-teste, com amostra reduzida (filho do autor, de 4 anos, e crianças do seu convívio). Esta Parte I delimita problema, premissas, restrições, hipótese e desenho metodológico; implementação, avaliação empírica e análise dos resultados ficam para a Parte II.

## Estrutura do PDF

- **I. Introdução** (p. 1) — motivação, fundamentos teóricos invocados, objetivos geral e específicos.
- **II. Definição do problema** (p. 1–2) — pergunta de pesquisa, premissas, restrições, hipótese, desenho metodológico.

## Seções

### I. Introdução (p. 1)

- A aquisição de leitura/escrita é marco-chave do desenvolvimento infantil.
- "Consciência fonológica — capacidade de perceber e manipular os sons da fala — e o conhecimento do princípio alfabético são fortes preditores do sucesso na alfabetização" (p. 1).
- "Crianças que estabelecem associações sólidas entre fonemas e grafemas tendem a desenvolver fluência leitora com mais facilidade" (p. 1).
- [[ia-generativa]] (modelos de linguagem, [[sintese-de-voz-neural]], geração de imagens) abre possibilidades de materiais educacionais personalizados, interativos e de baixo custo (p. 1).
- Lacuna identificada: faltam estudos sobre como integrar essas ferramentas em experiência "coerente e pedagogicamente fundamentada para a primeira infância" (p. 1).

**Objetivos** (p. 1):

- **Geral**: "avaliar em que medida a IA generativa pode auxiliar o processo de alfabetização infantil".
- **Específicos**:
  1. Investigar como a [[aprendizagem-multissensorial]] som–imagem mediada por IA generativa influencia o reconhecimento de letras e fonemas em crianças pré-alfabéticas.
  2. Desenvolver um MVP funcional integrando síntese de voz e estímulos visuais em dinâmica lúdica conduzida por um personagem.
  3. Definir e aplicar um protocolo pré-teste/pós-teste para mensurar a evolução da criança na [[associacao-fonema-grafema-objeto]].

### II. Definição do problema (p. 1–2)

**Pergunta de pesquisa** (p. 1):

> "De que forma uma aplicação baseada em IA generativa pode apoiar a associação entre o som e a representação visual das letras e objetos, tornando o processo de alfabetização mais engajador e eficaz para crianças em idade pré-escolar?"

**Crítica aos materiais existentes** (p. 1):

- Materiais tradicionais "dependem de mediação constante de um adulto e oferecem feedback limitado".
- Recursos digitais existentes "nem sempre exploram simultaneamente os canais auditivo e visual de maneira integrada, nem permitem personalização automática de conteúdo".

**Premissas e restrições** (p. 1–2):

- **Público-alvo**: crianças de 4 a 6 anos em fase pré-alfabética ou alfabetização inicial.
- **Foco pedagógico**: [[associacao-fonema-grafema-objeto]] e reconhecimento de letras e sílabas simples.
- **Escopo do MVP**: prova de conceito funcional, sem pretensão de estudo longitudinal nesta etapa.
- **Avaliação**: natureza exploratória, amostra reduzida (filho do autor, 4 anos, + crianças do convívio).

**Hipótese de trabalho** (p. 2):

> "A combinação de estímulos auditivos de alta qualidade, reforço visual e uma narrativa lúdica conduzida por um personagem aumenta o engajamento e favorece a retenção das associações fonema–grafema em comparação a materiais estáticos."

**Desenho metodológico** (p. 2):

- Estudo exploratório de caso único (n=1).
- Pré-teste/pós-teste: medição da [[associacao-fonema-grafema-objeto]] antes da intervenção (linha de base) → uso do app por período definido → repetição da medição.
- A variação entre os dois momentos serve como indicador preliminar do efeito.
- Sem pretensão de generalização estatística nesta etapa.

## Lacunas e pontos a verificar

- **Sem referências bibliográficas explícitas**: o PDF Parte I invoca "estudos em ciência da leitura" mas não cita obras. Lacuna a ser fechada na Parte II ou em ingestão de literatura complementar [verificar fonte].
- **Tamanho da amostra do convívio**: "crianças de seu convívio" não está quantificado nem caracterizado (faixa etária precisa, número, vínculo).
- **Período definido de intervenção**: não está especificado (dias, semanas, número de sessões, duração por sessão).
- **Instrumento de medida**: o protocolo de pré/pós-teste não está descrito (que itens?, escala?, como reduzir efeito de aprendizagem do próprio instrumento?).
- **Critérios operacionais de "engajamento" e "retenção"**: invocados na hipótese mas não definidos.

## Relação com a [[problematica]]

Esta fonte **alimenta a problematica** (fonte-semente). O conteúdo da [[problematica]] foi transcrito integralmente desta fonte. Não há contradições registradas — é a base contra a qual as próximas fontes serão cruzadas.

## Evolução Parte I → Parte II

Esta página cobre apenas a Parte I. Quando a Parte II for entregue, criar nova página `pdf-alfabetiza-ia-parte-2.md` e adicionar aqui uma seção `## Evolução Parte I → Parte II` mapeando o que foi confirmado, refinado ou alterado.

## Páginas que referenciam esta fonte

- [[problematica]] — bússola do projeto, transcrita desta fonte
- [[consciencia-fonologica]]
- [[principio-alfabetico]]
- [[associacao-fonema-grafema-objeto]]
- [[aprendizagem-multissensorial]]
- [[ia-generativa]]
- [[sintese-de-voz-neural]]
- [[weslley-silva]]
- [[utfpr]]
- [[ppgi-utfpr]]
- [[elevenlabs]]
