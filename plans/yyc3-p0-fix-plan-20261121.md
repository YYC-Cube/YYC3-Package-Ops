# YYC³ P0 断链修复计划——发布优先级与 PR 批次

> 生成日期：2026-11-21 ｜ 前置：[依赖替换清单](./yyc3-dependency-replacement-manifest-20261121.md)（P0 断链 56 条）  
> 路径：P0 断链 → 核对包名真值源 → 发布批次 → 消费仓 PR 批次  
> 铁律：一切变更分支 + PR，禁止直推；每批替换后 `pnpm install --frozen-lockfile` 验证。

## 一、未发布包真值源核对与发布优先级（19 个 P0 涉及包名）

> verdict 分三类：**可发布**（personal 有真身，最高版实例为候选真值源）/ **非法名**（npm 禁止非 ASCII）/ **无真身**（仅 docs/模板/镜像副本，先建真值源或移除引用）。  
> 排序：可发布在前，按断链消费数降序。

| 优先级 | 包名 | 判定 | 候选真值源 | 断链仓引用 | 全部引用 |
|---|---|---|---|---|---|
| 1 | 🟢 @yyc3/shell | 可发布·真值源确认 | personal/YYC3-CloudPivot-Intelli-Matrix-Dev v1.1.0 | 14 | 114 |
| 2 | 🟢 @yyc3/core | 可发布·真值源确认 | personal/YYC3-Family-PAI-Cube v1.4.0 | 2 | 54 |
| 3 | 🟢 @yyc3/plugin-ai-family | 可发布·真值源确认 | personal/YYC3-CloudPivot-Intelli-Matrix-Dev v1.1.0 | 8 | 47 |
| 4 | 🟢 @yyc3/core-engine | 可发布·真值源确认 | personal/YYC3-Learning-Platform v1.0.0 | 2 | 21 |
| 5 | 🟢 @yyc3/five-dimensional-management | 可发布·真值源确认 | personal/YYC3-Learning-Platform v1.0.0 | 2 | 12 |
| 6 | 🟢 @yyc3/learning-system | 可发布·真值源确认 | personal/YYC3-Learning-Platform v1.0.0 | 2 | 12 |
| 7 | 🟢 @yyc3/widget-ui | 可发布·真值源确认 | personal/YYC3-Learning-Platform v1.0.0 | 2 | 6 |
| 8 | 🟢 @yyc3/plugin-monitor | 可发布·真值源确认 | personal/YYC3-CloudPivot-Intelli-Matrix-Dev v1.0.0 | 1 | 6 |
| 9 | 🟢 @yyc3/plugin-ops | 可发布·真值源确认 | personal/YYC3-CloudPivot-Intelli-Matrix-Dev v1.0.0 | 1 | 6 |
| 10 | 🟢 @yyc3/plugin-ai | 可发布·真值源确认 | personal/YYC3-CloudPivot-Intelli-Matrix-Dev v1.0.0 | 1 | 6 |
| 11 | 🟢 @yyc3/plugin-dev | 可发布·真值源确认 | personal/YYC3-CloudPivot-Intelli-Matrix-Dev v1.0.0 | 1 | 6 |
| 12 | 🟢 @yyc3/plugin-admin | 可发布·真值源确认 | personal/YYC3-CloudPivot-Intelli-Matrix-Dev v1.0.0 | 1 | 6 |
| 13 | 🟡 @yyc3/family-core | 无personal真身·仅docs/模板/镜像副本·先建真值源或移除引用 | personal/YYC3-AI-Dev v0.1.0 ; personal/YYC3-CloudPivot-Intelli-Matrix-Dev v0.1.0 ; projects/projects v0.1.0 | 7 | 16 |
| 14 | 🟡 @yyc3/family-agents | 无personal真身·仅docs/模板/镜像副本·先建真值源或移除引用 | personal/YYC3-AI-Dev v0.1.0 ; personal/YYC3-CloudPivot-Intelli-Matrix-Dev v0.1.0 ; projects/projects v0.1.0 | 4 | 9 |
| 15 | 🟡 @yyc3/dynasty-core | 无personal真身·仅docs/模板/镜像副本·先建真值源或移除引用 | personal/YYC3-AI-Dev v0.1.0 ; projects/projects v0.1.0 | 2 | 2 |
| 16 | 🟡 @yyc3/family-skills | 无personal真身·仅docs/模板/镜像副本·先建真值源或移除引用 | personal/YYC3-AI-Dev v0.1.0 ; personal/YYC3-CloudPivot-Intelli-Matrix-Dev v0.1.0 ; projects/projects v0.1.0 | 1 | 2 |
| 17 | 🟡 @yyc3/dynasty-bridge | 无personal真身·仅docs/模板/镜像副本·先建真值源或移除引用 | projects/projects v0.1.0 | 1 | 1 |
| 18 | 🟡 yyc3-sdk | 本地无定义·幽灵引用·移除 | — | 3 | 3 |
| 19 | 🟡 @yyc3/ai-family-kernel | 本地无定义·幽灵引用·移除 | — | 1 | 1 |

