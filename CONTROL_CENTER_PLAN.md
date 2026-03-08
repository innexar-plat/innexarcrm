# Control Center + Sistema de Permissões Enterprise (PRD refinado)

## 1. Princípios

- **Não reinventar permissão:** usar as 2 camadas já existentes (instância → `canAccessFullAdminPanel`; workspace → `PermissionFlagType` na role).
- **Não misturar permissão de instância com permissão de workspace.**
- **Uma única área de super admin:** evoluir o Admin Panel em Control Center; não criar `/settings/super-admin`.
- **UX por cima do que já existe:** novas abas e resolvers, mesmos guards.

---

## 2. Modelo de acesso (3 níveis oficiais)

### 1) Usuário limitado

- **Acesso:** só operacional do CRM (contatos, companies, oportunidades, tarefas, views, profile).
- **Sem acesso a:** billing, security, API/Webhooks, data model, members, roles, admin panel.

### 2) Admin do workspace

- **Acesso:** membros, roles, segurança, billing do workspace, API/Webhooks, data model, configurações do workspace.
- **Sem acesso a:** config global da instância, health global, filas, impersonation global, lista de todos os workspaces.

### 3) Server Admin

- **Acesso:** admin panel (Control Center), health, config, apps, AI, filas, impersonation, lista de workspaces, status de ativação, visão consolidada e (com Fase 4) gestão de server admins.

---

## 3. Flags de instância (ajuste importante)

**Hoje:** `canAccessFullAdminPanel` e `canImpersonate`; menu Admin Panel aparece se `canAccessFullAdminPanel || canImpersonate`.

**Proposta:**

| Flag                           | Função                                   |
| ------------------------------ | ---------------------------------------- |
| `canAccessFullAdminPanel`      | Acessar Control Center (admin panel)     |
| `canImpersonate`               | Logar como outro usuário (ação sensível) |
| `canManageServerAdmins` (novo) | Promover/revogar server admin            |

**Mudanças:**

- **Item "Admin Panel" no menu:** exibir só se `canAccessFullAdminPanel` (remover `canImpersonate` da condição). Assim quem só tem impersonation não vê o painel inteiro.
- **Ação de impersonation:** controlada separadamente por `canImpersonate` (ex.: botão "Impersonate" em contexto de suporte).
- **Promover/revogar server admin:** exigir `canManageServerAdmins` (ou, numa primeira versão, só `canAccessFullAdminPanel` com confirmação forte e auditoria).

---

## 4. Control Center: evolução do Admin Panel

**Rota:** `/settings/admin-panel` (inalterada).  
**Acesso:** `canAccessFullAdminPanel === true`.

**Estrutura do painel (abas):**

| Aba                     | Conteúdo                                                                                                                                             |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Overview** (nova)     | Total workspaces, ativos/suspensos, total usuários, total server admins, status do sistema, jobs/filas, atalhos rápidos                              |
| **Workspaces** (nova)   | Tabela: id, name, slug, createdAt, activationStatus, owner, usersCount, plan, billingStatus; ações: abrir, suspender, reativar, arquivar, impersonar |
| **Users** (nova)        | Tabela/busca: name, email, lastLogin, serverAdmin, impersonation, workspaces; ações: promover/remover server admin, habilitar impersonation          |
| **General** (existente) | Impersonation (user lookup)                                                                                                                          |
| **Apps** (existente)    | Apps da instância                                                                                                                                    |
| **AI** (existente)      | Config AI                                                                                                                                            |
| **Config** (existente)  | Variáveis globais                                                                                                                                    |
| **Health** (existente)  | DB, Redis, filas, latência                                                                                                                           |

---

## 5. Estados de workspace

**Campo:** `activationStatus` (ou equivalente no modelo atual).

**Valores:** `ACTIVE` | `SUSPENDED` | `PENDING` | `ARCHIVED`.

**Ações:** activate, suspend, archive, restore.

**Ownership:** conceito visível de `workspaceOwnerUserId` (ou similar) para cobrança, responsável principal e fallback administrativo.

---

## 6. Backend

### Estrutura

- Reaproveitar módulo `packages/twenty-server/src/engine/core-modules/admin-panel/`.
- Novos (ou estendidos): resolvers, services, DTOs para Overview, Workspaces, Users e Auditoria.

