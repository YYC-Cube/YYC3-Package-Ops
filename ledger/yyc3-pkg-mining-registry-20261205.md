---
file: yyc3-pkg-mining-registry-20261205.md
title: YYC3-包资产留矿登记（D9 骨架 12 件 + N10/N12/N13/N14 四批 · 2026-12-05/12-10）
description: 全量闭环批次①留矿登记——D9 A-101 骨架 12 件 + 批次①收尾四批平移（N10 Hermes/NemoClaw 合并仓抢救项、N12 S3 管理域剩余资产六件、N13 S3 平台运维件十件+蓝图切换/S4/S5 废止登记、N14 16 件 AI 平台件+agent-core 撞名废止），指明矿源位置与件数，不排期
author: YYC³ Team <admin@0379.email>
version: v1.1.3
created: 2026-12-05
updated: 2026-12-12
status: active
tags: [package-ops, mining-registry, D9, skeleton, six-domain, N-series, s3-pool, deprecation]
category: ledger
language: zh-CN
audience: developers,managers
complexity: beginner
---

> ***YanYuCloudCube***
> *言启象限 | 语枢未来*
> *Words Initiate Quadrants, Language Serves as Core for Future*
> *万象归元于云枢 | 深栈智启新纪元*

# YYC3-包资产留矿登记（2026-12-05 批次① + 2026-12-10 批次①收尾）

## D9 定案：A-101 骨架 12 包留矿

- **裁决**：D9（plans/yyc3-full-closure-plan-20261205.md §五，2026-12-05 全按推荐定案）——**留矿**（废弃归档不执行；骨架 0/0 依赖无发布价值，亦不删除）。
- **矿源位置**：`org/YanYuCloudCube`（A-101，主源明细 L27994 段；org 仓=镜像，铁律 2 禁止反向开发）。
- **件数与清单**（主源明细 L28002-28013 实测，均 0.1.0 · 0/0 依赖 ·【未发布】）：

| # | 包 | 目录 |
|---|---|---|
| 1 | @yyc3/yyc3-edge-cube | yyc3-Edge/cube |
| 2 | @yyc3/yyc3-edge-yu | yyc3-Edge/yu |
| 3 | @yyc3/yyc3-edge-cloud | yyc3-Edge/cloud |
| 4 | @yyc3/yyc3-edge-yan | yyc3-Edge/yan |
| 5 | @yyc3/yyc3-fn-cube | yyc3-fn/cube |
| 6 | @yyc3/yyc3-fn-yu | yyc3-fn/yu |
| 7 | @yyc3/yyc3-fn-cloud | yyc3-fn/cloud |
| 8 | @yyc3/yyc3-fn-yan | yyc3-fn/yan |
| 9 | @yyc3/yyc3-finance-cube | yyc3-finance/cube |
| 10 | @yyc3/yyc3-finance-yu | yyc3-finance/yu |
| 11 | @yyc3/yyc3-finance-cloud | yyc3-finance/cloud |
| 12 | @yyc3/yyc3-finance-yan | yyc3-finance/yan |

- **留矿语义**（清单 §七·闭环判定口径 5）：清单入域仓 ledger（本文件），指明矿源位置与件数，不排期；如未来六域 fn/finance 域包扩容需要 Edge/Yu/Cloud/Yan 四线骨架，从此处起矿。
- **联动标注**：主源明细对应 12 行已追加「✅D9 定案：留矿（ledger 登记，不排期）(2026-12-05)」。

---

## N10 登记：Hermes/NemoClaw 合并仓抢救项（2026-12-10 批次①收尾）

- **裁决**：N10（清单 §2.7）留矿登记终态——主源《六域资产-实况明细》B 部注记（L28600）「Hermes-Agent（家族增量 219 文件）与 NemoClaw（564 文件）的独有部分已列入合并仓建议抢救项」平移入矿册；抢救执行不排期。
- **矿源位置**：`personal/YYC3-Hermes-Agent` + `personal/YYC3-NemoClaw`（主源 B 部「外来快照 / 上游派生仓」12 仓之二，域资产不计入家族）。
- **两仓来源与独有文件类别概览**：