> ⚠️ **@yyc3/core 真值源冲突注记**：大纲 4.1.2 指定 AI-Agent-Archive 为真值源，但 npm 实际发布方为 Family-PAI-Cube（v1.4.0 已在 npm）。按融合决策，将 Family-PAI-Cube 的 auth/ai-family/skills/mcp/multimodal 模块迁入 AI-Agent-Archive 后由其接续发布；迁移完成前 npm 消费统一锚定 1.4.0（现发布版）。

## 二、发布批次（先修源头，再修消费）

### 发布批次 P1（断链最广，优先发布）

| 序 | 包名 | 真值源仓 | 本地版本 | 动作 |
|---|---|---|---|---|
| 1 | @yyc3/shell | YYC3-CloudPivot-Intelli-Matrix-Dev | 1.1.0 | 版本审计 → TS 检查 → 发布 → 锚定 |
| 2 | @yyc3/core | Family-PAI-Cube（现发布方）/ AI-Agent-Archive（大纲真值源） | 1.4.0 | 融合迁移后由真值源接续发布 |
| 3 | @yyc3/plugin-ai-family | YYC3-CloudPivot-Intelli-Matrix-Dev | 1.1.0 | 发布 |
| 4-9 | core-engine / five-dimensional-management / learning-system / widget-ui | YYC3-Learning-Platform | 1.0.0 | 同仓批量发布 |
| 10+ | plugin-monitor / plugin-ops / plugin-ai / plugin-dev / plugin-admin | YYC3-CloudPivot-Intelli-Matrix-Dev | 1.0.0 | 同仓批量发布 |

### 非法名包（不可发布，引用端处理）

46 个中文名包见台账（`yyc3-package-ledger-20261121.csv` status=名称非法），引用端改名或降级为项目内模块。

## 三、消费仓 PR 批次（27 仓）

> **立即可做** = npm 已有该包，直接改 spec → `^锚定/npm版`；**待发布** = npm 无包，依赖发布批次 P1 完成后才能改 spec。

### personal 区

#### PR：YYC3-DeepStack-Matrix（立即可做 24 + 待发布 36）

**立即可做**：

- `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/apps/yyc3-ai-family-pi/packages/family-ui/package.json` peerDependencies：@yyc3/core `>=1.0.0` → `^1.4.0`（版本漂移：>=1.0.0 → "^1.4.0"）
- `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/apps/yyc3-wz/yyc3-medical/frontend/package.json` dependencies：@yyc3/core `^1.0.0` → `^1.4.0`（版本漂移：^1.0.0 → "^1.4.0"）
- `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T01-ai-intelligent-center/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T02-admin-dashboard/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T03-landing-page/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T04-ai-medical/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T05-learning-platform/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T06-smart-city/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T07-3d-portal/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T08-crm-system/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T09-data-dashboard/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T10-ai-code-ide/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T11-financial-quant/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T12-music-player/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T13-devops-monitor/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T14-saas-platform/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T15-ai-call-center/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T16-knowledge-wiki/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T17-ecommerce-shop/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T18-portfolio/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T19-table-converter/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T20-forum-community/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/_shared/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/code/01-Core/YYC3-Auraflow/package.json` dependencies：@yyc3/i18n-core `^2.4.0` → `^3.5.0`（版本漂移：^2.4.0 → "^3.5.0"）

**待发布后做**（依赖批次 P1）：