### Resolvers (todos protegidos por AdminPanelGuard)

- `findServerAdminOverview` — métricas para aba Overview.
- `findServerAdminWorkspaces(page, limit, search, activationStatus)` — lista paginada com busca e filtros.
- `findServerAdminUsers(page, limit, search)` — lista paginada de usuários da instância.
- `updateUserServerAdmin(userId, canAccessFullAdminPanel)` — mutation; impedir remover o último server admin; opcionalmente exigir `canManageServerAdmins`.
- `updateWorkspaceActivationStatus(workspaceId, activationStatus)` — mutation para suspend/archive/restore.

### Auditoria

- **Tabela:** `AdminAuditLog` (ou equivalente): `id`, `actorUserId`, `action`, `targetType`, `targetId`, `metadata`, `createdAt`.
- **Eventos:** `promote_server_admin`, `revoke_server_admin`, `impersonation_started`, `workspace_suspended`, `workspace_restored`, `config_changed`, etc.
- Serviço: `admin-audit.service.ts` (ou dentro do admin-panel); chamado em todas as ações críticas.

### Performance e segurança

- **Paginação e busca desde o início:** todos os list (Workspaces, Users) com `page`, `limit`, `search` e filtros (ex.: `activationStatus`). Limite padrão sugerido: 50.
- **Proteções:** não permitir remover o último server admin; confirmação antes de promover server admin e antes de suspender workspace.

---

## 7. Frontend

- **Componentes novos** dentro da estrutura existente do admin panel (`SettingsAdminContent.tsx`):
  - `SettingsAdminOverview`
  - `SettingsAdminWorkspaces`
  - `SettingsAdminUsers`
- **Tabs:** adicionar Overview, Workspaces e Users às abas atuais (General, Apps, AI, Config, Health).
- **Guard de rota:** proteger todas as rotas de `/settings/admin-panel` no front: redirecionar ou "forbidden" se `!currentUser?.canAccessFullAdminPanel` (evitar acesso direto por URL).
- **Menu:** item "Admin Panel" visível apenas quando `canAccessFullAdminPanel === true` (remover dependência de `canImpersonate`).

---

## 8. Roles padrão do produto (Fase 2)

Definir 3 perfis base com conjuntos claros de `permissionFlags`:

| Role                | Uso                    | Flags (exemplo)                                                                                                                                |
| ------------------- | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Member**          | Uso operacional        | VIEWS, PROFILE_INFORMATION, ferramentas básicas; sem WORKSPACE, SECURITY, API_KEYS_AND_WEBHOOKS, DATA_MODEL, BILLING, WORKSPACE_MEMBERS, ROLES |
| **Manager**         | Dados e time comercial | Member + permissões de leitura/gestão de dados adicionais; sem config crítica do workspace                                                     |
| **Workspace Admin** | Config da empresa      | Inclui WORKSPACE, WORKSPACE_MEMBERS, ROLES, SECURITY, BILLING, API_KEYS_AND_WEBHOOKS, DATA_MODEL, etc.                                         |

- Documentar no código constantes `adminFlags` vs `limitedFlags` para manutenção e onboarding.
- Seeds/default roles do workspace: criar workspace já com essas roles e atribuir role padrão restritiva (ex.: Member) a novos membros.

---

## 9. Fase 1 — Blindagem de acesso (obrigatória)

- Revisar **todas** as rotas de Settings: garantir `SettingsProtectedRouteWrapper` + `settingsPermission` correto em tudo que for sensível.
- **Admin Panel (front):** guard que bloqueie acesso direto por URL se `!canAccessFullAdminPanel`.
- Revisar **seeds/default roles:** definir e aplicar conjuntos `adminFlags` vs `limitedFlags`; garantir role padrão restritiva no onboarding.
- **Resultado:** usuário comum nunca vê config sensível; não existe "link escondido mas rota aberta"; onboarding cria workspace com role padrão restritiva.

---

## 10. Fase 2 — Roles padrão (Member, Manager, Workspace Admin)

- Implementar/corrigir as 3 roles base no manifest ou seeds.
- Garantir que novos membros recebam Member (ou Manager) por padrão, e que Workspace Admin seja atribuído explicitamente.

---

## 11. Fase 3 — Control Center: Overview + Workspaces