| 矿源仓 | 上游派生 | 家族增量（独有） | 包条目 | 独有文件类别概览 |
|---|---|---|---|---|
| personal/YYC3-Hermes-Agent | NousResearch/hermes-agent 派生 | 219 文件 | 12 | 家族运维脚本（scripts/yyc3-hermes-app.sh · yyc3-maintenance.sh · com.yyc3.hermes-maintenance.plist）· 家族展示/HUB 资产（pubilc/YYC3-HERMES-HUB-OFFLINE.html · yyc3-icons/ · yyc3-family.png）· 实施专家会话文档（docs/hermes-agent-实施专家-20261023/-20261024）· 团队规范副本（docs/YYC3-团队通用-标规文档 / -开发规范）· 展示站点提示词（docs/YYC3-项目展示站点-生成提示词.md）· 桌面/引导应用（apps/bootstrap-installer · desktop · shared） |
| personal/YYC3-NemoClaw | NVIDIA/NemoClaw 快照 | 564 文件 | 5 | agents/yyc3 家族智能体（config · manifest.yaml · policies · skills）· 家族补测批（actions/adapters/credentials/inference 模块测试补充）· CI 统一化（package-lock 同步 · pnpm 统一） |

- **留矿语义**（清单 §七·闭环判定口径 5）：如未来合并仓（AI-Family-Agent-HUB 谱系）需要 Hermes/NemoClaw 家族独有件，从此处起矿；上游快照卷维持只读，家族增量不删除、不排期。
- **证据**：主源明细 L28591/L28594（B 部表两行）+ L28600（B 部注记）；L61-62 终态对照（Hermes 依赖对齐合并 ✅ · NemoClaw PR 关闭 NVIDIA 参考栈定性 ✅）。

---

## N12 登记：S3 管理域剩余资产池（六件留矿，2026-12-10 批次①收尾）

- **裁决**：master-record §五#2（deep-analysis/yyc3-master-record-20261205.md）「管理域剩余通过资产已登记为逐案评估池，未排期」→ 2026-12-05 用户裁决基座建设线全线废止 → **基座线废止转留矿**终态（清单 N12 行 ✅）。
- **矿源位置**：79 舰队 Clube-Management-System `lib/`（KB-UI 冻结矿区，S1 分级 A 级；实测经 `/tmp/s3-rolling` 副本 install 基线——lib 层 19 套件全绿白名单，deep-analysis/yyc3-s3-rolling-admin-baseline-20261205.md）。
- **六件清单**：

| # | 件 | 矿源层 |
|---|---|---|
| 1 | encryption | lib/security |
| 2 | redis | lib/cache |
| 3 | auth-store | lib/store |
| 4 | monitoring | lib/monitoring（logger · metrics 双件合并计一池位） |
| 5 | business-intelligence（BI） | lib/bigdata |
| 6 | smart-energy-management（IoT） | lib/iot |

- **留矿语义**：如未来 `@yyc3/lib` services 续批重启（逐案评估口径 D 沿用——零 SDK 通用服务扩 lib、依赖 LLM SDK 的 AI 件逐案域仓评估），从此处起矿；本登记不排期。

---

## N13 登记：S3 平台运维件池（10 件逐案）+ 蓝图消费切换/S4/S5 废止登记（2026-12-10 批次①收尾）

- **裁决**：master-record §五#3 续批池「平台运维件 10 件逐案（口径 D 已确认沿用）」留矿 + §五#7 蓝图消费切换「前提证伪改判挂起」废止（清单 Z4 撤单）+ §五#6 S4 组件级 RAG/S5 CLI 滚动废止（清单 Z5 撤单）——三线合并登记（清单 N13 行 ✅废止+留矿终态）。
- **矿源位置**：89 舰队 YYC3-AI-Family-Matrix `lib/`（工作源；对照源 YYC3-Cloud AI FAmily 近镜像——deep-analysis/yyc3-s3-lib-services-delivery-20261205.md 双矿基线）。冻结矿区。
- **运维件 10 件清单（逐案池）**：

| # | 件 |
|---|---|
| 1 | alerting-manager |
| 2 | api-config |
| 3 | api-docs-generator |
| 4 | bridge-client |
| 5 | deployment-manager |
| 6 | disaster-recovery |
| 7 | docs-generator |
| 8 | family-db-bridge |
| 9 | penetration-tester |
| 10 | performance-benchmark |

- **留矿语义**：逐案评估制——未来若逐件立项过门（SDK 面逐案），从此处起矿；本登记不排期。
- **废止登记（并入本矿册废止节）**：
  - **蓝图消费切换（Z4）**：master-record §五#7 已核实「ui 2.2.0 与蓝图件同源不同形（非双形），强切=功能损失，违不做损失性决定」→ 前提证伪改判挂起；清单 Z4 正式撤单（三选项 a/b/c 不再呈报）；T09 蓝图件维持独立登记。裁决 a 反向增强批（CL PR#104 草稿，DataTable 超集化+StatCard 补齐）独立推进，不入留矿范围。
  - **S4 组件级 RAG / S5 CLI / 视觉回归（Z5）**：master-record §五#6 滚动线撤单登记（清单 Z5）。六域明细 S 级语料入库（§五#5）独立保留，不随本撤单波及。