- @yyc3/leisure-core - @yyc3/core-engine - @yyc3/five-dimensional-management - @yyc3/learning-system - @yyc3/widget-ui - @yyc3/model-adapter - @yyc3/autonomous-engine - yyc3-sdk

### projects 区

#### PR：projects/YYC3-Mobile-Intelligent-AI-System（立即可做 2 + 待发布 39）

**立即可做**：

- `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/i18n/packages/i18n-core/examples/vite-react-zh-cn/package.json` dependencies：@yyc3/i18n-core `file:..` → `^3.5.0`（本地引用·消费仓替换 → "^3.5.0"）
- `projects/YYC3-Mobile-Intelligent-AI-System/docs/i18n/packages/i18n-core/examples/vite-react-zh-cn/package.json` dependencies：@yyc3/i18n-core `file:..` → `^3.5.0`（本地引用·消费仓替换 → "^3.5.0"）

**待发布后做**（依赖批次 P1）：

- @yyc3/shell - @yyc3/plugin-ai-family - @yyc3/plugin-monitor - @yyc3/plugin-ops - @yyc3/plugin-ai - @yyc3/plugin-dev - @yyc3/plugin-admin - @yyc3/dynasty-core - @yyc3/family-agents - @yyc3/family-core - @yyc3/family-skills - @yyc3/dynasty-bridge

### personal 区

#### PR：YYC3-CloudPivot-Intelli-Matrix-apps（立即可做 10 + 待发布 20）

**立即可做**：

- `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-admin/package.json` dependencies：@yyc3/ui `link:../../packages/ui` → `^2.2.0-canary.1`（本地引用·消费仓替换 → "^2.2.0-canary.1"）
- `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-ai-assistant/package.json` dependencies：@yyc3/ui `link:../../packages/ui` → `^2.2.0-canary.1`（本地引用·消费仓替换 → "^2.2.0-canary.1"）
- `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-ai-family/package.json` dependencies：@yyc3/ui `link:../../packages/ui` → `^2.2.0-canary.1`（本地引用·消费仓替换 → "^2.2.0-canary.1"）
- `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-comic-drama/package.json` dependencies：@yyc3/ui `link:../../packages/ui` → `^2.2.0-canary.1`（本地引用·消费仓替换 → "^2.2.0-canary.1"）
- `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-dev/package.json` dependencies：@yyc3/ui `link:../../packages/ui` → `^2.2.0-canary.1`（本地引用·消费仓替换 → "^2.2.0-canary.1"）
- `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-digital-human/package.json` dependencies：@yyc3/ui `link:../../packages/ui` → `^2.2.0-canary.1`（本地引用·消费仓替换 → "^2.2.0-canary.1"）
- `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-gateway/package.json` dependencies：@yyc3/ui `link:../../packages/ui` → `^2.2.0-canary.1`（本地引用·消费仓替换 → "^2.2.0-canary.1"）
- `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-monitor/package.json` dependencies：@yyc3/ui `link:../../packages/ui` → `^2.2.0-canary.1`（本地引用·消费仓替换 → "^2.2.0-canary.1"）
- `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-music/package.json` dependencies：@yyc3/ui `link:../../packages/ui` → `^2.2.0-canary.1`（本地引用·消费仓替换 → "^2.2.0-canary.1"）
- `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-ops/package.json` dependencies：@yyc3/ui `link:../../packages/ui` → `^2.2.0-canary.1`（本地引用·消费仓替换 → "^2.2.0-canary.1"）

**待发布后做**（依赖批次 P1）：

- @yyc3/shared - @yyc3/database

### org 区

#### PR：YYC3-FAmily-Pai（立即可做 23 + 待发布 0）

**立即可做**：

- `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T01-ai-intelligent-center/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T02-admin-dashboard/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T03-landing-page/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T04-ai-medical/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T05-learning-platform/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T06-smart-city/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T07-3d-portal/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T08-crm-system/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T09-data-dashboard/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T10-ai-code-ide/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T11-financial-quant/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T12-music-player/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T13-devops-monitor/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T14-saas-platform/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T15-ai-call-center/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T16-knowledge-wiki/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T17-ecommerce-shop/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T18-portfolio/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T19-table-converter/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T20-forum-community/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/_shared/package.json` dependencies：@yyc3/ui `^2.0.2` → `^2.2.0-canary.1`（版本漂移：^2.0.2 → "^2.2.0-canary.1"）
- `org/YYC3-FAmily-Pai/packages/i18n-core/examples/vite-react-zh-cn/package.json` dependencies：@yyc3/i18n-core `file:..` → `^3.5.0`（本地引用·消费仓替换 → "^3.5.0"）
- `org/YYC3-FAmily-Pai/packages/i18n-react/package.json` peerDependencies：@yyc3/i18n-core `>=2.4.0` → `^3.5.0`（版本漂移：>=2.4.0 → "^3.5.0"）