- Backend: `findServerAdminOverview`, `findServerAdminWorkspaces` (paginação, busca, filtro por status).
- Front: abas **Overview** e **Workspaces** no Admin Panel; componentes `SettingsAdminOverview` e `SettingsAdminWorkspaces`.
- Workspace: expor `activationStatus` e ownership quando já existirem; senão definir modelo e migração em passo posterior.

---

## 12. Fase 4 — Users + grant/revoke server admin + auditoria

- Backend: `findServerAdminUsers`, `updateUserServerAdmin`; impedir remover último server admin; opcionalmente `canManageServerAdmins`.
- **Auditoria:** tabela `AdminAuditLog` e serviço; registrar promote/revoke server admin, impersonation, alterações de status de workspace, config global.
- Front: aba **Users** com lista e ações (promover/remover server admin, impersonation); confirmações fortes antes de promover e antes de revogar.

---

## 13. Fase 5 — Billing summary + estados de workspace

- Aba ou bloco **Billing** no Control Center (resumo por workspace), se licença permitir.
- Ações de workspace: suspend, archive, restore; mutation `updateWorkspaceActivationStatus` e estados bem definidos (ACTIVE, SUSPENDED, PENDING, ARCHIVED).

---

## 14. Ordem de execução

1. **Fase 1** — Blindagem total de permissão e rotas.
2. **Fase 2** — Roles padrão (Member, Manager, Workspace Admin).
3. **Fase 3** — Overview + Workspaces no Admin Panel.
4. **Fase 4** — Users + grant/revoke server admin + auditoria.
5. **Fase 5** — Billing summary e ações avançadas (workspace states).

---

## 15. Critérios de aceite

- Server admin visualiza todos os workspaces (com paginação/busca).
- Server admin pode suspender/reativar workspace (quando Fase 5 estiver implementada).
- Server admin pode promover/revogar outro server admin (com confirmação e sem remover o último).
- Usuário limitado não vê Settings sensíveis nem Admin Panel.
- Auditoria registra ações críticas (promote/revoke, impersonation, workspace status, config).
- Item "Admin Panel" no menu depende apenas de `canAccessFullAdminPanel`; impersonation controlado por `canImpersonate`.

---

## 16. Referências no repositório

- Guards: `packages/twenty-server/src/engine/guards/admin-panel-guard.ts`, `packages/twenty-server/src/engine/guards/settings-permission.guard.ts`.
- Menu Admin Panel: `packages/twenty-front/src/modules/settings/hooks/useSettingsNavigationItems.tsx` (ajustar condição para só `canAccessFullAdminPanel`).
- Permission flags: `packages/twenty-shared/src/constants/PermissionFlagType.ts`.
- Admin Panel atual: `packages/twenty-front/src/modules/settings/admin-panel/components/SettingsAdminContent.tsx`, `packages/twenty-server/src/engine/core-modules/admin-panel/admin-panel.resolver.ts`.
- Regras: `.cursor/rules/architecture.mdc`, `.cursor/rules/file-structure.mdc`.

---

## 17. Análise: transformação em SaaS

### Estado atual (projeto no ar)

- **Backend:** NestJS, TypeORM, PostgreSQL, Redis, multi-tenant por workspace.
- **Auth:** Sign-in/sign-up em `/welcome`, onboarding (CreateWorkspace → CreateProfile → SyncEmails → InviteTeam), fluxo pós-signup já encaminha para `/plan-required` quando aplicável.
- **Billing:** Módulo completo com Stripe: planos PRO/ENTERPRISE, checkout, portal, webhooks, `listPlans` (protegido por `WorkspaceAuthGuard`). Entidades: billing-customer, subscription, product, price, meter, entitlement.
- **Front:** Rota raiz (`/`) hoje é índice do app (redirect conforme auth); usuário não logado cai em `SignInUp` como default home. Não existe página de marketing/landing pública.

### O que já é “SaaS”

- Multi-tenant (workspaces), billing por workspace, planos e checkout, roles e permissões, Control Center (em evolução) para gestão da instância.

### O que falta para SaaS completo