---

## N14 登记：16 件 AI 平台件 + @yyc3/agent-core 撞名废止（2026-12-10 批次①收尾）

- **裁决**：治理裁决 C（master-record §一 CI 确认门）曾立项 `@yyc3/agent-core` 0.1.0（改名因 `@yyc3/agent-runtime` 被 Archive 仓占用——npm 1.2.1 实锤）→ 2026-12-05 用户裁决 @yyc3/agent-core 立项废止（清单 Z2；npm E404 未注册实发=无需 npm 侧处置）→ **16 件 AI 平台件留矿登记**（清单 N14 行 ✅废止+留矿终态；归属治理空位=packages/ai 实为业务域包、Agent 平台能力归 web-ui 口径，不做损失性决定）。
- **矿源位置**：89 舰队 YYC3-AI-Family-Matrix `lib/` AI 域（冻结矿区；S3 滚动批 AI 域预分类三池之一——通用基础件 10 件已入 `@yyc3/lib` 0.5.0、平台运维件 10 件见 N13、AI 平台件 16 件本节留矿）。
- **16 件清单（类目口径，master-record §五#3 续批池清单平移）**：

| # | 类目 | 说明 |
|---|---|---|
| 1 | agent-system | 智能体系统件 |
| 2 | mcp-server | MCP 服务件 |
| 3 | model-router | 模型路由件 |
| 4 | llm-bridge | LLM 桥接件 |
| 5 | yyc3-core-* | 家族核心族件（通配族） |

  合计 **16 件**（命名类目 4 + yyc3-core-* 族；源登记口径=16 件整，逐件展开清单以矿源冻结卷实测可复现为准，本矿册按类目平移不拆件）。
- **留矿语义**：如未来 AI 平台能力包（web-ui Agent 能力面或独立 scope）重启立项，从此处起矿；本登记不排期。
- **撞名废止注记**：`@yyc3/agent-runtime`（Archive 仓占用，npm 1.2.1 在线）与 `@yyc3/agent-core`（未注册 E404，立项撤单）两个名位均废止，不再立项复用。

---

## NAS 镜像同步注记（2026-12-10 · 待桥登记）

- 本矿册 v1.1.0 四批登记随 PR#71 squash 合并分发（origin main = `902edee`）。
- NAS push 实况：`git push nas main`（http://192.168.3.45:8080）与 `git push nas-ts main`（http://100.65.172.88:8080，同一 GitBucket 双地址）**双双 non-fast-forward 拒推**——NAS 侧 main = `9212f07`（NAS 桥对齐第 11 次，内容已含于 origin PR#69/70），origin 独有 1 提交（#71），merge-base = `32d84ff`。
- 处置：按 plans/org-sync-audit-20261209.md §NAS push 实况先例登记**待桥**（待既定「NAS 桥对齐」流程第 12 次纳入），**不擅自造桥合并（涉 main 直推红线）、不强推**；待桥期间本矿册以 origin（github.com/YYC-Cube/YYC3-Package-Ops）为分发真值。

### 2026-12-12 续记（第 13 次待桥）

- 收官落档分发（PR#73，origin main = `f113c64`：清单 v1.3.0 §八 终态统计 + STATUS ai W10 + 六域全量闭环战报节）`git push nas main` / `git push nas-ts main` **双双 non-fast-forward 拒推**——NAS 侧 main = `98701fe`（**NAS 桥对齐第 12 次产物**：merge 纳入 PR#71/72 期镜像分支，内容=origin #72 已同步），origin 独有 1 提交（#73），merge-base = `34c9768`。
- 处置：同先例登记**待桥**（第 13 次桥流程纳入），**不擅自造桥、不强推**；分发真值维持 origin。

### 2026-12-12 续记（第 14 次待桥 · N9 清偿分发）

- N9 清偿终态分发（PR#75，origin main = `e00a97a`：清单 v1.3.1 §二 N9 行 ✅ 清偿终态 71→2 + §8.1 N 系收官 12/15 + 低位另档桶标注）`git push nas main` / `git push nas-ts main` **双双 non-fast-forward 拒推**——NAS 侧 main = `8cf3081`（**NAS 桥对齐第 13 次产物**：merge 纳入 PR#73/74 期镜像分支），origin 独有 1 提交（#75），merge-base = `125fbab`。
- 处置：同先例登记**待桥**（第 14 次桥流程纳入），**不擅自造桥、不强推**；分发真值维持 origin。

