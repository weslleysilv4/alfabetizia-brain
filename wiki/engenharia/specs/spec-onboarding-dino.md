---
tipo: spec
titulo: Onboarding curto com Dino na primeira sessão
id: SPEC-23
dominio: ambos
status: pendente
estimativa: S
prioridade: baixa
criado: 2026-06-13
atualizado: 2026-06-13
adr_pai: ["[[feedback-de-voz-incentivo]]", "[[interface-infantil-toque-tipografia]]"]
conceitos: ["[[motivacao-leitora]]"]
depends_on: ["[[spec-rotas-app]]"]
tags: [spec, refactor, onboarding, dino, primeira-sessao, mvp]
aliases: [SPEC-23]
---

# SPEC-23 — Onboarding curto com Dino na primeira sessão

## Contexto

Crianças de 4–6 anos podem se intimidar com app novo. Um onboarding **curto e lúdico**, conduzido pelo Dino, apresenta a navegação principal: Dino, botão "começar", seletor de modo. Aparece **uma vez** (na primeira sessão) e pode ser revisitado via configurações.

## Objetivo

Fluxo de 3-4 telas curtas, conduzido pelo Dino, que ensina a criança a usar os elementos principais da UI antes de abrir o seletor de modo pela primeira vez.

## Escopo

### Dentro
- Componente `<DinoOnboarding onDone={...} />` em `src/components/student/`.
- 3-4 etapas:
  1. **Conhecer o Dino**: Dino aparece, fala "Oi! Eu sou o Dino. Vamos brincar juntos?". Botão grande "Vamos!".
  2. **Apresentar o botão central**: Dino mostra com setinha o botão "Começar" da home. "Quando quiser brincar, toque aqui." Espera toque na seta animada para avançar.
  3. **Apresentar o seletor**: Mostra os dois cartões (jogos/traçar) em miniatura. "Você pode escolher entre brincar com sons OU desenhar letras."
  4. **Fim**: "Vamos começar?" → continua para `/modo`.
- Flag `studentStore.onboardingCompleted` controla exibição.
- Botão "Pular" sutil, sempre visível (para responsável).
- Acessível em `/configuracoes` para repetir.

### Fora
- Treinar adulto/responsável a usar o app (separado).
- Tutorial dentro de cada modo (não necessário com o design atual).

## Critérios de aceitação

- [ ] Onboarding aparece automaticamente na primeira sessão (sem `onboardingCompleted`).
- [ ] 3-4 etapas com falas do Dino + interação simples (botão "próximo" ou tap em alvo destacado).
- [ ] Botão "Pular" sempre visível.
- [ ] Ao completar, `studentStore.onboardingCompleted = true` e navega para `/modo`.
- [ ] Acessível de `/configuracoes` para revisitar.
- [ ] Sem dependência de minijogos ou tracer — funciona isoladamente.

## Arquivos

### Novos
- `fontes/codigo/alfabetizIA-code/src/components/student/DinoOnboarding.tsx`

### Modificados
- `fontes/codigo/alfabetizIA-code/src/pages/StudentHome.tsx` (mostrar onboarding se flag false)
- `fontes/codigo/alfabetizIA-code/src/stores/studentStore.ts` (campo `onboardingCompleted`)

## Dependências (specs precedentes)
- [[spec-rotas-app]] — onboarding redireciona para `/modo`.

## Plano de verificação

1. Limpar `localStorage` e abrir app → onboarding aparece.
2. Completar → flag salva; reabrir app → onboarding não aparece.
3. Em `/configuracoes`, botão "Refazer apresentação" → onboarding aparece de novo.
4. Botão "Pular" → vai direto para `/modo`.

## Rastreabilidade pedagógica

[[motivacao-leitora]] inclui a relação inicial com o personagem — onboarding curto cria vínculo com o Dino antes que a criança encontre tarefas (uma das hipóteses da Parte I sobre "narrativa lúdica conduzida por um personagem").

## Riscos

- Onboarding longo desencoraja (especialmente em testes com criança que abandona). Mitigação: máximo 4 telas; permitir pular.
- Criança pode querer interagir antes de fluir o onboarding. Aceitar — botão "Pular" libera.
