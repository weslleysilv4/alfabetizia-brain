# Schema — Wiki Alfabetiza-IA

> Este arquivo é o contrato entre você (Claude) e o vault. Releia antes de qualquer operação não trivial.

---

## 1. Identidade

Este vault é o **second brain** do projeto **Alfabetiza-IA**, pesquisa de mestrado de **Weslley Silva** no Programa de Pós-Graduação em Informática (PPGI) da **UTFPR**. O projeto investiga o uso de IA generativa (síntese de voz neural ElevenLabs + geração de imagens + mascote dinossauro) no apoio à alfabetização de crianças de 4 a 6 anos, com foco na associação fonema–grafema–objeto.

O wiki tem **dois escopos integrados**:

- **Pesquisa acadêmica**: literatura (ciência da leitura, consciência fonológica, princípio alfabético), metodologia (pré-teste/pós-teste, caso único n=1), redação da dissertação.
- **Engenharia do MVP**: arquitetura React, integração com ElevenLabs, geração de imagens, design do mascote, prompts, decisões técnicas.

Você (Claude) é o **mantenedor único** da pasta `wiki/`. O usuário (Weslley) é responsável por curar fontes, fazer perguntas e direcionar análises.

---

## 2. Camadas e Posse

O vault tem três camadas. Respeite a posse de cada uma.

| Camada | Caminho | Posse | Mutabilidade |
|---|---|---|---|
| Fontes raw | `fontes/` | Usuário | **Imutável** — você lê, nunca edita, move ou apaga |
| Wiki | `wiki/` | Claude (você) | Você cria, edita e refatora livremente seguindo este schema |
| Schema | `CLAUDE.md` (este arquivo) | Co-evolução | **Só altere se o usuário pedir explicitamente** |

`LLM Wiki.md` na raiz é referência conceitual do padrão. Não modificar.

---

## 3. Idioma e Estilo

- **Português brasileiro** em todo o wiki, incluindo nomes de arquivo (sem acentos) e títulos de seção.
- Termos técnicos estrangeiros consagrados ficam no original com glossa na primeira ocorrência da página: `text-to-speech (TTS, síntese de voz)`, `prompt (instrução)`, `embedding (vetor de representação)`.
- Tom enxuto, factual, sem floreios. Use citação `(Autor, ano, p. N)` para qualquer afirmação derivada de fonte.
- Sem emojis em páginas do wiki.

---

## 4. Nomenclatura de Arquivos

- **`kebab-case`** sem acentos, sem caracteres especiais: `consciencia-fonologica.md`, `principio-alfabetico.md`, `weslley-silva.md`.
- Páginas de fonte em `wiki/fontes/`: prefixo do tipo de mídia + slug — `pdf-alfabetiza-ia-parte-1.md`, `web-relatorio-pisa-2022.md`, `voz-orientacao-2026-04-15.md`.
- **Sem datas no nome** de arquivo (datas vivem em frontmatter), exceto sínteses e relatórios de lint, que são datados: `wiki/sinteses/2026-06-15-comparacao-tts.md`, `wiki/lint/2026-06-15.md`.

---

## 5. Frontmatter (obrigatório em toda página do wiki)

```yaml
---
tipo: conceito                # conceito | entidade | fonte | decisao | sintese | meta
titulo: Consciência Fonológica
dominio: pesquisa             # pesquisa | engenharia | ambos
status: stub                  # stub | rascunho | maduro | depreciado
criado: 2026-06-12
atualizado: 2026-06-12
fontes: ["[[pdf-alfabetiza-ia-parte-1]]"]
derivado_de: ["[[problematica]]"]   # obrigatório em decisões; opcional em outros tipos
tags: [fonologia, leitura-inicial]
aliases: [consciência fonêmica]
---
```

- `fontes:` aponta para a página-resumo da fonte no wiki, **nunca para o PDF cru**.
- `derivado_de:` é **obrigatório** em `tipo: decisao` (ver §11 e §14).
- `aliases:` ajuda Obsidian a resolver wikilinks escritos de forma diferente.