### personal 区

#### PR：YYC3-Learning-Platform（立即可做 0 + 待发布 10）

**待发布后做**（依赖批次 P1）：

- @yyc3/core-engine - @yyc3/five-dimensional-management - @yyc3/learning-system - @yyc3/widget-ui - @yyc3/model-adapter - @yyc3/autonomous-engine

#### PR：YYC3-AI-Intelligent-Calling（立即可做 8 + 待发布 0）

**立即可做**：

- `personal/YYC3-AI-Intelligent-Calling/docs/packages/ai-hub/package.json` dependencies：@yyc3/core `^1.5.0` → `^1.4.0`（版本漂移：^1.5.0 → "^1.4.0"）
- `personal/YYC3-AI-Intelligent-Calling/docs/packages/i18n-core/examples/vite-react-zh-cn/package.json` dependencies：@yyc3/i18n-core `file:..` → `^3.5.0`（本地引用·消费仓替换 → "^3.5.0"）
- `personal/YYC3-AI-Intelligent-Calling/package.json` dependencies：@yyc3/ai-hub `file:docs/packages/ai-hub` → `^1.4.3`（本地引用·消费仓替换 → "^1.4.3"）
- `personal/YYC3-AI-Intelligent-Calling/package.json` dependencies：@yyc3/core `file:docs/packages/core` → `^1.4.0`（本地引用·消费仓替换 → "^1.4.0"）
- `personal/YYC3-AI-Intelligent-Calling/package.json` dependencies：@yyc3/i18n-core `2.4.0` → `^3.5.0`（版本漂移：2.4.0 → "^3.5.0"）
- `personal/YYC3-AI-Intelligent-Calling/package.json` dependencies：@yyc3/mcp-servers `1.0.0` → `^3.0.0`（版本漂移：1.0.0 → "^3.0.0"）
- `personal/YYC3-AI-Intelligent-Calling/package.json` dependencies：@yyc3/plugins `file:docs/packages/plugins` → `^1.4.2`（本地引用·消费仓替换 → "^1.4.2"）
- `personal/YYC3-AI-Intelligent-Calling/package.json` dependencies：@yyc3/ui `file:docs/packages/ui` → `^2.2.0-canary.1`（本地引用·消费仓替换 → "^2.2.0-canary.1"）

#### PR：YYC3-Dynasty-Design-Delivery（立即可做 4 + 待发布 0）

**立即可做**：

- `personal/YYC3-Dynasty-Design-Delivery/docs/YYC3-AI-Dev/i18n/packages/i18n-core/examples/vite-react-zh-cn/package.json` dependencies：@yyc3/i18n-core `file:..` → `^3.5.0`（本地引用·消费仓替换 → "^3.5.0"）
- `personal/YYC3-Dynasty-Design-Delivery/package.json` dependencies：@yyc3/i18n-core `^3.0.2` → `^3.5.0`（版本漂移：^3.0.2 → "^3.5.0"）
- `personal/YYC3-Dynasty-Design-Delivery/package.json` dependencies：@yyc3/i18n-react `file:./vendor/@yyc3/i18n-react` → `^0.2.0`（本地引用·消费仓替换 → "^0.2.0"）
- `personal/YYC3-Dynasty-Design-Delivery/vendor/@yyc3/i18n-react/package.json` peerDependencies：@yyc3/i18n-core `>=2.4.0` → `^3.5.0`（版本漂移：>=2.4.0 → "^3.5.0"）

#### PR：YYC3-AI-Agent-Archive（立即可做 3 + 待发布 0）

**立即可做**：

