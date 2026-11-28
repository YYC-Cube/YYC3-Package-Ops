---
file: YYC3-团队通用-包资产运维治理标规.md
title: YYC³ 团队通用-包资产运维治理标规
description: 包管理域（YYC3-Package-Ops）实体化后的包资产运维治理标准——治理模型、台账口径、快照流程、发布流水线、依赖对齐与质量门禁
author: YYC³ Team <admin@0379.email>
version: v1.0.3
created: 2026-11-23
updated: 2026-11-26
status: stable
tags: [package, governance, ops, ledger, version-anchor, npm]
category: general
language: zh-CN
audience: developers,managers
complexity: intermediate
---

# YYC³ 团队通用-包资产运维治理标规

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

---

## 第一章 总则

### 1.1 效力定位

1. 本标规是《YYC³ 代码资产台账管理大纲》在"包管理域实体化"之后的**运维级执行规范**；与大纲冲突时以大纲为准。
2. 本标规约束三类角色：**包管理域**（YYC3-Package-Ops 仓）、**真值源仓**（包源码之家）、**消费项目仓**（只消费锚定版本的仓）。
3. 依据 2026-11-21「项目中不再同步包管理，统一分离管理运维」决策，本标规自 2026-11-23 起执行。

### 1.2 统一管理途径（是否建仓的裁决）

**裁决：不建统一包 monorepo；包管理域仓 YYC3-Package-Ops 即管理实体。**

