---
tipo: meta
titulo: Log do Wiki
dominio: ambos
status: rascunho
criado: 2026-06-12
atualizado: 2026-06-12
fontes: []
tags: [log, historico]
aliases: [log, historico]
---

# Log

Registro cronológico append-only. Cada entrada começa com prefixo grep-friendly:

```
## [YYYY-MM-DD] <tipo> | <título>
```

Tipos: `setup`, `ingest`, `query`, `decide`, `lint`, `schema`, `refactor`.

Comandos úteis:
- `grep "^## \[" wiki/log.md | tail -10` — últimas 10 ações
- `grep "^## \[2026-06" wiki/log.md` — ações de junho/2026
- `grep "decide |" wiki/log.md` — todas as decisões

---

## [2026-06-12] setup | estrutura inicial criada

- Estrutura de pastas criada: `fontes/{pdf,artigos,notas-de-voz,codigo,assets}` e `wiki/{fontes,conceitos,entidades,pesquisa,engenharia/prompts,decisoes,sinteses,lint}`.
- PDF Parte I movido para `fontes/pdf/Alfabetiza-IA - Weslley Silva.pdf`.
- `CLAUDE.md` v1 instanciado na raiz (16 seções cobrindo identidade, posse, estilo, frontmatter, workflows Ingest/Query/Decide/Lint, princípio da rastreabilidade, restrições).
- Páginas-âncora criadas como stub/rascunho: `[[sobre-o-projeto]]`, `[[problematica]]`, `[[index]]`, `[[log]]`.
- Stubs de domínio criados: `pesquisa/{metodologia,revisao-literatura,cronograma}` e `engenharia/{arquitetura,mascote,integracao-elevenlabs}`.
- **Próximo passo**: ingerir `fontes/pdf/Alfabetiza-IA - Weslley Silva.pdf` para preencher `[[problematica]]` e destravar operações Decide.

## [2026-06-12] ingest | pdf-alfabetiza-ia-parte-1

- Fonte criada: [[pdf-alfabetiza-ia-parte-1]] (fonte-semente; 2 páginas de conteúdo, projeto parcial do mestrado).
- [[problematica]] preenchida (status: stub → maduro) com transcrição literal do PDF: problema central, hipótese, público-alvo e restrições, critérios de sucesso, fundamento pedagógico, objetivos (geral + 3 específicos) e não-objetivos. **Operações Decide destravadas** conforme CLAUDE §14.
- Conceitos criados (6 stubs): [[consciencia-fonologica]], [[principio-alfabetico]], [[associacao-fonema-grafema-objeto]], [[aprendizagem-multissensorial]], [[ia-generativa]], [[sintese-de-voz-neural]].
- Entidades criadas (4): [[weslley-silva]] (autor, maduro), [[utfpr]], [[ppgi-utfpr]], [[elevenlabs]].
- Stubs existentes atualizados com links recíprocos para a fonte e conceitos: [[pesquisa/metodologia]] (stub → rascunho, tópicos preenchidos), [[pesquisa/revisao-literatura]] (entrada da fonte-semente), [[pesquisa/cronograma]] (item 1 marcado como feito), [[engenharia/arquitetura]], [[engenharia/mascote]], [[engenharia/integracao-elevenlabs]].
- [[index]] atualizado (todas as novas páginas listadas).
- Cruzamento com [[problematica]]: a fonte é a semente — alimenta a página, nenhuma contradição registrada.
- Lacunas registradas para próximas ingestões: (1) PDF Parte I não cita referências bibliográficas para os construtos de ciência da leitura; (2) "crianças do convívio" sem quantificação ou caracterização; (3) instrumento de medida pré/pós-teste não descrito; (4) duração e número de sessões de intervenção não definidos; (5) critérios operacionais de "engajamento" e "retenção" não definidos.

## [2026-06-13] ingest | pdf-leitura-escrita-interdisciplinar