| Item | Situação | Ação |
|------|----------|------|
| **Landing pública** | Inexistente | Nova rota/página: hero, features, pricing, CTA “Começar” → signup. |
| **Porta de entrada** | `/` leva direto ao app ou sign-in | Landing em `/` (ou `/landing`); usuário logado continua indo para o app. |
| **Preços na landing** | `listPlans` exige workspace logado | Preços estáticos (constantes) na landing ou query pública só leitura para exibição. |
| **SEO / domínio público** | Só app e auth | Landing indexável, meta tags, títulos por seção. |

---

## 18. Landing page com planos

### Objetivo

- Página pública acessível sem login: hero, benefícios/features, tabela de planos (PRO, ENTERPRISE), CTA para cadastro.
- Fluxo: **Visitante → Landing (`/`) → “Começar” / “Assinar” → Sign up (`/welcome`) → Create workspace → Onboarding → Plan required (checkout) → App.**

### Rotas

- **`/` (ou `/landing`):** Landing pública. Se usuário já estiver logado, redirecionar para o home do app (comportamento atual do `useDefaultHomePagePath`).
- **`/welcome`:** Mantido como sign-in/sign-up (sem mudança).

### Conteúdo da landing

1. **Hero:** Título, subtítulo, CTA principal (“Começar grátis” / “Criar conta”) → link para `/welcome?mode=sign-up` ou navegação para signup.
2. **Features:** 2–3 blocos (ex.: CRM completo, pipelines, integrações, controle por workspace).
3. **Pricing:** Cards com planos PRO e ENTERPRISE; preços exibidos via constantes (ex.: `LANDING_PLANS` em `twenty-front` ou `twenty-shared`) para não depender de `listPlans` autenticado; CTA “Escolher plano” → `/welcome` (após signup o usuário cai em Plan required).
4. **Footer:** Links úteis (Login, Termos, Privacidade se existirem), contato.

### Dados de planos na landing

- **Opção A (recomendada):** Constantes no front (ex.: `packages/twenty-front/src/modules/landing/constants/landing-plans.constant.ts`) com `planKey`, `name`, `description`, `priceDisplay` (ex.: "R$ X/mês"), `features[]`, `ctaLabel`. Sem chamada GraphQL na landing.
- **Opção B:** Query GraphQL pública `listPlansForLanding` no server (sem `WorkspaceAuthGuard`), retornando apenas campos de exibição (planKey, name, price, interval). Exige novo resolver e possível DTO enxuto.

### Implementação sugerida

- **AppPath:** Adicionar `Landing = '/'` ou `Landing = '/landing'` em `twenty-shared` (`AppPath`).
- **Router:** Rota `/` com componente `LandingPage`; lógica: se `currentUser` definido, o layout/redirect existente pode enviar para o app (ou manter landing acessível em `/landing` e `/` como “index” que redireciona logado → app, não logado → landing).
- **Componentes:** `LandingPage`, `LandingHero`, `LandingFeatures`, `LandingPricing`, `LandingFooter`, dentro de `packages/twenty-front/src/pages/landing/` (e/ou `modules/landing` para hooks/constantes).
- **Estilo:** Usar `twenty-ui` e Linaria; manter identidade visual do produto.
- **i18n:** Textos da landing via Lingui (mesmo padrão do restante do front).

### Ordem de execução (landing)

1. Adicionar `AppPath.Landing` e rota no `useCreateAppRouter`.
2. Criar constantes de planos para exibição (e, se necessário, tipo `LandingPlan`).
3. Implementar `LandingPage` com Hero, Features, Pricing (usando constantes), Footer.
4. Ajustar redirecionamento da raiz: não logado → Landing; logado → home do app (já coberto por `useDefaultHomePagePath` se a raiz for a landing).
5. (Opcional) Query pública `listPlansForLanding` e uso na landing em vez de constantes, se quiser preços sempre sincronizados com o Stripe.

---

## 19. Referências para a landing

- Rotas: `packages/twenty-front/src/modules/app/hooks/useCreateAppRouter.tsx`.
- AppPath: `packages/twenty-shared/src/types/AppPath.ts`.
- Home default (redirect logado): `packages/twenty-front/src/modules/navigation/hooks/useDefaultHomePagePath.ts`.
- Planos (billing): `packages/twenty-server/src/engine/core-modules/billing/enums/billing-plan-key.enum.ts`, `billing.resolver.ts` (listPlans).
- Onboarding/planos no front: `packages/twenty-front/src/pages/onboarding/ChooseYourPlan.tsx`, `packages/twenty-front/src/modules/billing/hooks/usePlans.ts`.

