---
tipo: conceito
titulo: Engajamento
dominio: ambos
status: rascunho
criado: 2026-06-13
atualizado: 2026-06-13
fontes: ["[[pdf-alfabetiza-ia-parte-1]]", "[[pdf-leitura-escrita-interdisciplinar]]", "[[web-chmiliar-2017-ipad-tracing-pre-escolar]]", "[[web-sherwin-nielsen-2019-ux-criancas]]"]
derivado_de: []
tags: [afetivo, comportamental, hipotese, variavel-central, motivacao]
aliases: [engagement, envolvimento]
---

# Engajamento

Variável **central** da hipótese da [[problematica]]:

> "A combinação de estímulos auditivos de alta qualidade, reforço visual e uma narrativa lúdica conduzida por um personagem aumenta o **engajamento** e favorece a retenção das associações fonema–grafema em comparação a materiais estáticos." (Parte I, p. 2)

Apesar de ser termo nuclear do projeto, **não há definição operacional única** na literatura ingerida. Esta página consolida o entendimento de trabalho.

## Definição operacional adotada

Engajamento na faixa 4–6 anos opera em **três camadas** observáveis no MVP:

1. **Comportamental** — tempo de permanência na tela, número de tentativas voluntárias, ausência de evitamento. Medível via [[spec-telemetria-cliente|telemetria]] (tempo por turno, abandono).
2. **Afetivo** — expressões verbais e faciais positivas/neutras durante a tarefa. Observável diretamente em sessão piloto; difícil de instrumentar no app.
3. **Cognitivo** — esforço aplicado (refazer traço falho, ouvir fonemas novamente), perseverança diante de dificuldade. Aproximável via taxa de "tentar de novo" voluntária.

## Convergências com a literatura ingerida

- **[[pdf-leitura-escrita-interdisciplinar]]** (Cap 12, Knupp et al.; Cap 11) trata engajamento como **cluster afetivo** — interconectado com [[motivacao-leitora]], [[autoestima-alfabetizacao]], [[autoeficacia]] e [[gosto-pela-leitura]]. Engajamento não é variável isolada; é o estado observável que emerge desses construtos quando alinhados.
- **[[web-chmiliar-2017-ipad-tracing-pre-escolar]]**: o estudo de iPad em pré-escolares relatou "engajamento alto" como achado central, qualificado por escolha + multimodalidade.
- **[[web-sherwin-nielsen-2019-ux-criancas]]**: animação + som + interatividade direta são fatores diretos de engajamento na faixa 3–5; ausência deles produz abandono observável.
- **[[pdf-alfabetiza-ia-parte-1|Parte I]]**: invoca engajamento como variável dependente sem definição operacional — esta lacuna foi registrada e está sendo fechada por esta página + páginas do cluster afetivo.

## Relação com o MVP

O modo dual ([[abordagem-didatica-dual-progressiva]]) é uma decisão de **proteção do engajamento**: forçar criança de 4 anos a traçar (modo errado para a idade) é o cenário de risco identificado em [[web-bretz-2025-tracado-pre-escolar|Bretz]] e [[maria-regina-maluf|Maluf]] — produziria desengajamento e potencialmente aversão.

Os padrões de fala do Dino ([[feedback-de-voz-incentivo]]) são desenhados especificamente para **sustentar engajamento sob falha** (3-strikes-then-celebrate em vez de bloqueio).

A [[spec-telemetria-cliente]] captura proxies comportamentais de engajamento como input primário para a Parte II — sem isso, a hipótese da [[problematica]] não é mensurável.

## Distinção de conceitos vizinhos

- **vs [[motivacao-leitora]]**: motivação é o substrato (o "querer"); engajamento é o estado observável quando a motivação está presente E há tarefa adequada.
- **vs [[autoeficacia]]**: autoeficácia é crença sobre a própria capacidade; alta autoeficácia sustenta engajamento, mas engajamento pode ocorrer transitoriamente sem autoeficácia consolidada (ex: novidade lúdica).
- **vs [[gosto-pela-leitura]]**: gosto é traço duradouro; engajamento é estado momentâneo.

## Operacionalização para pré/pós-teste

Proxies sugeridos para a Parte II (a refinar):

- **Tempo médio por sessão** antes de pedir pausa.
- **Razão tentativas / palavras completadas** (mais tentativas voluntárias = mais engajamento; abandono = baixo).
- **Razão "tentar de novo" / falhas** (escolha de repetir vs aceitar avanço com elogio protetivo).
- **Frequência de sessões espontâneas** por semana (se a criança pede para abrir o app).

Estas métricas são logadas via [[spec-supabase-telemetria-schema]].
