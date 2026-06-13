---
tipo: spec
titulo: Tela seletor de modo + rota /modo
id: SPEC-09
dominio: engenharia
status: pendente
estimativa: S
prioridade: alta
criado: 2026-06-13
atualizado: 2026-06-13
adr_pai: ["[[abordagem-didatica-dual-progressiva]]", "[[interface-infantil-toque-tipografia]]"]
conceitos: ["[[motivacao-leitora]]"]
depends_on: ["[[spec-perfil-aluno-store]]", "[[spec-design-system-tokens]]"]
tags: [spec, refactor, ui, navegacao, modo-dual, mvp]
aliases: [SPEC-09]
---

# SPEC-09 — Tela seletor de modo + rota `/modo`

## Contexto

A [[abordagem-didatica-dual-progressiva]] precisa de um ponto de **entrada visível** onde a criança (ou responsável/professor) escolhe o modo da sessão. [[spec-perfil-aluno-store|SPEC-08]] entrega a lógica; esta spec entrega a UI.

A interface respeita os tokens de [[interface-infantil-toque-tipografia]] e os princípios de [[motivacao-leitora]] (visual atraente, Dino como guia).

## Objetivo

Tela `/modo` com dois cartões grandes (Jogos de Som / Traçar Letras) que a criança toca para entrar no modo. Dino narra a escolha. Indicação visual do modo sugerido. Botão pequeno "Mudar" para responsável forçar outro modo (sem confirmação extra — escolha do adulto é soberana).

## Escopo

### Dentro
- Página `src/pages/SelectMode.tsx` registrada em rota `/modo`.
- Dois cartões grandes (≥256×256px) com ilustração + nome do modo + tap target ≥56dp.
- Dino visível, narrando: "Você quer brincar com sons ou desenhar letras?".
- Cartão do modo sugerido tem destaque visual sutil (animação suave, halo) — não bloqueia o outro.
- Selecionar um cartão: atualiza `studentStore.activeMode` (ou mantém 'auto' se for o sugerido) e navega para a rota do modo.
- Header com nome do aluno e idade visíveis discretamente para o responsável.
- Sem confirmação dupla — toque grande é confirmação suficiente.

### Fora
- Implementar conteúdo dos modos — outras specs.
- Persistir escolha entre sessões (já está no studentStore).
- Onboarding inicial — [[spec-onboarding-dino]].

## Critérios de aceitação

- [ ] Rota `/modo` registrada em `App.tsx`.
- [ ] Dois cartões renderizados com tokens do design system.
- [ ] Hit target dos cartões ≥56dp (medido).
- [ ] Dino com áudio de boas-vindas reproduz ao montar (consome NarrationContext existente).
- [ ] Cartão do modo sugerido tem indicação visual diferenciada.
- [ ] Toque navega para rota correta (`/jogos-de-som` ou `/tracar` — temporariamente para placeholder se [[spec-rotas-app]] ainda não estiver pronto).
- [ ] Acessibilidade: aria-label nos cartões, foco visível por teclado.
- [ ] Funciona em tablet paisagem sem scroll.

## Arquivos

### Novos
- `fontes/codigo/alfabetizIA-code/src/pages/SelectMode.tsx`
- `fontes/codigo/alfabetizIA-code/src/components/student/ModeCard.tsx`

### Modificados
- `fontes/codigo/alfabetizIA-code/src/App.tsx` (registrar rota)

## Dependências (specs precedentes)
- [[spec-perfil-aluno-store]] — selectors de modo sugerido / efetivo.
- [[spec-design-system-tokens]] — tokens visuais.

## Plano de verificação

1. `npm run dev` → navegar para `/modo`.
2. Verificar Dino falando + dois cartões visíveis.
3. DevTools: medir hit target dos cartões.
4. Tocar cartão → verificar navegação correta e atualização do store.
5. Mudar idade no Redux DevTools → halo no cartão sugerido muda.
6. Capturar screenshot via MCP browser em paisagem.

## Rastreabilidade pedagógica

A escolha do modo é o **gateway pedagógico** do app. A interface respeita autonomia da criança (toque direto, sem dropdown) e do adulto (override transparente). [[motivacao-leitora]] alimenta o engajamento visual e narrativo da escolha.

## Riscos

- Criança pode escolher sempre o mesmo modo (favorito), perdendo benefício do dual. Mitigação na Parte II: responsável pode forçar modo via override; telemetria revela padrões.
- Cartão "Traçar Letras" pode parecer mais "sério" e desencorajar criança de 4 anos. Ilustração precisa ser igualmente convidativa nos dois.