- `personal/YYC3-AI-Agent-Archive/_archive/mcp-hub-dual-track-code/client/package.json` dependencies：@yyc3/core `workspace:*` → `^1.4.0`（P0跨仓断链：workspace跨仓不可解析 → "^1.4.0"）
- `personal/YYC3-AI-Agent-Archive/_archive/packages-skills-legacy/package.json` dependencies：@yyc3/core `workspace:*` → `^1.4.0`（P0跨仓断链：workspace跨仓不可解析 → "^1.4.0"）
- `personal/YYC3-AI-Agent-Archive/packages/yyc3-i18n/packages/i18n-react/package.json` peerDependencies：@yyc3/i18n-core `>=2.4.0` → `^3.5.0`（版本漂移：>=2.4.0 → "^3.5.0"）

### projects 区

#### PR：projects/YYC3-Cube-AI-Family-API-Console（立即可做 0 + 待发布 3）

**待发布后做**（依赖批次 P1）：

- @yyc3/family-agents - @yyc3/family-core

### personal 区

#### PR：YYC3-AI-FAmily-Agent（立即可做 1 + 待发布 1）

**立即可做**：

- `personal/YYC3-AI-FAmily-Agent/examples/family-app-template/package.json` dependencies：@yyc3/ai-family-agent `^2.56.0` → `^2.57.0`（版本漂移：^2.56.0 → "^2.57.0"）

**待发布后做**（依赖批次 P1）：

- @yyc3/ai-family-kernel

#### PR：YYC3-CloudPivot-Intelli-Matrix-Dev（立即可做 2 + 待发布 0）

**立即可做**：

- `personal/YYC3-CloudPivot-Intelli-Matrix-Dev/docs/packages/ai-assistant/package.json` peerDependencies：@yyc3/i18n-core `^2.4.0` → `^3.5.0`（版本漂移：^2.4.0 → "^3.5.0"）
- `personal/YYC3-CloudPivot-Intelli-Matrix-Dev/i18n/packages/i18n-core/examples/vite-react-zh-cn/package.json` dependencies：@yyc3/i18n-core `file:..` → `^3.5.0`（本地引用·消费仓替换 → "^3.5.0"）

#### PR：YYC3-NemoClaw（立即可做 2 + 待发布 0）

**立即可做**：

- `personal/YYC3-NemoClaw/package.json` dependencies：@yyc3/i18n-core `file:./packages/i18n-core` → `^3.5.0`（本地引用·消费仓替换 → "^3.5.0"）
- `personal/YYC3-NemoClaw/packages/i18n-core/examples/vite-react-zh-cn/package.json` dependencies：@yyc3/i18n-core `file:..` → `^3.5.0`（本地引用·消费仓替换 → "^3.5.0"）

#### PR：YYC3-i18n-Core（立即可做 2 + 待发布 0）

**立即可做**：

- `personal/YYC3-i18n-Core/packages/i18n-dashboard/package.json` peerDependencies：@yyc3/i18n-core `>=3.4.1` → `^3.5.0`（版本漂移：>=3.4.1 → "^3.5.0"）
- `personal/YYC3-i18n-Core/packages/i18n-react/package.json` peerDependencies：@yyc3/i18n-core `>=3.1.0` → `^3.5.0`（版本漂移：>=3.1.0 → "^3.5.0"）

#### PR：YYC3-AI-Aisistant（立即可做 1 + 待发布 0）

**立即可做**：

- `personal/YYC3-AI-Aisistant/package.json` dependencies：@yyc3/i18n-core `^2.4.0` → `^3.5.0`（版本漂移：^2.4.0 → "^3.5.0"）

#### PR：YYC3-AI-Family-Agent-HUB（立即可做 1 + 待发布 0）

**立即可做**：

- `personal/YYC3-AI-Family-Agent-HUB/package.json` dependencies：@yyc3/i18n-core `^3.6.0` → `^3.5.0`（版本漂移：^3.6.0 → "^3.5.0"）

#### PR：YYC3-Administration（立即可做 1 + 待发布 0）

**立即可做**：

- `personal/YYC3-Administration/package.json` dependencies：@yyc3/i18n-core `^3.0.0` → `^3.5.0`（版本漂移：^3.0.0 → "^3.5.0"）

#### PR：YYC3-Agent-Builder（立即可做 1 + 待发布 0）

**立即可做**：

- `personal/YYC3-Agent-Builder/package.json` dependencies：@yyc3/i18n-core `^2.4.0` → `^3.5.0`（版本漂移：^2.4.0 → "^3.5.0"）