- Fonte criada: [[pdf-leitura-escrita-interdisciplinar]] (compêndio de ciência da leitura, 608 p., 22 capítulos, org. Pereira, Rigatti-Scherer, Gabriel, Guaresi; Ed. Fonema e Grafema, 2022; ISBN 978-65-00-43372-2; DOI 10.29327/560074).
- **Escopo da ingestão** (acordado com o usuário): leitura profunda do Prefácio (R. Gabriel), Apresentação (Rigatti-Scherer & Pereira) e 9 capítulos-foco — Caps 1, 2, 5, 9, 11, 12, 15, 16, 18. Demais 13 capítulos cobertos via resumo da Apresentação (mapa de capítulos não-aprofundados na própria página-fonte).
- **Conceitos criados (23 stubs)**: [[ciencia-da-leitura]], [[simple-view-of-reading]], [[corda-de-scarborough]], [[pna-2019]], [[compreensao-leitora]], [[reconhecimento-de-palavras]], [[fluencia-leitora]], [[decodificacao]], [[lexico-mental]], [[memoria-de-trabalho]], [[linguagem-oral]], [[letramento]], [[preditores-alfabetizacao]], [[habilidades-metalinguisticas]], [[motivacao-leitora]], [[autoestima-alfabetizacao]], [[gosto-pela-leitura]], [[leitura-compartilhada]], [[grafema]], [[amplitude-visuoatencional]], [[autoeficacia]], [[ciclo-fonologico]], [[velocidade-de-denominacao]], [[reciclagem-neuronal]].
- **Entidades criadas (10)**: [[vera-wannmacher-pereira]], [[ana-paula-rigatti-scherer]], [[rosangela-gabriel]], [[ronei-guaresi]], [[leonor-scliar-cabral]], [[maria-regina-maluf]], [[aletra]], [[ciencia-para-educacao]], [[editora-fonema-grafema]], [[instrumento-ideia]] (status: rascunho — única página-âncora dos instrumentos de avaliação).
- **Conceitos existentes atualizados (5)** — todos com bloco "Atualizado por [[pdf-leitura-escrita-interdisciplinar]] em 2026-06-13" no rodapé e status stub → rascunho:
  - [[consciencia-fonologica]] — adicionados 4 níveis, papel como pilar PNA, citações de Wagner & Torgesen, Defior & Serrano, Hulme et al., Dehaene 2015, Marques & Naschold.
  - [[principio-alfabetico]] — distinção operacional letra/grafema/fonema (Scliar-Cabral), três pilares (Cap 21), pilar PNA.
  - [[associacao-fonema-grafema-objeto]] — situada na Simple View, tríade do léxico mental (Saussure/Perfetti & Stafura), instrumentos candidatos.
  - [[aprendizagem-multissensorial]] — fundamentação canônica via Pinto (Cap 9, Girolami-Boulinier/Odisho/Emig); definição precisa visão+audição+cinestesia × atenção+percepção+memória+recuperação.
  - [[sintese-de-voz-neural]] — fundamentação ampliada com Caps 1, 4, 6, 9, 16; critérios de qualidade refinados.
- **Páginas de pesquisa atualizadas**:
  - [[problematica]] — seção `## Tensões e refinamentos com [[pdf-leitura-escrita-interdisciplinar]]` adicionada (sem reescrita da base); 7 sub-seções cobrindo vocabulário teórico, operacionalização de engajamento, instrumento pré/pós, preditores, faixa etária 4–6, multissensorial e áreas não-cobertas pelo livro.
  - [[pesquisa/revisao-literatura]] — reorganizada por tema (estrutura nova com 8 áreas temáticas); status stub → rascunho.
  - [[pesquisa/metodologia]] — seção `## Instrumentos candidatos` adicionada (IDEIA, DEST-2, protocolo próprio); seção `## Operacionalização do "engajamento"` resolve lacuna; recomendações de desenho para n=1 com base nos Caps 2 e 16.
- **[[index]]** reorganizado por subseções (marco teórico / componentes da leitura / componentes cognitivos / linguagem e letramento / preditores / cluster engajamento) e atualizado com todas as 38 páginas novas.
- **Cruzamento com [[problematica]]**: a fonte **refina e expande** sem contradizer. Lacunas críticas da fonte-semente (referências teóricas, instrumento, operacionalização de engajamento, preditores) estão substancialmente fechadas.
- **Lacunas registradas para próximas ingestões**:
  - Obras primárias: Dehaene 2012/2020, Seidenberg 2013/2020, Morais 2014, Soares 2018, Ehri (várias), Adams 2006, PNA-2019 (documento original), RENABE 2021, Naschold 2016.
  - Áreas não cobertas pelo livro: TTS em alfabetização infantil, mascotes/parasocial learning, IA generativa em educação. Kucirkova/Littleton/Cremin 2017 é candidata prioritária.
  - Caps do livro não aprofundados: 3, 4, 6, 7, 8, 10, 13, 14, 17, 19, 20, 21, 22.
