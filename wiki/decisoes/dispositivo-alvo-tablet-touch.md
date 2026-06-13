---
tipo: decisao
titulo: Dispositivo-alvo do MVP — tablet com touch como primário
dominio: engenharia
status: rascunho
criado: 2026-06-13
atualizado: 2026-06-13
fontes: ["[[pdf-alfabetiza-ia-parte-1]]", "[[web-bondi-2022-grafomotricidade]]", "[[web-vandermeer-2024-eeg-handwriting-tablet]]", "[[web-chmiliar-2017-ipad-tracing-pre-escolar]]", "[[web-sherwin-nielsen-2019-ux-criancas]]"]
derivado_de: ["[[problematica]]", "[[abordagem-didatica-dual-progressiva]]", "[[grafomotricidade]]", "[[aprendizagem-multissensorial]]", "[[amplitude-visuoatencional]]"]
tags: [adr, dispositivo, tablet, touch, ux-infantil]
aliases: [adr-tablet, dispositivo-alvo]
---

# ADR — Dispositivo-alvo: tablet com touch (e caneta opcional) como primário

## Contexto

A [[pdf-alfabetiza-ia-parte-1|Parte I]] descreve o MVP como "aplicação web em React" mas **não especifica o dispositivo-alvo de uso pela criança**. O fluxo de uso descrito (criança em contato direto com a interface, escolha de palavras, recebimento de áudio, etc.) deixa em aberto se será mouse+teclado (desktop), touch (tablet/celular) ou misto.

A decisão [[abordagem-didatica-dual-progressiva]] introduz traçado de letras como interação central do modo "Traçar Letras". O traçado tem requisitos físicos que diferem fortemente entre dispositivos: precisão de pointer, área de superfície disponível, conforto postural de uma criança de 5–6 anos, suporte a caneta digital.

## Opções consideradas

### Opção 1 — Desktop com mouse/teclado
- **Prós**: hardware já existente em muitas escolas; menor custo se reaproveitar parque instalado.
- **Contras**: mouse é altamente abstrato para crianças pré-escolares ([[web-sherwin-nielsen-2019-ux-criancas|NN/g]] documenta que **direct-touch supera mouse** nessa faixa); postura sentada em mesa adulta inadequada; **traçado com mouse é inviável** para crianças de 4–6 anos.
- **Rastreabilidade**: contradiz NN/g e [[grafomotricidade]] (controle motor de precisão em mouse exige maturação maior que touch direto).

### Opção 2 — Smartphone (touch pequeno)
- **Prós**: ubíquo, baixo custo, gestos touch nativos.
- **Contras**: tela pequena viola [[amplitude-visuoatencional]] (espaçamento generoso impossível); hit targets recomendados (Material 48dp) deixariam apenas 3–4 elementos por tela; traçado em tela pequena com dedo grosso reduz precisão e prazer.
- **Rastreabilidade**: contraindicado por amplitude visuoatencional e por restrições físicas de traçado.

### Opção 3 — Tablet com touch (dedo) primário, caneta opcional (recomendada)
- **Prós**:
  - **Toque direto** (não-mediado) é o paradigma mais natural para 3–5 anos ([[web-sherwin-nielsen-2019-ux-criancas|NN/g]]).
  - **Área de tela suficiente** para hit targets generosos e tipografia ampla.
  - **Evidência empírica direta**: [[web-chmiliar-2017-ipad-tracing-pre-escolar|Chmiliar (2017)]] documentou ganhos em tracing de letras em iPad em pré-escolares; [[web-bondi-2022-grafomotricidade|Bondi (2022)]] endossa tablets em "educational perspective"; [[web-vandermeer-2024-eeg-handwriting-tablet|Van der Meer (2024)]] mostrou caneta digital em tablet equivalente à caneta tradicional.
  - **Caneta digital** (quando disponível) preserva integralmente o componente grafomotor que [[web-kiefer-2015-handwriting-vs-typing-preescolar|Kiefer (2015)]] mostrou crítico em pré-escolares.
  - **Postura**: tablet sobre mesa ou no colo permite ergonomia infantil.