#### PR：YYC3-Auraflow（立即可做 1 + 待发布 0）

**立即可做**：

- `personal/YYC3-Auraflow/package.json` dependencies：@yyc3/i18n-core `^2.4.0` → `^3.5.0`（版本漂移：^2.4.0 → "^3.5.0"）

#### PR：YYC3-Brain-Compute-System（立即可做 1 + 待发布 0）

**立即可做**：

- `personal/YYC3-Brain-Compute-System/package.json` dependencies：@yyc3/i18n-core `^2.4.0` → `^3.5.0`（版本漂移：^2.4.0 → "^3.5.0"）

#### PR：YYC3-CloudPivot-Matrix-Ops（立即可做 1 + 待发布 0）

**立即可做**：

- `personal/YYC3-CloudPivot-Matrix-Ops/package.json` dependencies：@yyc3/i18n-core `^3.6.0` → `^3.5.0`（版本漂移：^3.6.0 → "^3.5.0"）

#### PR：YYC3-DataNexus（立即可做 1 + 待发布 0）

**立即可做**：

- `personal/YYC3-DataNexus/package.json` dependencies：@yyc3/ui `file:./package-ui` → `^2.2.0-canary.1`（本地引用·消费仓替换 → "^2.2.0-canary.1"）

#### PR：YYC3-Dynasty（立即可做 1 + 待发布 0）

**立即可做**：

- `personal/YYC3-Dynasty/docs/YYC3-AI-Dev/i18n/packages/i18n-core/examples/vite-react-zh-cn/package.json` dependencies：@yyc3/i18n-core `file:..` → `^3.5.0`（本地引用·消费仓替换 → "^3.5.0"）

#### PR：YYC3-Family-PAI-Cube（立即可做 1 + 待发布 0）

**立即可做**：

- `personal/YYC3-Family-PAI-Cube/packages/i18n-react/package.json` peerDependencies：@yyc3/i18n-core `>=2.4.0` → `^3.5.0`（版本漂移：>=2.4.0 → "^3.5.0"）

#### PR：YYC3-Hermes-Agent（立即可做 1 + 待发布 0）

**立即可做**：

- `personal/YYC3-Hermes-Agent/web/package.json` dependencies：@yyc3/i18n-core `3.0.2` → `^3.5.0`（版本漂移：3.0.2 → "^3.5.0"）

#### PR：YYC3-Intelligent-Hub-System（立即可做 1 + 待发布 0）

**立即可做**：

- `personal/YYC3-Intelligent-Hub-System/package.json` dependencies：@yyc3/i18n-core `3.0.2` → `^3.5.0`（版本漂移：3.0.2 → "^3.5.0"）

#### PR：YYC3-Pai（立即可做 1 + 待发布 0）

**立即可做**：

- `personal/YYC3-Pai/dashboard/package.json` dependencies：@yyc3/i18n-core `^3.0.2` → `^3.5.0`（版本漂移：^3.0.2 → "^3.5.0"）

### YYC3-Template-Electron 区

#### PR：YYC3-Template-Electron（立即可做 1 + 待发布 0）

**立即可做**：

- `YYC3-Template-Electron/package.json` dependencies：@yyc3/theme `^1.0.0` → `^2.2.0`（版本漂移：^1.0.0 → "^2.2.0"）


## 四、执行顺序

1. **批次 P1 发布**（shell → core → plugin-ai-family → Learning-Platform 五件套 → plugin 五件套）：真值源仓分支 + PR + CI 门禁 + 发布 + 写入 VERSION_ANCHOR.yaml。
2. **PR 第一波（立即可做）**：org/FAmily-Pai、DeepStack-Matrix、CloudPivot-apps、AI-Intelligent-Calling、Dynasty-Design-Delivery、AI-Agent-Archive、Mobile-Intelligent-AI-System——各仓单开 PR，spec 对齐锚定版。
3. **PR 第二波（待发布）**：P1 发布完成后，按上表 pending 名单批量改 spec。
4. **验证**：每 PR 跑 `pnpm install --frozen-lockfile` + build；全矩阵重复包扫描脚本回归（101 组收敛进度核对）。

---

关联：[[yyc3-package-centralized-ops-decision]] [[yyc3-package-duplicate-scan-20261111]]