- **Status do wiki após esta ingestão**: 2 fontes, 29 conceitos, 11 entidades, 3 páginas de pesquisa, 3 páginas de engenharia. Operações Decide continuam destravadas, agora com repertório teórico mais robusto para sustentar rastreabilidade pedagógica.

## [2026-06-13] ingest | web-bondi-2022-grafomotricidade + web-bretz-2025-tracado-pre-escolar

- Início da **Fase 0** do plano de evolução pedagógica do MVP (`/Users/startse/.claude/plans/preciso-analisar-todo-do-streamed-wreath.md`): pesquisa web para fechar lacunas antes de criar ADRs sobre touch/traçado.
- Tema 1 (motricidade fina + traçado em 4–6 anos) coberto por **duas fontes complementares**:
  - [[web-bondi-2022-grafomotricidade]] — peer-reviewed (Am. J. Human Biology, DOI 10.1002/ajhb.23758), 6–8 anos, fornece definições operacionais de motor fino vs grafomotricidade e endossa explicitamente tablet em contexto educacional.
  - [[web-bretz-2025-tracado-pre-escolar]] — literatura cinza (Edutopia + Learning Without Tears), 3–5 anos, fornece sequência desenvolvimental (pré-K → kindergarten) e alerta contra traçado prematuro.
- Conceito criado (1 stub): [[grafomotricidade]] — distinguindo motor fino, controle motor e grafomotricidade conforme Bondi et al.
- Convergência teórica registrada: Bretz (2025) e [[maria-regina-maluf]] (Cap 5, livro 2022) **concordam** que traçado formal de letras é apropriado a partir do kindergarten (≥5 anos), com motor fino lúdico antes. Cross-cultural (BR/EUA) e cross-disciplinar (psicologia educacional / terapia ocupacional). **Sustenta diretamente** a futura ADR [[abordagem-didatica-dual-progressiva]].
- [[index]] atualizado: 2 novas fontes na seção "Fontes ingeridas"; nova subseção "Motor e grafomotricidade" em Conceitos.
- Lacunas remanescentes do tema 1: comparação experimental papel vs tablet (Bondi endossa tablet mas sem comparação direta), validação automática de traçado (sem fonte ainda).
- **Próximo passo**: tema 2 da Fase 0 — escrita à mão vs digital em alfabetização inicial (Mangen, Velay, Longcamp).

## [2026-06-13] ingest | web-kiefer-2015 + web-vandermeer-2024

- Tema 2 da Fase 0 (escrita à mão vs digital em alfabetização) coberto por duas fontes peer-reviewed convergentes:
  - [[web-kiefer-2015-handwriting-vs-typing-preescolar]] — Advances in Cognitive Psychology, DOI 10.5709/acp-0178-7. RCT com **pré-escolares alemães de 4a10m a 6a3m** (faixa-alvo direta do projeto). Handwriting venceu typing em escrita de palavras (d=0,76, p=0,048), com tendência em leitura. Sustenta acoplamento ação-percepção. **Não testou tablet.**
  - [[web-vandermeer-2024-eeg-handwriting-tablet]] — Frontiers in Psychology, DOI 10.3389/fpsyg.2023.1219945. EEG 256 eletrodos. Handwriting (caneta digital em Microsoft Surface) produziu 32 clusters de conectividade theta/alpha vs zero no typing. **Afirma explicitamente equivalência entre caneta tradicional e caneta digital para aprendizado**. Recomenda exposição precoce a crianças.
- **Síntese cross-fontes**: traçar com caneta digital (ou potencialmente dedo, com cautela) sobre tablet **preserva o componente grafomotor** que Kiefer mostrou ser benéfico em pré-escolares, e Van der Meer mostrou em adultos via EEG. Esta é a base neurocientífica + comportamental que sustenta o LetterTracer como peça central do MVP.
- **Lacuna mapeada**: caneta digital × dedo no tablet não é comparado diretamente em nenhuma fonte ingerida até agora. Decisão de UX (suportar ambos, preferir caneta) será registrada em ADR com essa lacuna explícita.
- [[index]] atualizado com as 2 novas fontes.
- **Próximo passo**: tema 3 da Fase 0 — UX de touchscreen para crianças 4–6 anos (Hourcade, Read).

