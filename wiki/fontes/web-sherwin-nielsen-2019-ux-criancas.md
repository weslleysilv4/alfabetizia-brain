---
tipo: fonte
titulo: Sherwin & Nielsen (2019, NN/g) — Children's UX: Usability Issues in Designing for Young People
dominio: engenharia
status: rascunho
criado: 2026-06-13
atualizado: 2026-06-13
fontes: []
tags: [ux-infantil, touchscreen, tipografia, gestos, nn-g, literatura-cinza, design-guidelines]
aliases: [Sherwin Nielsen 2019, NN/g children UX, NN/g kids]
---

# Sherwin & Nielsen (2019, NN/g) — UX para crianças (3–12 anos)

Artigo síntese da Nielsen Norman Group baseado em pesquisa empírica longitudinal de UX para crianças, atualizando trabalho de 2002. Diferencia três faixas etárias (jovem 3–5, intermediária 6–8, mais velha 9–12) e fornece diretrizes operacionais. Embora seja literatura cinza, NN/g é referência da indústria com método consistente (testes de usabilidade observacionais com crianças reais). Cobre **exatamente** a faixa do projeto (4–6 anos cruza "jovem 3–5" e "intermediária 6–8").

## Metadados

- **Autores**: Sherwin, K.; Nielsen, J.
- **Título**: *Children's UX: Usability Issues in Designing for Young People*
- **Veículo**: Nielsen Norman Group (NN/g)
- **Data**: 13 de janeiro de 2019
- **URL**: https://www.nngroup.com/articles/childrens-websites-usability-issues/
- **Tipo**: literatura cinza — síntese baseada em testes de usabilidade observacionais
- **Método**: estudos longitudinais com crianças de 3 a 12 anos em interação real com produtos digitais

## Resumo executivo

Os autores demonstram que crianças não são "adultos pequenos" para fins de UX: gostam de interfaces ricas em animação e som, exploram por toque ("mine-sweeping the screen"), têm dificuldade extrema com publicidade disfarçada, rejeitam conteúdo de faixa etária errada (mesmo uma série acima ou abaixo) e precisam de navegação redundante (mesma função em múltiplos lugares). Para a faixa-alvo do Alfabetiza-IA, o artigo recomenda tipografia 14pt para a faixa jovem (3–5), gestos simples e amplos (tap, swipe, drag), uso de metáforas do mundo real para pré-leitores, feedback sensorial imediato (som + animação ao toque) e segmentação **estreita** por faixa etária. Note que NN/g trabalha em escala de pixel de webdesign — as diretrizes de tamanho de toque devem ser cruzadas com padrões de plataforma (Material Design 48dp, Apple HIG 44pt) para o tablet.

## Faixas etárias propostas

| Grupo | Idade | Caracterização |
|---|---|---|
| Jovem | 3–5 | Pré-leitores; ações grandes e simples; gostam de animação e som; navegação por imagens |
| Intermediário | 6–8 | Leitores iniciantes; misto de tap/swipe/drag; tolerância maior a texto curto |
| Mais velho | 9–12 | Leitores; aproximam-se de padrões adultos |

A faixa-alvo do projeto (4–6) **atravessa duas categorias**, reforçando a necessidade do modo dual progressivo (jogos de som 4–5, traçar letras 5–6).

## Citações exatas

**(a) Segmentação etária estreita:**

> "Target very narrow age groups when designing for children" (Sherwin & Nielsen, 2019).

> "Distinguish between young (3–5), mid-range (6–8), and older (9–12) children" (Sherwin & Nielsen, 2019).

**(b) Expectativa de interatividade e feedback:**

> "Children expected to be able to tap on and interact with characters and pictures in interfaces" (Sherwin & Nielsen, 2019).

> "Kids expected some sites to play sound or have animation" (Sherwin & Nielsen, 2019).

**(c) Comportamento exploratório (mine-sweeping):**

> Crianças exploram a interface tocando em tudo até descobrir o que é interativo. Implica: objetos só devem **parecer** tocáveis quando **são** tocáveis (princípio de affordance restrita).

**(d) Navegação redundante:**

> Crianças se beneficiam de "multiple/redundant navigation" — mesma função em múltiplos pontos. Sem isso, navegação é "very confusing" para a faixa jovem.

## Diretrizes operacionais (3–5 anos)

| Dimensão | Recomendação |
|---|---|
| Tipografia mínima | 14pt (web) → escalar para tablet (~28sp Android) |
| Ações | "Large, simple actions" — tap dominante |
| Gestos | tap > swipe > drag (com cautela) |
| Multi-touch | evitar em <4 anos |
| Metáforas | mundo real explícito (pré-leitores) |
| Animação | bem-vinda, complementar ao engajamento |
| Som | esperado em resposta a toques e estados |
| Publicidade | **proibida** para esta faixa (não distinguem de conteúdo) |
| Tempo de resposta | curto (<200ms para feedback visual) |

## Lacunas

- Não trata especificamente de **traçado de letras**. Aborda toque/seleção, não escrita.
- Métricas físicas (mm/dp) não são o foco — orientações são em pixel-web. Combinar com Material Design e Apple HIG para sizing.
- Sem cobertura de **escrita com caneta digital** (stylus).
- Generalização cross-cultural não é discutida (estudos majoritariamente em inglês/EUA).

## Convergências com outras fontes do wiki

- **Reforça** [[amplitude-visuoatencional]] — quanto mais nova a criança, mais simples e amplos os alvos.
- **Compatível** com [[motivacao-leitora]] — animação e som mantêm engajamento.
- **Não contradiz** [[web-bretz-2025-tracado-pre-escolar|Bretz (2025)]] sobre sequência desenvolvimental — NN/g foca em uso digital, Bretz em desenvolvimento grafomotor.

## Relação com a [[problematica]]

**Refina e operacionaliza** o requisito de "interface adequada à faixa etária 4–6". Fornece base para a futura ADR [[interface-infantil-toque-tipografia]]: tipografia mínima, gestos suportados, navegação redundante, feedback sensorial imediato.

## Páginas que referenciam esta fonte

- [[amplitude-visuoatencional]]
- [[motivacao-leitora]]