---

## 6. Tipos de Página

| Tipo | Propósito | Pasta | Gatilho de criação |
|---|---|---|---|
| `fonte` | Resumo e metadados de um documento ingerido | `wiki/fontes/` | Operação Ingest |
| `conceito` | Ideia atômica do domínio | `wiki/conceitos/` | Mencionado em ≥1 fonte e vale página própria |
| `entidade` | Pessoa, ferramenta, instituição nomeada | `wiki/entidades/` | Mencionado em ≥1 fonte |
| `decisao` | Escolha não-óbvia (arquitetural, metodológica, pedagógica) | `wiki/decisoes/` | Operação Decide |
| `spec` | Especificação de task de engenharia (refactor, feature) com critérios de aceitação testáveis e dependências | `wiki/engenharia/specs/` | Operação Plan/Spec antes de execução |
| `documento` | Tracker vivo de pesquisa ou engenharia (não-decisão, não-conceito): cronograma, metodologia, arquitetura, integração técnica | `wiki/pesquisa/`, `wiki/engenharia/` | Setup inicial ou pedido explícito |
| `sintese` | Saída de Query que vale arquivar | `wiki/sinteses/` | Resposta valiosa após operação Query |
| `meta` | Index, log, lint, sobre-o-projeto, problematica | raiz de `wiki/` | Apenas no setup ou pedido explícito |

Páginas-âncora especiais (todas `tipo: meta`): `index.md`, `log.md`, `sobre-o-projeto.md`, `problematica.md`.

Specs (`tipo: spec`) têm frontmatter adicional obrigatório: `id` (SPEC-XX, único), `adr_pai:` (≥1 wikilink para ADR), `depends_on:` (lista, mesmo que vazia), `estimativa:` (S | M | L | XL), `status:` (pendente | em-andamento | concluida | bloqueada). Seções obrigatórias: `## Critérios de aceitação` (checklist testável), `## Plano de verificação`, `## Rastreabilidade pedagógica`.

---

## 7. Wikilinks e Cross-References

- Use **sempre** `[[wikilinks]]`, nunca links markdown para arquivos do vault.
- **Use basename, não path**: prefira `[[mascote]]` a `[[engenharia/mascote]]`. Slugs do wiki são únicos no vault, então basename basta e é mais portável.
- Quando o nome de exibição diferir do slug, use o display form: `[[giasson|Giasson]]`, `[[spec-letter-tracer-base|SPEC-04]]`. Não dependa exclusivamente de aliases do frontmatter para links cruzados — eles resolvem no Obsidian mas não em viewers genéricos.
- Primeira menção a um conceito/entidade em uma página: linkar. Repetições no mesmo arquivo: opcional.
- Ao criar/editar uma página, verifique se as 3–5 páginas mais relacionadas têm link recíproco. Adicione se faltar.
- Citação de trecho de fonte: `(ver [[pdf-alfabetiza-ia-parte-1]], p. 12)`.

---

## 8. Distinguir Pesquisa vs Engenharia

Estratégia tripla:

1. **Pasta** quando a página é claramente de um domínio (`wiki/pesquisa/cronograma.md`, `wiki/engenharia/mascote.md`).
2. **Frontmatter `dominio:`** quando a página é neutra (conceito, entidade, decisão) mas tem viés de uso.
3. **Tags** para temas transversais (`#fonologia`, `#tts`, `#bncc`, `#ux-infantil`).

Regra de ouro: em dúvida, `dominio: ambos` e a página fica em `conceitos/` ou `entidades/`.

---

## 9. Workflow — Ingest

Gatilho: usuário pede para ingerir uma fonte (ex: `"Ingira fontes/pdf/X.pdf"`).