## [2026-06-13] ingest | web-sherwin-nielsen-2019-ux-criancas

- Tema 3 da Fase 0 (UX touchscreen para 4–6 anos) coberto por [[web-sherwin-nielsen-2019-ux-criancas]] — síntese baseada em testes longitudinais de UX da Nielsen Norman Group. Cobre faixa jovem (3–5) e intermediária (6–8) com diretrizes operacionais: tipografia mínima 14pt, gestos simples (tap dominante), metáforas do mundo real, feedback sensorial imediato, navegação redundante, segmentação etária estreita.
- Limitações reconhecidas: literatura cinza, não trata traçado de letras especificamente, sizing em pixel-web (cruzar com Material Design 48dp / Apple HIG 44pt para tablet).
- Tentativas que falharam para este tema: Sesame Workshop 2012 (PDF binário não-extraível via WebFetch), ResearchGate TIDRC framework (403). NN/g foi suficiente para destravar a ADR [[interface-infantil-toque-tipografia]].
- [[index]] atualizado.
- **Próximo passo**: tema 4 da Fase 0 — evidência empírica de apps de letter tracing.

## [2026-06-13] ingest | web-chmiliar-2017-ipad-tracing-pre-escolar

- Tema 4 da Fase 0 (evidência empírica de apps de letter tracing) coberto por [[web-chmiliar-2017-ipad-tracing-pre-escolar]] — Frontiers in Psychology, DOI 10.3389/fpsyg.2017.00660. Estudo de caso múltiplo com 8 crianças 3–5 anos durante 21 semanas, todas com melhorias substanciais em letter tracing usando iPad.
- Achado-chave para o MVP: tracing em tablet (com dedo) produz ganhos comportamentais reais em pré-escolares. Citação interna do estudo a Patchan & Puranik (2016) atribui parte do efeito a haptic feedback do dedo sobre superfície.
- Referência adicional coletada no search (não ingerida como página): Kim, Gilbert, Yu, Gale (2021), *Measures Matter: A Meta-Analysis of the Effects of Educational Apps on Preschool to Grade 3 Children's Literacy and Math Skills*, AERA Open, 10.1177/23328584211004183. Meta-análise de 36 estudos / 285 effect sizes com média ponderada **d=+0,31** em achievement geral. Fonte completa não acessível via WebFetch (paywall SAGE / ERIC PDF binário). Será citada como apoio na ADR de touch.
- [[index]] atualizado.
- **Próximo passo**: tema 5 da Fase 0 — BNCC Educação Infantil 4–6 anos (campo "Escuta, fala, pensamento e imaginação").

## [2026-06-13] ingest | web-bncc-2018-educacao-infantil

- Tema 5 da Fase 0 (BNCC Educação Infantil) coberto **parcialmente** por [[web-bncc-2018-educacao-infantil]] — status: stub. PDF oficial do MEC inacessível via WebFetch (403 + PDFs binários). Página construída a partir de Nova Escola e síntese cruzada de fontes secundárias.
- Conteúdo confirmado: texto integral do objetivo EI03EF01 ("Expressar ideias, desejos e sentimentos sobre suas vivências, por meio da linguagem oral e escrita (escrita espontânea), de fotos, desenhos e outras formas de expressão").
- Lacunas marcadas explicitamente: textos integrais dos objetivos EI03EF02–EI03EF09, princípios gerais do campo, transição EI→EF. Página tem plano de fechamento via ingestão de PDF da BNCC caso o usuário forneça em `fontes/pdf/`.
- Síntese suficiente para sustentar ADR [[abordagem-didatica-dual-progressiva]]: BNCC **não prevê alfabetização formal** na Educação Infantil; foco é brincadeira, oralidade, rimas/aliterações, escrita espontânea. Forte convergência cross-cultural com Bretz (EUA, OT) e Maluf (BR, psicologia educacional).
- [[index]] atualizado.
- **Próximo passo**: tema 6 da Fase 0 — ordem ideal de introdução de pares grafema-fonema em PT-BR.

