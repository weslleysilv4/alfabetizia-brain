---
tipo: meta
titulo: Problemática — Alfabetiza-IA
dominio: ambos
status: maduro
criado: 2026-06-12
atualizado: 2026-06-13
fontes: ["[[pdf-alfabetiza-ia-parte-1]]", "[[pdf-leitura-escrita-interdisciplinar]]"]
tags: [problematica, hipotese, bussola]
aliases: [bussola, problema, hipotese]
---

# Problemática — Bússola do Projeto

> Esta é a página canônica do projeto. **Toda decisão técnica registrada em `[[index]]` (Decisões) precisa citar esta página em `derivado_de:`.** Ver `[[CLAUDE]]` §11 e §14.

> Fonte-semente: [[pdf-alfabetiza-ia-parte-1]] (Parte I). A Parte II refinará ou expandirá esta página; mudanças entre versões serão registradas em `## Evolução Parte I → Parte II` aqui e nas páginas afetadas.

---

## Problema central

> "De que forma uma aplicação baseada em IA generativa pode apoiar a associação entre o som e a representação visual das letras e objetos, tornando o processo de alfabetização mais engajador e eficaz para crianças em idade pré-escolar?" ([[pdf-alfabetiza-ia-parte-1]], p. 1)

Motivação derivada (p. 1):

- Materiais tradicionais dependem de mediação adulta constante e oferecem feedback limitado.
- Recursos digitais existentes raramente exploram canais auditivo e visual simultaneamente, nem permitem personalização automática.
- Há lacuna na integração coerente e pedagogicamente fundamentada de [[ia-generativa]] para a primeira infância.

---

## Hipótese de trabalho

> "A combinação de estímulos auditivos de alta qualidade, reforço visual e uma narrativa lúdica conduzida por um personagem aumenta o engajamento e favorece a retenção das associações fonema–grafema em comparação a materiais estáticos." ([[pdf-alfabetiza-ia-parte-1]], p. 2)

Operacionalização:

- **Estímulo auditivo de alta qualidade** → [[sintese-de-voz-neural]] via [[elevenlabs]] ([[engenharia/integracao-elevenlabs]]).
- **Reforço visual** → grafemas em tela + imagens geradas por [[ia-generativa]] ([[engenharia/arquitetura]]).
- **Narrativa lúdica com personagem** → [[engenharia/mascote]] (dinossauro animado).
- **Comparação com materiais estáticos** → operacionalizada via desenho pré/pós-teste ([[pesquisa/metodologia]]).

---

## Público-alvo e restrições

Do PDF Parte I (p. 1–2):

- **Público-alvo**: crianças de **4 a 6 anos** em fase pré-alfabética ou alfabetização inicial.
- **Foco pedagógico**: [[associacao-fonema-grafema-objeto]] e reconhecimento de letras e sílabas simples.
- **Escopo do MVP**: prova de conceito funcional, **sem pretensão de estudo longitudinal** nesta etapa.
- **Avaliação**: natureza **exploratória**, com amostra reduzida — o filho do autor (4 anos) e crianças do seu convívio.
- **Sem pretensão de generalização estatística** nesta etapa (p. 2).

---

## Critérios de sucesso

O PDF Parte I não define operacionalmente "engajamento" e "retenção" — invoca-os como construtos. Critério preliminar derivável:

- **Variação positiva** entre pré-teste e pós-teste na medida de [[associacao-fonema-grafema-objeto]] da criança participante.
- Indicadores qualitativos de engajamento durante o uso do MVP.

> Lacuna a fechar antes da Parte II: definir instrumento de medida, número de pares fonema–grafema–objeto avaliados, duração das sessões e período de intervenção [verificar fonte].

---

## Fundamento pedagógico

Conceitos âncora invocados em [[pdf-alfabetiza-ia-parte-1]] (p. 1):