### ⚠️ 2026-12-13 重大发现：GitBucket 容器遭 TOS 系统周期性 SIGKILL（根治建议）

- **现象**：gitbucket 容器（2be85474c80d）**Exit 137=SIGKILL（非 OOM，OOMKilled:false）**，运行 ~42 分钟后被杀；杀后 NAS **并未重启**（uptime up 2 days，其余容器 Up 正常）——排除 daemon 重启/OOM 两类常见因。
- **定性**：TOS 系统对**非应用中心管理的手动 docker run 容器**存在周期性 SIGKILL 清理策略（gitbucket 系手动容器，restart policy 虽为 unless-stopped 仍被外部 kill——policy 只管 daemon 重启场景，管不了外部 kill）。主会话诊断链：双通道 2ms 快速拒推 → SSH+unix-socket 容器列表 → gitbucket exited 137 → start 复活 → **42 分钟窗口内完成第 19/20 次桥推送**（ebda4b5/f698722 均成功）。
- **处置模式（复发即用）**：`ssh -p 9557 yyc3-45 "curl -s -X POST --unix-socket /var/run/docker.sock http://localhost/containers/2be85474c80d/start"` → 12s 后 ls-remote 验证 → **立即趁窗口执行桥推送**（窗口 ~42 分钟）。
- **根治建议（需 Owner 裁决）**：①将 GitBucket 迁入 TOS 应用中心管理（TOS 管理的容器豁免清理）②或查 TOS 容器清理策略白名单机制 ③或迁移 GitBucket 数据至更具持续性的宿主（当前 GitBucket=冷备镜像，桥法+窗口推送已可维持分发）。
- 本节登记后桥计数：第 19 次（ebda4b5）+ 第 20 次（f698722，窗口内）已完成，NAS main 已含 origin 至 PR#83 全部内容。
- 关联背景：N9 主体清偿载体=projects/YYC3-Mobile-Intelligent-AI-System PR#3（squash 69440ed，pnpm audit 71→2，critical/high 清零），已随 origin 完成；本仓登记行仅文档回写。

---

## 变更历史

| 版本 | 日期 | 变更 |
|---|---|---|
| v1.0.0 | 2026-12-05 | 初版：D9 定案 A-101 骨架 12 包留矿登记（矿源 org/YanYuCloudCube，主源明细 L28002-28013 实测清单） |
| v1.1.0 | 2026-12-10 | 批次①收尾四批平移：N10 Hermes/NemoClaw 合并仓抢救项（两仓来源+219/564 独有类别概览，B 部注记 L28600 平移）· N12 S3 管理域剩余资产六件（encryption/redis/auth-store/monitoring/BI/IoT，master-record §五#2 转留矿）· N13 S3 平台运维件十件逐案池 + Z4 蓝图消费切换/Z5 S4·S5 废止登记（master-record §五#3/#6/#7）· N14 16 件 AI 平台件类目清单 + agent-core 立项废止/agent-runtime 撞名注记（master-record §五#3，清单 Z2）；对应清单 N10-N14 四行 ✅终态，清单版本 v1.1.1→v1.2.0 |
| v1.1.1 | 2026-12-10 | NAS 待桥登记：v1.1.0 分发（PR#71，origin main=902edee）NAS/nas-ts 双地址 non-fast-forward 拒推（NAS main=9212f07 桥对齐第 11 次，origin 独有 #71，merge-base=32d84ff）；按 org-sync-audit-20261209 先例登记待桥（第 12 次桥流程纳入），禁 force；新增「NAS 镜像同步注记」节 |
| v1.1.2 | 2026-12-12 | NAS 待桥续记（第 13 次）：收官落档分发（PR#73，origin main=f113c64——清单 v1.3.0 §八 终态统计+STATUS ai W10+六域战报节）NAS/nas-ts 双地址 non-fast-forward 拒推（NAS main=98701fe=桥对齐第 12 次产物，内容=origin #72；origin 独有 #73，merge-base=34c9768）；同先例登记待桥，禁 force 不强推 |
| v1.1.3 | 2026-12-12 | NAS 待桥续记（第 14 次）：N9 清偿终态分发（PR#75，origin main=e00a97a——清单 v1.3.1 N9 行 ✅71→2+N 系收官 12/15+低位另档标注）NAS/nas-ts 双地址 non-fast-forward 拒推（NAS main=8cf3081=桥对齐第 13 次产物；origin 独有 #75，merge-base=125fbab）；同先例登记待桥，禁 force 不强推；关联 N9 主体=Mobile 仓 PR#3（69440ed）audit 71→2 critical/high 清零 |

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