## [2026-06-13] ingest | tema 6 (fonema-grafema PT-BR) — cobertura parcial sem nova fonte

- Tema 6 da Fase 0 (ordem de introdução de pares grafema-fonema em PT-BR) **NÃO** produziu nova página de fonte. PDFs acadêmicos (educapes.capes.gov.br) chegaram como binários não-extraíveis; portais práticos (Alfa e Beto, Saber Tecnologias) não tinham sequência didática estruturada.
- **Conteúdo confirmado via search**: PT-BR é alfabético com relação biunívoca fonema-grafema; método fônico parte do mais simples ao mais complexo, começando por vogais; em conformidade com BNCC (sistema de escrita alfabética de natureza fonêmica) e PNA-2019.
- **Citação útil** (João Batista Oliveira, Instituto Alfa e Beto, 2020): "o objetivo principal não é ensinar o 'som' das letras, mas sim ajudar os alunos a compreenderem o princípio alfabético: a ideia de que ao mudar uma letra, muda-se o som."
- **Base já no wiki é suficiente para a ADR de progressão curricular**: [[principio-alfabetico]] + [[grafema]] (com Scliar-Cabral sobre transparência PT-BR) + [[consciencia-fonologica]] + [[pna-2019]] cobrem o terreno teórico.
- **Lacuna registrada**: ingerir PNA-2019 (documento oficial do MEC) ou Manual da Consciência Fonêmica (J.B. Oliveira) como fonte primária quando o PDF estiver acessível em `fontes/pdf/`. Mapeado para futuro lint.
- **Fase 0 do plano de evolução pedagógica do MVP CONCLUÍDA** com 6 fontes web ingeridas (5 plenas + 1 stub BNCC + 1 conceito novo). Próxima fase: **Fase 1 — criar ADRs prioritárias em `wiki/decisoes/`**.

## [2026-06-13] decide | 9 ADRs primárias do plano de evolução do MVP

- **Fase 1 do plano CONCLUÍDA**: 9 ADRs criadas em `wiki/decisoes/`, todas com frontmatter completo (`tipo: decisao`, `derivado_de:` obrigatório listando wikilinks que justificam) e seções **Contexto**, **Opções consideradas**, **Decisão**, **Rastreabilidade pedagógica**, **Consequências**, **Revisão futura** conforme `[[CLAUDE]]` §11.
- **ADR pivotal**: [[abordagem-didatica-dual-progressiva]] — resolve a tensão Parte I × Maluf via dois modos do app (jogos de som 4–5, traçar letras 5–6), com triangulação cross-cultural ([[web-bretz-2025-tracado-pre-escolar|Bretz]], [[web-bncc-2018-educacao-infantil|BNCC]], [[maria-regina-maluf|Maluf]]) + base empírica ([[web-kiefer-2015-handwriting-vs-typing-preescolar|Kiefer]], [[web-vandermeer-2024-eeg-handwriting-tablet|Van der Meer]], [[web-chmiliar-2017-ipad-tracing-pre-escolar|Chmiliar]]).
- **ADRs pedagógicas (5)**: pivotal + [[fluxo-apresentacao-palavra-modo-tracar]] + [[fluxo-apresentacao-modo-jogos-de-som]] + [[feedback-de-voz-incentivo]] + [[progressao-curricular-fonemas-palavras]].
- **ADRs de engenharia (4)**: [[dispositivo-alvo-tablet-touch]] + [[interface-infantil-toque-tipografia]] + [[interacao-tactil-tracado-pontilhado]] + [[geracao-imagem-objeto-referente]].
- **[[index]]** atualizado: nova subseção "Decisões / Pedagógicas (ordem causal)" e "De engenharia (dependentes das pedagógicas)".
- **ADRs secundárias adiadas** (decisões já dadas pela Parte I, registro formal sem reabertura): `stack-frontend-react-vite.md`, `provedor-tts-elevenlabs.md`, `provedor-backend-supabase.md`. Não bloqueiam Fase 2.
- **Sub-ADRs futuras identificadas** (lacunas explícitas registradas nas próprias ADRs):
  - `criterio-prontidao-modo-tracar.md` — como decidir transição entre modos
  - `personagem-mascote-dinossauro.md` — design do Dino (estados, expressões, momentos de intervenção)
  - `provedor-geracao-imagem.md` — DALL-E vs Imagen vs SDXL para o pipeline de pré-geração