- [[consciencia-fonologica]] — preditor da alfabetização.
- [[principio-alfabetico]] — preditor da alfabetização.
- [[associacao-fonema-grafema-objeto]] — foco da intervenção.
- [[aprendizagem-multissensorial]] — estratégia (integração som–imagem).

Lacuna: a fonte-semente cita esses construtos **sem referências bibliográficas explícitas**. Literatura primária (ciência da leitura nacional e internacional) deve ser ingerida na sequência ([[pesquisa/revisao-literatura]]).

---

## Objetivos

**Geral** ([[pdf-alfabetiza-ia-parte-1]], p. 1):

> "Avaliar em que medida a IA generativa pode auxiliar o processo de alfabetização infantil."

**Específicos** (p. 1):

1. Investigar como a [[aprendizagem-multissensorial]] som–imagem mediada por [[ia-generativa]] influencia o reconhecimento de letras e fonemas em crianças pré-alfabéticas.
2. Desenvolver um **MVP funcional** que integre [[sintese-de-voz-neural]] e estímulos visuais em dinâmica lúdica conduzida por um personagem.
3. Definir e aplicar um **protocolo pré-teste/pós-teste** para mensurar a evolução da criança na [[associacao-fonema-grafema-objeto]].

---

## Não-objetivos (escopo desta etapa)

- **Estudo longitudinal** com múltiplas medidas ao longo de meses/anos.
- **Generalização estatística** (n=1 não permite).
- **Comparação entre métodos pedagógicos** distintos.
- **Implementação e avaliação empírica** — ficam para a Parte II ([[pdf-alfabetiza-ia-parte-1]], p. 1).

---

## Como esta página é usada

1. **Em decisões** (`[[CLAUDE]]` §11): toda página em `wiki/decisoes/` deve listar `[[problematica]]` em `derivado_de:` e ter uma seção `## Rastreabilidade pedagógica` explicando como a escolha atende a esta bússola.
2. **Em ingestões**: toda nova fonte é cruzada com esta página — reforça, refina, contradiz ou expande?
3. **Em queries**: respostas ambíguas se resolvem voltando aqui.

---

## Tensões e refinamentos com [[pdf-leitura-escrita-interdisciplinar]]

Adicionado em 2026-06-13. O conteúdo acima permanece como transcrição da fonte-semente; esta seção registra o que a ingestão do livro de [[ciencia-da-leitura]] refina ou expande sem reescrever a base.

### 1. Vocabulário teórico — refinamento

Os construtos invocados sem referência na fonte-semente ganham marco teórico canônico:

- **"Ciência da leitura"** → [[ciencia-da-leitura]] como zona interdisciplinar; estruturada pela [[simple-view-of-reading]] (Gough & Hillinger, 1980; Hoover & Gough, 1990) e visualizada na [[corda-de-scarborough]] (Scarborough, 2001), reproduzida oficialmente pela [[pna-2019]].
- **"Consciência fonológica"** → [[consciencia-fonologica]] em 4 níveis (léxica → silábica → intrassilábica → fonêmica), com a fonêmica como preditor mais consistente (Defior & Serrano, 2011; Hulme et al., 2002).
- **"Princípio alfabético"** → [[principio-alfabetico]] com distinção operacional entre letra, [[grafema]] e fonema ([[leonor-scliar-cabral]], Cap 1); PT-BR como ortografia intermediária ([[maria-regina-maluf]], Cap 5).
- **"Aprendizagem multissensorial"** → [[aprendizagem-multissensorial]] com fundamentação explícita (Pinto, Cap 9): visão + audição + cinestesia × atenção + percepção + memória + recuperação.

### 2. Operacionalização do "engajamento" — expansão

A hipótese de trabalho aposta em "engajamento" sem definição. O livro fornece **três construtos distintos** com instrumentos candidatos:

- **[[motivacao-leitora]]** (Cap 12 — Silvano & Godoy) — continuum desmotivação → motivação extrínseca → motivação intrínseca; questionário Likert-3 de Passos (2018) adaptável.
- **[[autoestima-alfabetizacao]]** (Cap 11 — Knupp et al.) — relação bidirecional autoestima↔aprendizado; [[autoeficacia]] como regulador de persistência.
- **[[gosto-pela-leitura]]** (Cap 15 — Andersen) — emoções narrativas + estéticas; matriz de referência em três momentos (antes/durante/depois).

Decisão pendente: qual construto (ou combinação) operacionaliza o "engajamento" da hipótese.

### 3. Instrumento de pré/pós-teste — fechamento parcial de lacuna

A fonte-semente não descrevia o instrumento ("Lacuna a fechar antes da Parte II", §3). Após a ingestão:

- **[[instrumento-ideia]]** (Naschold, 2016) — candidato primário; validado em estudo análogo (Cap 16 — Marques & Naschold) com n=4 em isolamento social, ganhos de 27–38% entre pré e pós.
- **DEST-2** (Matta & Befi-Lopes, 2015) — candidato secundário, faixa 4;6–6;5 anos.
- **Protocolo próprio mínimo** combinando 4 [[preditores-alfabetizacao]] + outputs (Cap 2 + Cap 18).

Detalhes em [[pesquisa/metodologia]].

### 4. Preditores da alfabetização — operacionalização

Cap 2 (Ortega de Hocevar) fornece quatro [[preditores-alfabetizacao]] empiricamente validados:

1. [[consciencia-fonologica]] em 4 níveis.
2. Consciência grafêmica.
3. [[velocidade-de-denominacao]] (RAN).
4. Mobilidade enunciativa (proximidade vs distância).

E facilitadores complementares: [[linguagem-oral]], contato com a escrita, processos cognitivos básicos, aspectos atitudinais.

### 5. Faixa etária 4–6 — refinamento crítico

[[maria-regina-maluf]] (Cap 5) é explícita: **não há alfabetização formal nessa idade**. O foco pré-escolar deve ser:

- Jogos metalinguísticos (rimas, segmentação, identificação de som inicial).
- Exercício da [[linguagem-oral]].
- Experiência com letras e ambiente letrado.

**Tensão potencial**: a meta de "associação fonema–grafema–objeto" pode precisar ser modulada por idade (4 vs 5 vs 6). Decisão pendente: o MVP trabalha sistematicamente toda a tríade desde os 4 anos, ou começa por jogos com sons (CF) e introduz grafema/objeto à medida que a criança avança?

### 6. Multissensorial — fundamentação refinada

A fonte-semente fala em "canais auditivo e visual integrados". Cap 9 (Pinto) amplia para a **tríade canônica**: visão + audição + **cinestesia/tato**. O [[engenharia/mascote]] pode operar como canal cinestésico (analogia ao "desenho no ar" descrito por Girolami-Boulinier).

### 7. Onde o livro NÃO ajuda

Áreas em que [[pdf-leitura-escrita-interdisciplinar]] não fornece subsídios — mantêm-se como lacunas:

- **TTS específico em alfabetização** — o livro não trata de síntese de voz neural.
- **Personagens/mascotes em aprendizagem** (*parasocial learning*) — não coberto.
- **IA generativa em educação** — não coberto.

Próximas ingestões devem cobrir esses três eixos. Em particular, [Kucirkova, Littleton & Cremin (2017)](https://www.tandfonline.com/) — *Young Children's Reading for Pleasure with Digital Books* — é referência candidata diretamente relevante.

### Conclusão sobre tensões

**Não há contradição** entre a fonte-semente e o livro de ciência da leitura. A problemática permanece estável; o que muda é o repertório teórico disponível para sustentar decisões. As lacunas listadas em §3 (Critérios de sucesso) e §10 (Fundamento pedagógico) da página original estão **substancialmente fechadas** pelo material do livro — a Parte II do projeto pode partir desse repertório consolidado.