- **Contras**: parque instalado em escolas brasileiras é menor que desktops; custo unitário maior que celular; necessita garantir que o app degrade graciosamente para uso com dedo (caneta nem sempre disponível).
- **Rastreabilidade**: completa — três fontes peer-reviewed convergem.

### Opção 4 — Multi-dispositivo (desktop + tablet)
- **Prós**: máxima cobertura.
- **Contras**: dobra o esforço de UX; traçado em desktop continua inviável; sem ganho real.
- **Rastreabilidade**: não há fonte que justifique sustentar desktop como primário; melhor cobrir desktop apenas como fallback de testagem.

## Decisão

**Adotamos a Opção 3 — Tablet com touch (dedo) como primário, caneta digital opcional.**

- **Dispositivo-alvo primário**: tablet (iPad ou Android) em orientação preferencial paisagem, ~10 polegadas.
- **Input primário**: dedo (touch direto). Suporte a **caneta digital** (Apple Pencil, Samsung S Pen, canetas ativas/passivas) quando disponível — sem requerê-la.
- **Fallback**: desktop com mouse permitido apenas para desenvolvimento e validação técnica; **não é alvo de teste com criança**.
- **Modo traçar**: deve detectar tipo de pointer (`PointerEvent.pointerType`) e ajustar tolerância de validação — caneta permite mais precisão; dedo demanda tolerância maior.

## Rastreabilidade pedagógica

A hipótese da [[problematica]] depende de integração multissensorial som + imagem + narrativa. O tablet:
- Habilita o canal **cinestésico** ([[aprendizagem-multissensorial]]) via traçado, validado por [[web-vandermeer-2024-eeg-handwriting-tablet|Van der Meer (2024)]] e [[web-kiefer-2015-handwriting-vs-typing-preescolar|Kiefer (2015)]].
- Preserva **toque direto** que [[web-sherwin-nielsen-2019-ux-criancas|NN/g]] descreve como natural para 3–5 anos.
- Permite **escala tipográfica** alinhada a [[amplitude-visuoatencional]] (espaçamento generoso, contraste alto, foco visual único).

A [[abordagem-didatica-dual-progressiva]] **exige** um dispositivo onde o traçado seja viável e prazeroso. Tablet atende; desktop não.

## Consequências

**Positivas:**
- Habilita o modo traçar com base biologicamente fundamentada.
- Permite UX adequada à faixa-alvo sem compromissos.
- Alinha o MVP a parque instalado crescente em escolas (programas como Conectividade na Educação).

**Negativas/Custos:**
- Pesquisa empírica (Parte II) precisa de acesso a tablets durante intervenção. Pode requerer fornecimento ou parceria com escola.
- Layouts responsivos para outros tamanhos de tela são desprioritizados — celular fica como "não suportado" no MVP.
- Logística de teste exige planejamento (tablet pessoal/escolar, atualização do app, autenticação).

**Implicações para outras ADRs:**
- Define a base para [[interface-infantil-toque-tipografia]] (dimensões físicas reais, não pixels de webdesign).
- Define a base para [[interacao-tactil-tracado-pontilhado]] (PointerEvent API, suporte a caneta).
- Implica configuração de viewport e PWA opcional no `index.html` e `vite.config.ts`.

## Revisão futura

Reabrir se:
- Surgir fonte robusta mostrando que dedo em tablet **não** preserva o componente grafomotor (atualmente é assumido por extensão; lacuna explícita).
- A pesquisa empírica revelar que crianças se engajam mais com formato diferente (raríssimo, mas possível).
- O parque instalado de tablets em escolas brasileiras se mostrar inviável e for necessário pivot para mobile com adaptações pesadas.