- **Próximo passo**: Fase 2 — refactor do código MVP. Subfases 2.1 (Fundação touch) e 2.2 (LetterTracer) são os marcos de maior impacto e independência. Aguardar aprovação do usuário antes de iniciar.

## [2026-06-13] spec | 24 specs criadas para Fase 2 do refactor

- **Reescopo da Fase 2**: usuário pediu criar **Specs das tasks** antes de iniciar refactor. Refactor em si vira Fase 3 (sessão seguinte).
- **Fase 2 CONCLUÍDA**: 24 specs atômicos em `wiki/engenharia/specs/`, granularidade ~1 PR por spec, com frontmatter completo (`tipo: spec`, `adr_pai:` obrigatório, `depends_on:` para DAG, `estimativa:` S/M/L, `status: pendente`).
- **Cada spec contém**: contexto + ADR pai, objetivo, escopo (in/out), critérios de aceitação testáveis, arquivos novos/modificados com paths, dependências precedentes, plano de verificação detalhado (comandos npm, MCP browser, testes manuais), rastreabilidade pedagógica explícita, riscos.
- **Distribuição por subfase**:
  - 2.1 Fundação touch (3): [[spec-viewport-touch-action]], [[spec-design-system-tokens]], [[spec-use-touch-safe]]
  - 2.2 LetterTracer (4): [[spec-letter-tracer-base]], [[spec-letter-tracer-validacao]], [[spec-letter-tracer-feedback-visual]], [[spec-corpus-svg-paths]]
  - 2.3 Reorganização (3): [[spec-perfil-aluno-store]], [[spec-seletor-modo]], [[spec-rotas-app]]
  - 2.4 Fluxo traçar (3): [[spec-maquina-estados-tracar]], [[spec-decomposicao-fonetica-visual]], [[spec-letter-tracer-narration]]
  - 2.5 Jogos de som (4): [[spec-sound-games-mae]], [[spec-rhyme-game]], [[spec-initial-phoneme-game]], [[spec-segmentation-game]]
  - 2.6 Imagens (2): [[spec-pipeline-geracao-imagens]], [[spec-corpus-palavras-real]]
  - 2.7 Telemetria (2): [[spec-supabase-telemetria-schema]], [[spec-telemetria-cliente]]
  - 2.8 Polimento (3): [[spec-acessibilidade]], [[spec-onboarding-dino]], [[spec-pwa-cache]]
- **Distribuição por estimativa**: S=8 · M=12 · L=4.
- **Caminho crítico** (7 specs em série): design-tokens → letter-tracer-base → letter-tracer-validacao → letter-tracer-feedback-visual → letter-tracer-narration → maquina-estados-tracar → decomposicao-fonetica-visual.
- **17 specs paralelizáveis** em tracks independentes, podendo iniciar simultaneamente.
- [[index]] atualizado: nova seção "Specs do refactor" sob Engenharia, com lista por subfase e caminho crítico destacado.
- **Próximo passo**: Fase 3 — executar refactor. Início sugerido em paralelo: SPEC-01, SPEC-02, SPEC-03, SPEC-08, SPEC-18, SPEC-20 (todos independentes ou de dependência mínima).

## [2026-06-13] lint | 11 achados (8 P0/P1 corrigíveis + 3 estruturais)

- Primeiro lint do vault após Fases 0–2 do plano de evolução. Relatório completo em [[lint/2026-06-13]].
- **Saúde dos invariantes duros: ✅** 9/9 ADRs com `derivado_de` + rastreabilidade; 24/24 specs com `adr_pai` + critérios. §14 (rastreabilidade) respeitado em toda a cadeia.
- **8 wikilinks quebrados** identificados (todos corrigíveis em <30 min):
  - P0 mecânicos: `[[Sintese-de-voz-neural]]` (typo), `[[bondi-2022]]` (sem prefixo `web-`), `[[bretz-2025-tracado-pre-escolar]]` em 2 lugares (sem `web-`), `[[decisoes/]]` (referência a pasta).
  - P1 conceitos/entidades faltando: `[[Giasson]]`, `[[autoconceito-leitor]]`, `[[educacao-infantil]]`.