| 方案 | 说明 | 裁决 |
|---|---|---|
| A. 统一包 monorepo | 全部 @yyc3/* 包迁入一个仓 | ❌ 1134 实例/108 仓迁移代价巨大，违反"不做损失性决定" |
| B. 域仓即管理实体 | 包源码留在真值源仓；域仓持有台账 + 锚定 + 工具链 + 发布流水线 | ✅ **采纳** |
| C. 项目仓自行登记台账 | 各项目仓自维护包清单 | ❌ 2026-11-21 决策已废止 |

**三方分工**：

- **包管理域（YYC3-Package-Ops）**：唯一台账（ledger/ 快照只增不改）、唯一锚定（VERSION_ANCHOR.yaml）、快照与依赖检查工具链（scripts/）、修复/发布计划与事件归档（plans/）。
- **真值源仓**：包源码之家（Component-Library/ui 族、AI-Agent-Archive/运行时族、i18n-Core、Family-PAI-Cube/core 等，真值源归属以大纲 4.1.2 及融合决策为准）。发布动作在真值源仓执行，须经域内确认门。
- **消费项目仓**：只消费锚定版本；不登记台账、不复制包源码、不自行发布。

---

## 第二章 台账口径（对齐初始审核文档）

以下口径继承自初始审核文档 `deep-analysis/yyc3-package-ledger-20261121.md`，**逐字对齐**：

1. **包实例 ≠ 唯一包**：docs/模板副本、镜像仓副本均按实例计入，重复项全部统计不省略；`跨仓重复度` 列标明包名分布仓数。
2. **发布状态为实测值**：非私有包逐名查询 npm registry；私有（private:true）一律标"私有未发布"，不查询。
3. **版本差异显式标注**：`已发布(本地X/npmY)` 格式标注漂移，供收敛排序参考。
4. **查询失败需重测**：网络/限流失败标"查询失败"，下次快照重测（2026-11-23 快照已通过 encodeURIComponent + 405 判定实现 0 失败）。
5. **名称非法判定**：npm 禁止非 ASCII 命名，中文名包 registry 返回 405 → 标"名称非法(不可发布)"，只能本地引用，收敛时改名或降级为项目内模块。
6. **快照只增不改**：历史快照归档不覆盖；对比结论写入当期 MD。

---

## 第三章 快照与依赖检查

### 3.1 台账快照（scripts/ledger-snapshot.mjs）

```bash
node scripts/ledger-snapshot.mjs            # 扫描 → npm 实测 → CSV/MD/机读 JSON → 与上期 diff
node scripts/ledger-snapshot.mjs --no-npm   # 仅重扫本地，npm 数据复用上期
```

要点：npm 实测失败需重测；快照日期用本地时区；/tmp 跨天会被系统清空，**持久数据一律入 ledger/data/**。

**配套工具（2026-11-26 起）**：
- `scripts/deps-check.mjs`——依赖引用检查（可解析性 + 无损失动作分类，npm 状态复用快照）
- `scripts/pkg-arch-scan.mjs`——**真值源包文件架构扫描**（ledger/pkg-architecture-*.md，深度 4 层 src 全展开）

### 3.3 锚定月度复核（2026-11-26 铁律补充）

**每月全量复核锚定 vs npm**（脚本遍历 stable 段逐名 `npm view` 比对）——2026-11-26 首轮复核 33 项揭示 12 处不实（theme 虚高未发布/effects·yyc3-cli 落后/9 个未发布包违规入 stable），已全部修正。复核修正三原则：npm 更高则采纳、本地虚高则回调、未发布则移出 stable 并入待发布清单。

### 3.2 依赖检查（scripts/deps-check.mjs）

```bash
node scripts/deps-check.mjs                 # 扫描全区依赖引用 → 可解析性判定 → 无损失动作分类 → CSV/MD
```

分类口径：P0 断链 / 跨主版本待评估 / 防降级跳过 / 内部接线保留 / 版本一致 / 其他需处理。P0 分布按仓输出，与 plans/ 修复计划联动。

---

## 第四章 依赖对齐执行规范

### 4.1 无损失三原则（第一波确立）

1. **防降级**：npm latest < spec 要求 → 跳过不改。
2. **防跨主版本**：目标 major ≠ spec major → 跳过，标记待评估（见 plans/ 跨主版本评估）。
3. **peerDependencies 保护**：契约声明不自动改。

### 4.2 lockfile 同步铁律

改 `package.json` 必须同一批次同步 lockfile（pnpm：`pnpm install --lockfile-only --ignore-scripts`；npm：`npm install --package-lock-only --ignore-scripts`），否则 CI `--frozen-lockfile` 安装即失败（第一波实证）。stderr 为空时用 `2>&1` 重捕获。

### 4.3 锚定取值铁律（第一波 ui 事件教训）

**锚定值必须取 npm 实测 latest；本地真值源最高版未发布时禁止进 stable 锚定。**
事故记录：ui 本地 2.1.0 未发布即锚定，3 个消费仓 12 处 `^2.1.0` 无法解析（ERR_PNPM_NO_MATCHING_VERSION），已回调 2.0.2（域仓 PR#1 已合并）。P1 发布 2.1.0 后方可回调锚定。

### 4.4 并发治理

**禁止在同一仓并发 git 操作**（教训：多脚本并发操作同一仓导致分支状态混乱）。多仓并行时按仓串行、仓间并行。

### 4.5 工具解析规范

VERSION_ANCHOR.yaml 解析必须剥离注释行（教训：注释示例值污染 stable 锚定）。

---

## 第五章 发布流水线（P1 批次）

### 5.1 发布前置审计

发布就绪度审计必须由工具输出（build/types/files/test/publishConfig 五项），审计明细见域仓 `plans/yyc3-p1-publish-readiness-audit-20261123.md`。2026-11-23 初审结论：

| 包 | 真值源仓 | 版本 | 结论 |
|---|---|---|---|
| @yyc3/core | Family-PAI-Cube | 1.4.0 | ✅ 五项全绿，**就绪**（发布需确认门） |
| @yyc3/shell | CloudPivot-Dev | 1.1.0 | 🔧 基建 PR#3 已建（tsup+dts+files+exports）；合并后**就绪** |
| @yyc3/core-engine / five-dimensional-management / learning-system / widget-ui | Learning-Platform | 1.0.0 | 🔧 需补 files/test/publishConfig，部分 main=src 需改 dist 形态 |
| @yyc3/plugin-ai-family | CloudPivot-Dev | 1.1.0 | 🔧 需补构建基建（同 shell 模式） |

### 5.2 发布流程（每包）

真值源仓分支 → CI 门禁（大纲 3.3）→ **域内确认门（负责人批准发布版本）** → 版本锚定更新（先改锚定再发布）→ npm publish → 台账登记（域内快照自动捕捉）。

发布动作一律 **npm publish 需负责人确认**，工具与代理不得自行执行。

### 5.3 发布包协议检查（2026-11-26 ui@2.1.0 事故铁律，强制）

**发布前必须对产物执行解包审计**：`npm pack` 后解包检查 **dependencies / peerDependencies / optionalDependencies 三面**——**严禁 workspace:/file:/link: 协议出现**（违反大纲 3.2.2，消费者 npm install 即崩）。

事故档案：
- ui@2.1.0 发布携带 `@yyc3/theme: workspace:*`（dependencies）→ DataNexus 等消费者安装崩溃 → 2.1.1 修复（theme→^1.0.0）。
- **shell@1.1.0 追溯债（2026-11-27 Make 线消费侧实测）**：peerDependencies 携带 `@yyc3/plugin-llm: workspace:*`——**`peerDependenciesMeta.optional: true` 不豁免 URL 解析**（npm 安装时仍解析 peer 声明 → "Unsupported URL Type" 直接失败）；同批扫描 plugin-ai-family@1.1.2 同款（family-core peer）→ 分别 1.1.1 / 1.1.3 修复（peer 移除 + devDependencies workspace 链接保测试，dry-run 验 tarball 清洁）。
- 检查盲区警示：`npm view <pkg> dependencies` 全干净不代表安全——**元凶可在 peer 面**；dry-run 通过 ≠ scope/协议终态（dry-run 不校验 org 归属）。

**消费侧复验（2026-11-27 Make 线方法学采纳，强制）**：发布后必须以**干净目录 `npm i <pkg>@<version>` + 导入冒烟**复验（Make 线 deep-analysis/yyc3-foundation-verification-20261127.md §二 方法）——发布域内四关全绿 ≠ 消费者安装路径可用。

工具链建议：CI 发布流水线内置协议检查步骤（命中即阻断）。

---

## 第六章 质量门禁与 PR 合并规则

### 6.1 合并判定标准

1. **绿合并**：PR 全部检查通过 → 合并。
2. **预存红判定**：PR 失败检查名 ⊆ 基线失败集合。基线判定注意：
   - main tip 的 check-runs 不能覆盖 PR-only 工作流——PR-only 工作流改用该仓历史 PR 的历史结论判定；
   - 基础设施类失败（如 chromatic 缺 token）按预存红处理，须在合并说明中注明。
3. **扣住**：PR 引入基线外的新失败 → 扣住待修，禁止合并（大纲 6.1）。
4. **坏 hook**：仓内 pre-commit/pre-push 引用缺失命令（如 prek）时，允许 `--no-verify` 提交推送，但必须在 commit message 注明。

### 6.2 门禁内容

CI 必须包含：依赖扫描、循环依赖检测、安全审计、类型检查、构建校验（承大纲 6.1）。

### 6.3 发布包覆盖率硬性铁律（2026-11-26 强制，取代大纲 3.3 分级基线）

**所有发布包的测试覆盖率（行/分支/函数三项）必须 >85%**——不分核心/领域/私有等级，统一 85% 红线：

1. 发布确认门前必须提交 coverage 报告（vitest/vitest --coverage 或等价工具输出）；
2. 任一维度 ≤85% → **禁止发布**，补测试后复审；
3. CI coverage 门禁内置阈值（`coverage.thresholds.lines/branches/functions/statements = 85`）；
4. 零测试包 = 覆盖率 0% = 不可发布（plugin 系五件套属此类，须补测试后过门）。

**已发布包追溯**：本铁律生效前已发布的包，须在下一次版本发布前补齐至 >85%。

---

## 第七章 状态机与事件治理

### 7.1 包状态机

```
已发布（npm 实测存在） ─┬─ 版本一致
                        ├─ 版本漂移（本地X/npmY）
未发布（npm 404）
私有未发布（private:true，不查询）
名称非法（非 ASCII，405，不可发布）
查询失败（待重测）
```

### 7.2 事件治理

1. 治理事件（如 ui 2.1.0 锚定事故）归档至域仓 `plans/`，写明根因、波及面、修正动作、预防条款。
2. 事件复盘产生的规范修正直接修订本标规并升版（v1.0.0 → v1.0.1 …）。

---

## 第八章 修订与生效

1. 本标规 v1.0.3 自 2026-11-27 起执行（v1.0.0 2026-11-23 / v1.0.1-v1.0.2 2026-11-26 / v1.0.3 2026-11-27）。
2. 修订须在 YYC3-Package-Ops 域仓提出（分支 + PR），评审通过后升版。
3. 未尽事宜按《YYC³ 代码资产台账管理大纲》核心原则执行。
4. **v1.0.1 变更**：新增 §5.3 发布包协议检查（ui@2.1.0 事故铁律）、§3.3 锚定月度复核（12 处不实教训）、§3.1 配套工具补录（deps-check / pkg-arch-scan）。
5. **v1.0.2 变更**：新增 §6.3 发布包覆盖率硬性铁律——行/分支/函数三项统一 >85%（取代大纲 3.3 分级基线），零测试包不可发布。
6. **v1.0.3 变更**：§5.3 补强——协议检查扩至 **optionalDependencies 三面覆盖** + shell@1.1.0 追溯债档案（**peerDependenciesMeta optional 不豁免 URL 解析**实锤）+ **消费侧复验条款**（干净目录 npm i + 导入冒烟强制，Make 线方法学采纳）。

---

## 关联文档

- 《YYC³ 代码资产台账管理大纲》——上位规范
- 初始审核文档：`deep-analysis/yyc3-package-ledger-20261121.md`（口径来源）
- 域仓章程：`YYC3-Package-Ops/README.md`
- P0 修复计划 / 第一波执行日志 / P1 发布就绪审计：域仓 `plans/`

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