---

## 20. Tela inicial SaaS e performance

### Problema atual

- **Tela inicial:** Deveria ser a **Landing** (hero, features, planos, CTA) para visitante não logado. Hoje a rota `/` já renderiza a landing no código, mas o visitante ainda baixa o **bundle inteiro** do app (React, Apollo, auth, etc.) antes de ver qualquer coisa.
- **Tempo de carregamento (~1,5 min):** Inaceitável para SaaS. O primeiro paint só acontece depois do bundle principal; a landing está dentro do mesmo SPA, então não há “entrada leve”.

### Objetivo (SaaS)

| O quê | Meta |
|-------|------|
| **Tela inicial** | Visitante em `/` vê **Landing** (hero, features, pricing, CTA), não tela em branco nem sign-in. |
| **Primeira pintura** | &lt; 5 s (ideal &lt; 3 s) para a landing. |
| **Fluxo** | Landing → CTA “Começar”/“Entrar” → `/welcome` → (signup/onboarding) → app. |

### O que fazer (ordem sugerida)

1. **Deploy com a landing**
   - Garantir que a **imagem Docker** usada em produção foi construída com o código atual (landing em `/`, `LandingOrRedirect`, `BlankLayout`).
   - Rodar build da imagem e depois `docker compose up -d --force-recreate` no host que serve `crm.innexar.com.br`.
   - Confirmar que, sem login, `https://crm.innexar.com.br/` mostra a landing (hero, features, planos), não tela em branco.

2. **Primeira pintura rápida (recomendado)**
   - **Opção A – HTML estático para `/`:**
     - No server (Nest), servir para GET `/` um **HTML estático** (ex.: `index-landing.html`) com hero, features resumidas, pricing e CTAs com links para `https://crm.innexar.com.br/welcome`.
     - Esse HTML não depende do bundle React; primeiro paint em &lt; 2 s.
     - Ao clicar “Entrar” ou “Começar”, o usuário vai para `/welcome` e aí sim carrega o SPA (sign-in/sign-up).
     - Detalhe: usuário logado que acessa `/` — ou redirecionar no server (cookie/session) para o app, ou manter `/` sempre estático e deixar o link “Abrir o app” apontar para um path que carrega o SPA (ex.: `/app` ou `/objects/...`).
   - **Opção B – Bundle separado só para a landing:**
     - Criar um entry point Vite separado (ex.: `landing.tsx`) que gera um chunk pequeno só com a landing (Hero, Features, Pricing, Footer + links para `/welcome`).
     - Rota `/` no server continua servindo o SPA; o `index.html` da raiz carrega apenas o script da landing. Ao navegar para `/welcome`, carregar o app completo (outro entry). Exige ajuste no router/serve-static para dois bundles.
   - **Opção C – Manter SPA único e otimizar:**
     - Code-split agressivo: garantir que a rota `/` carregue apenas o chunk da `LandingPage` + mínimo de providers. Mesmo assim, o bootstrap (Apollo, ClientConfig, auth) pode manter o primeiro paint lento; útil como complemento, não como única solução para &lt; 3 s.

3. **Checklist tela inicial SaaS**
   - [ ] Visitante não logado em `/` vê a landing (hero, features, planos, CTA).
   - [ ] Usuário logado em `/` é redirecionado para o home do app (já coberto por `LandingOrRedirect` no código).
   - [ ] Primeira pintura da landing em &lt; 5 s (e &lt; 3 s se implementar Opção A ou B).
   - [ ] CTAs “Começar grátis” e “Entrar” levam a `/welcome`.
   - [ ] Imagem de produção construída e publicada com a landing; `docker compose up` usando essa imagem.

### Referências

- Landing no front: `packages/twenty-front/src/pages/landing/`, `packages/twenty-front/src/modules/landing/`.
- Router e rota `/`: `packages/twenty-front/src/modules/app/hooks/useCreateAppRouter.tsx` (rota `AppPath.Index` com `BlankLayout` e `LandingOrRedirect`).
- Servir estático no server: `packages/twenty-server/src/app.module.ts` (`ServeStaticModule`), `generate-front-config.ts`.
- Build da imagem: `packages/twenty-docker/twenty/Dockerfile`; compose: `packages/twenty-docker/docker-compose.yml`.