- **Conceito faltante crítico**: `engajamento` mencionado em 4 fontes (incluindo [[pdf-alfabetiza-ia-parte-1]] e [[pdf-leitura-escrita-interdisciplinar]]) — é variável central da hipótese, mas sem página própria.
- **Falsos positivos de órfãos** (6 páginas em `pesquisa/*` e `engenharia/*`): revela **inconsistência de convenção** path-form vs basename em wikilinks. Recomendação: padronizar para basename.
- **Schema gap**: `tipo: meta` usado para trackers/documentos (pesquisa, engenharia), além das páginas-âncora previstas em §6. Avaliar adicionar tipo `documento` ao schema.
- **Schema gap menor**: `tipo: spec` introduzido na sessão de hoje e usado em 24 páginas, mas não consta em §6 do schema.
- **Aliases SPEC-XX não-portáveis** (9 ocorrências): `[[SPEC-04]]` funciona no Obsidian mas não em viewers genéricos. Recomendado: `[[spec-letter-tracer-base|SPEC-04]]`.
- **Próximas fontes prioritárias mapeadas**: PNA-2019 oficial, Manual da Consciência Fonêmica (Alfa e Beto), Patchan & Puranik 2016 (haptic feedback iPad), Mangen/Velay/Longcamp.
- **Próximo passo do lint**: aguardar decisão do usuário sobre corrigir P0/P1 imediatamente (≤30min) ou consolidar com a Fase 3 do plano de evolução.

## [2026-06-13] refactor | correção dos P0/P1 do lint

- Usuário aprovou correção. **Todos os P0 + P1 do lint de hoje foram aplicados.**
- **4 páginas novas criadas**:
  - [[engajamento]] (conceito, status: rascunho) — variável central da hipótese, com 3 camadas operacionais (comportamental, afetivo, cognitivo) e proxies para pré/pós-teste; fontes: [[pdf-alfabetiza-ia-parte-1]], [[pdf-leitura-escrita-interdisciplinar]], [[web-chmiliar-2017-ipad-tracing-pre-escolar]], [[web-sherwin-nielsen-2019-ux-criancas]].
  - [[autoconceito-leitor]] (conceito, status: stub) — identidade leitora específica, distinta de [[autoestima-alfabetizacao]]; Cap 15 (Andersen).
  - [[giasson]] (entidade, status: stub) — Jocelyne Giasson, modelo de leitura 1993 (texto × contexto × leitor); fonte primária a ingerir.
  - [[educacao-infantil]] (conceito, status: stub) — primeira etapa da Educação Básica brasileira; 5 campos de experiência da BNCC; faixa-alvo do MVP.
- **5 wikilinks quebrados corrigidos**:
  - `engenharia/integracao-elevenlabs.md`: `[[Sintese-de-voz-neural]]` → `[[sintese-de-voz-neural|Síntese de voz neural]]`
  - `conceitos/grafomotricidade.md`: `[[bondi-2022|Bondi et al. (2022)]]` → `[[web-bondi-2022-grafomotricidade|Bondi et al. (2022)]]`
  - `conceitos/grafomotricidade.md`: 2× `[[bretz-2025-tracado-pre-escolar|Bretz (2025)]]` → `[[web-bretz-2025-tracado-pre-escolar|Bretz (2025)]]`
  - `fontes/web-bondi-2022-grafomotricidade.md`: 2× `[[bretz-2025-tracado-pre-escolar...]]` → `[[web-bretz-2025-tracado-pre-escolar...]]`
  - `pesquisa/metodologia.md`: `(decisão em [[decisoes/]])` → `(decisão em ADR futura — ver [[index]] § Decisões)`
  - `fontes/pdf-leitura-escrita-interdisciplinar.md`: `[[Giasson]]` → `[[giasson|Giasson]]` (portabilidade case-insensitive)