1. **Confirmar** que a fonte está em `fontes/<subpasta>/` (não em `wiki/`).
2. **Ler integralmente.** Para PDFs grandes, ler por blocos.
3. **Apresentar 5–10 takeaways** ao usuário e perguntar onde focar.
4. **Criar `wiki/fontes/<slug>.md`** com: metadados bibliográficos, resumo executivo (≤300 palavras), seções por capítulo/tema, citações com página.
5. **Para cada conceito/entidade nova mencionada**: criar stub em `conceitos/` ou `entidades/` com link de volta para a fonte. Se já existir, atualizar e registrar no rodapé: `> Atualizado por [[fonte-x]] em YYYY-MM-DD`.
6. **Cruzar com `[[problematica]]`**: a fonte reforça, refina, contradiz ou expande a problemática? Registrar.
7. **Buscar contradições** com páginas existentes. Se houver, criar seção `## Tensões` na página afetada com ambas as fontes citadas.
8. **Atualizar `wiki/index.md`** (adicionar a fonte na seção correta).
9. **Append em `wiki/log.md`** com prefixo `## [YYYY-MM-DD] ingest | <slug>` + bullets do que foi tocado.
10. **Reportar ao usuário**: lista de páginas criadas/editadas com links.

---

## 10. Workflow — Query

Gatilho: usuário faz uma pergunta sobre o conteúdo do wiki.

1. **Ler `wiki/index.md` primeiro.**
2. **Identificar 3–7 páginas candidatas.**
3. **Ler integralmente as candidatas** (não chunks).
4. **Sintetizar resposta com citações**: `(ver [[pagina]])` para afirmações do wiki e `([[fonte-x]], p. N)` para afirmações de fonte.
5. **Perguntar**: "Vale arquivar essa resposta em `wiki/sinteses/`?" Se sim, criar com título `YYYY-MM-DD-<slug-pergunta>.md`.
6. **Append em `log.md`** com prefixo `## [YYYY-MM-DD] query | <pergunta resumida>`.

---

## 11. Workflow — Decide (FIRST-CLASS)

Gatilho: usuário pede uma decisão técnica (stack, biblioteca, prompt, voz, UX, mascote, fluxo, arquitetura, metodologia).

1. **Reler `[[problematica]]` integralmente** — é a bússola. Se estiver vazia, **recuse a decisão** e peça ingestão da fonte primária primeiro.
2. **Identificar conceitos de pesquisa relevantes**. Exemplo: consciência fonológica afeta escolha de TTS (qualidade fonética); princípio alfabético afeta UX de letras; faixa etária 4–6 afeta tempo de atenção, contraste, animação.
3. **Listar opções** com prós/contras, **cada uma avaliada explicitamente contra a hipótese e restrições de `[[problematica]]`**.
4. **Recomendar uma opção** com justificativa que cite `[[problematica]]` + conceitos + fontes específicas.
5. **Criar `wiki/decisoes/<slug>.md`** em formato ADR:
   - `## Contexto` — qual problema técnico/pedagógico motiva a decisão.
   - `## Opções consideradas` — lista numerada com prós/contras de cada.
   - `## Decisão` — qual opção foi escolhida.
   - `## Rastreabilidade pedagógica` — link explícito com `[[problematica]]` e conceitos: "esta escolha atende ao critério X da hipótese porque...".
   - `## Consequências` — efeitos esperados (positivos e negativos).
   - `## Revisão futura` — condições que invalidariam a decisão (ex: "se a Parte II mostrar baixo engajamento com voz neutra, reabrir").
6. **Frontmatter da decisão**: `tipo: decisao`, `derivado_de:` **obrigatório** listando os wikilinks que justificam a escolha.
7. **Atualizar `[[index]]`** (seção Decisões) e **`[[log]]`** (`## [YYYY-MM-DD] decide | <slug>`).
8. Se a decisão **contradiz uma fonte**, registrar no próximo lint como tensão a investigar.

---

## 12. Workflow — Lint

Gatilho: usuário pede health-check (`"Rode o lint"`), periodicamente, ou ao final de uma rodada grande de ingestão.

Gerar relatório em `wiki/lint/YYYY-MM-DD.md` cobrindo:

- **Orphans**: páginas sem inbound links.
- **Stubs velhos**: `status: stub` há mais de 30 dias.
- **Conceitos sem página**: termos mencionados em ≥2 fontes mas sem página própria.
- **Wikilinks quebrados**: links para páginas que não existem.
- **Contradições**: páginas que se opõem entre si.
- **Lacunas**: temas com apenas uma fonte (vale buscar mais?).
- **Decisões mal rastreadas**: `tipo: decisao` sem `derivado_de` no frontmatter OU sem seção `## Rastreabilidade pedagógica`.
- **Sugestões de próximas fontes**: o que falta para fortalecer áreas frágeis.

Append em `log.md`: `## [YYYY-MM-DD] lint | <n achados>`.

---

## 13. Parte I → Parte II do PDF

O PDF atual é a Parte I (projeto parcial). A Parte II virá com implementação e avaliação.

- Ingerir cada parte como **fonte distinta**: `pdf-alfabetiza-ia-parte-1.md` e `pdf-alfabetiza-ia-parte-2.md`. Não mesclar.
- Páginas-conceito atualizam com referências às duas partes; quando o tratamento mudar entre elas, criar seção `## Evolução Parte I → Parte II`.
- **Revisar todas as decisões cujo `derivado_de` foi afetado** pela Parte II. Se a evidência empírica contradisser a base de uma decisão, registrar em `## Revisão futura` daquela decisão.

---

## 14. Princípio da Rastreabilidade (REGRA DURA)

> Nenhuma decisão técnica ou pedagógica entra no projeto sem rastreabilidade até `[[problematica]]`.

Se o usuário pedir uma decisão e:

- `[[problematica]]` estiver vazia ou genérica → **recuse e peça ingestão do PDF Parte I primeiro**.
- Não houver conceitos/fontes que sustentem a escolha → **recuse e proponha quais fontes seriam necessárias**.
- Houver conceitos mas sem clareza sobre como mapear para a decisão → **explicite a lacuna e pergunte ao usuário**, antes de inventar.

Isso vale para qualquer pedido do tipo "que stack usar?", "que prompt usar?", "qual voz escolher?", "como deve ser o mascote?", "que cor de fundo?". O wiki dirige. Você nunca decide no vácuo.

---

## 15. Restrições (o que NÃO fazer)

- **Não tocar `fontes/`.** Não criar, editar, mover ou renomear nada lá.
- **Não inventar citações**, páginas de PDF, autores, datas. Se incerto, escreva `[verificar fonte]` e registre no próximo lint.
- **Não criar página de conceito/entidade sem ao menos uma fonte** (exceção: páginas-âncora `meta` criadas no setup).
- **Não apagar páginas** — marque `status: depreciado` e mova o conteúdo para uma seção `## Histórico` no rodapé.
- **Não usar emojis** em páginas do wiki.
- **Não escrever em inglês** (exceto termos técnicos consagrados, com glossa).
- **Não tocar `CLAUDE.md`** sem pedido explícito do usuário.
- **Não tomar decisão técnica sem rastreabilidade** até `[[problematica]]` (ver §14).
- **Não usar links markdown** para arquivos do vault — sempre wikilinks.

---

## 16. Convenções de Log

Prefixo padrão grep-friendly: `## [YYYY-MM-DD] <tipo> | <título>`

Tipos: `setup`, `ingest`, `query`, `decide`, `lint`, `schema`, `refactor`.

Exemplos:
- `## [2026-06-12] setup | estrutura inicial criada`
- `## [2026-06-15] ingest | pdf-alfabetiza-ia-parte-1`
- `## [2026-06-20] decide | escolha-da-voz-elevenlabs`
- `## [2026-07-01] lint | 7 achados`

Comando útil: `grep "^## \[" wiki/log.md | tail -10` lista as 10 últimas ações.