- **[[index]] atualizado**: novas entradas em "Cluster engajamento (afetivo)" ([[engajamento]], [[autoconceito-leitor]]), "Linguagem e letramento" ([[educacao-infantil]]), e "Pessoas" ([[giasson]]).
- **Estado final do lint**: zero wikilinks quebrados reais. Os warnings remanescentes do script estrito são todos **falsos positivos**:
  - SPEC-XX aliases (resolve via frontmatter no Obsidian) — P2 do relatório
  - Path-form wikilinks (`engenharia/mascote`, `pesquisa/metodologia` etc) — convenção a padronizar (P2 do relatório)
  - Citações textuais dos próprios bugs no log.md e lint/2026-06-13.md — documentação histórica, não devem ser flagged
- **Itens P2/P3 não tratados nesta rodada** (registrados no relatório [[lint/2026-06-13]] para revisão futura):
  - Padronizar convenção de wikilinks (basename vs path)
  - Adicionar `|SPEC-XX` em 9 referências cruzadas entre specs
  - Atualizar §6 do schema (`CLAUDE.md`) mencionando `tipo: spec` formalmente
  - Avaliar tipo `documento`/`tracker` para `engenharia/*` e `pesquisa/*`

## [2026-06-13] schema + refactor | P2/P3 do lint aplicados

- **CLAUDE.md atualizado**:
  - **§6** ganhou dois tipos novos:
    - `spec` — Especificação de task de engenharia em `wiki/engenharia/specs/`. Frontmatter adicional obrigatório (`id`, `adr_pai`, `depends_on`, `estimativa`, `status`) e seções (`## Critérios de aceitação`, `## Plano de verificação`, `## Rastreabilidade pedagógica`).
    - `documento` — Tracker vivo de pesquisa ou engenharia (`wiki/pesquisa/`, `wiki/engenharia/`), separando-os do guarda-chuva `meta` que ficou reservado para páginas-âncora (index, log, lint, sobre-o-projeto, problematica).
  - **§7** ganhou diretrizes de wikilinks: (a) preferir basename a path (`[[mascote]]` em vez de `[[engenharia/mascote]]`); (b) usar display form `[[slug|Display]]` quando o nome exibido difere do slug, em vez de depender de aliases do frontmatter.
- **6 páginas migradas `tipo: meta` → `tipo: documento`**: `engenharia/arquitetura.md`, `engenharia/integracao-elevenlabs.md`, `engenharia/mascote.md`, `pesquisa/cronograma.md`, `pesquisa/metodologia.md`, `pesquisa/revisao-literatura.md`.
- **Wikilinks path-form → basename**: 6 slugs convertidos em todos os arquivos do wiki (exceto `log.md` e `lint/2026-06-13.md` que citam o problema textualmente). Substituições aplicadas via `sed -i` com `find -exec`:
  - `[[engenharia/arquitetura]]` → `[[arquitetura]]`
  - `[[engenharia/integracao-elevenlabs]]` → `[[integracao-elevenlabs]]`
  - `[[engenharia/mascote]]` → `[[mascote]]`
  - `[[pesquisa/cronograma]]` → `[[cronograma]]`
  - `[[pesquisa/metodologia]]` → `[[metodologia]]`
  - `[[pesquisa/revisao-literatura]]` → `[[revisao-literatura]]`
- **SPEC-XX → display form**: 9 referências entre specs convertidas para portabilidade fora do Obsidian:
  - `[[SPEC-01]]` → `[[spec-viewport-touch-action|SPEC-01]]`
  - `[[SPEC-04]]` → `[[spec-letter-tracer-base|SPEC-04]]` (4 ocorrências)
  - `[[SPEC-05]]` → `[[spec-letter-tracer-validacao|SPEC-05]]` (2 ocorrências)
  - `[[SPEC-06]]` → `[[spec-letter-tracer-feedback-visual|SPEC-06]]`
  - `[[SPEC-08]]` → `[[spec-perfil-aluno-store|SPEC-08]]`
  - `[[SPEC-20]]` → `[[spec-supabase-telemetria-schema|SPEC-20]]`
- **Lint pós-correção**: **zero wikilinks quebrados reais**. Os 26 warnings remanescentes do grep estrito são todos citações textuais nos arquivos `log.md` e `lint/2026-06-13.md` (documentação histórica dos problemas como exemplos) — não devem ser flagged em futuros lints.
- **Schema agora cobre todo o vocabulário em uso**: 8 tipos formais (`fonte`, `conceito`, `entidade`, `decisao`, `spec`, `documento`, `sintese`, `meta`).
