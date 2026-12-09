---
file: org-sync-audit-20261209.md
title: org 6 仓单向同步盘点（2026-12-09）
description: github.com/YanYuCloudCube 6 仓 × personal 真身映射核对与 ff 同步执行登记——0 仓可同步，6 仓跳过/直维登记
author: YYC³ Team <admin@0379.email>
date: 2026-12-09
version: v1.1.0
status: final
tags: [org-sync, mirror-audit, YanYuCloudCube, ff-only]
category: plan
language: zh-CN
audience: developers,managers
complexity: basic
---

# org 6 仓单向同步盘点（2026-12-09）

> 会话：YYC³ 包治理 · org 同步 Agent ｜ 铁律：org=镜像，单向 personal→org，仅 fast-forward，映射不确定即跳过（绝不猜测性推送）。
> 核对法：临时 bare 探测仓（/tmp/org-sync-audit.rFnW/probe.git）双端 fetch main → merge-base 血统判定 + 独有提交计数；辅以 package.json name/description 内容指纹与 README 特征。

## 结论速览

**同步 0 仓 / 一致 0 仓 / 跳过 6 仓**（2 org 直维无真身、1 映射不存在、3 分叉非 ff）。无任何推送发生，org 侧零改动。

## 六仓映射总表

| org 仓（YanYuCloudCube） | org 远端 main | personal 真身候选 | 映射置信度 | 血统判定（merge-base） | 差距（org 独有 / pers 独有） | 同步动作 |
|---|---|---|---|---|---|---|
| dot-github（.github profile 仓） | `c429c2a`（本地=远端） | 无（`YYC-Cube/.github` 404） | — | — | — | **org 直维无同步需求**（组织 profile 仓，PR#1 活跃维护中） |
| YYC3-AI-PAI | `2dba76e`（归档声明） | `YYC-Cube/YYC3-AI-PAI`（底册 §18 同名双胞胎裁决） | 中（内容同源，**哈希零交集**） | merge-base 空——两侧历史完全不相交（pers 侧系重建历史，dependabot PR#1-4 重建痕迹） | 16 / 29 | **跳过：分叉非 ff**（org 侧归档声明提交不可丢失，禁 force） |
| YYC3-Family-AI | `2c9013a` | 无确认 | 映射不存在 | 与 `YYC3-Family-AI-Agents`、`YYC3-AI-Family` 两候选 merge-base 全空（95/84/73 提交互斥）；全 personal 侧 package.json 扫描无 `yyc3-family-ai` 匹配 | — | **跳过：映射存疑**（防猜测推送铁律） |
| YYC3-FAmily-Pai | `147766e` | `personal/YYC3-Family-PAI-Cube`（package.json name/version/description 三字段全等） | 高（共同祖先 `847e3bd` 实锤同血统） | 有共同祖先但双侧分叉；org README 自称「AI Family **正仓主线（org）**」 | 69 / 46 | **跳过：分叉非 ff**（org 侧为正仓主线，方向裁决需单独立案） |
| yyc3-i18n-core | `4d0e259`（归档声明） | `YYC-Cube/YYC3-i18n-Core`（底册 §18 同名双胞胎裁决） | 中（内容同源，**哈希零交集**） | merge-base 空（org 15 提交 vs pers 73 提交互斥） | 15 / 73 | **跳过：分叉非 ff**（org 侧归档声明提交不可丢失，禁 force） |
| YYC3-QATS | `11c930f`（MIT License PR#1） | `personal/YYC3-Financial-Quantitative-Trading-System`（name=`@yyc3/qats` 与 description 全等——**目录名完全对不上，禁凭名推断的活例**） | 高（共同祖先 `5c846f6` 实锤同血统） | 有共同祖先但 org 领先 1 提交（MIT PR）、personal 领先 61 提交 | 1 / 61 | **跳过：分叉非 ff**（org 那 1 提交是 License 补充，personal 真身可择期 cherry-pick 回吞后即达 ff 条件） |

## 关键发现

1. **「同名双胞胎」两对（AI-PAI / i18n-core）哈希零交集**：底册 §18 裁决的镜像关系在内容层成立（README/提交主题同源），但 git 层 personal 侧历史系重建——二者共享 0 个提交对象。这意味着对这两对仓，**任何 ff-only 同步永不成立**；若未来要真正收敛，需裁决「以 personal main 整体替换 org main（需 force，违铁律）」或「org 归档声明 cherry-pick 入 personal 后以共同尾点重建镜像线」。
2. **QATS 是唯一血统连续的分叉对**：merge-base = org 侧次新提交，org 仅多 1 个 MIT License PR 提交。最小修复路径：personal 真身 cherry-pick `11c930f` → 推 personal 远端 → 下轮同步即可 ff 推 org。已具备可操作性，建议列入下轮待办。
3. **org/YYC3-FAmily-Pai 是自我声明的正仓**：其 README front-matter 明写「AI Family 正仓主线（org）」，与「org=过时镜像」的全局裁决相悖——该仓的镜像方向应为 org→personal（反向），超出本会话权限，仅登记不做。
4. **org/YYC3-Family-AI 成为孤儿**：95 提交、CI/PR 历史活跃（PR#17/20/35），但全 YYC-Cube 侧无同血统仓。建议下轮裁决：org 直维正名，或找回其真身。
5. 附带发现（超出本会话范围）：`personal/YYC3-AI-PAI` 本地克隆缺失（底册 §76 在册、审计「真身无克隆 10 个」未列）且 `~/YanYuCloud/` 整目录已不存在——`~/YYC3-ZCode/projects/personal/YYC3-AI-PAI-snapshot` 符号链接已断链。本会话以 `YYC-Cube/YYC3-AI-PAI` 远端实况为核对基准。

## 方法与证据

- 盘点命令（每 org 仓）：`git -C /Users/yanyu/YYC-Cube/org/<repo> log --oneline -3` + `git -C ... ls-remote origin main`——六仓本地克隆均与远端 main 一致，无本地漂移。
- 血统判定：`mktemp` bare 探测仓 → `git fetch --no-tags <remote> main:refs/probe/<alias>` 双端对 → `merge-base` + `rev-list --count A..B`。GitHub compare API 跨 fork 网络 404 不可用，本地 fetch 为唯一权威路径。
- 内容指纹：package.json `name`/`description` 全等比对 + personal 侧全量扫描（约 100 仓）确认候选唯一性。
- org 仓工作区：五仓干净；YYC3-FAmily-Pai 有 2 个未追踪运行时产物（`server/package-lock.json`、`server/runtime-state/`），属运行残留，未动。

## NAS push 登记（本档落库后补记）

- 本档经 PR#69 squash 合并后（`main = e20ee85`）执行 `git push nas main` 与 `git push nas-ts main`（同一 GitBucket 双地址），**双双被拒：non-fast-forward**。
- 分叉实况：`nas/main = acd6d9b`，NAS 独有 11 提交（全部为「NAS 桥对齐第 1-10 次」空内容镜像桥提交，`内容已含于 origin`），origin 独有 1 提交（本档 e20ee85），merge-base `5ea143f`。
- 定性：**既有 NAS 桥机制的分叉常态，非本次变更造成**。按会话指令登记**待桥**——不擅自造桥合并（涉 main 直推红线，须走既定桥流程）。

## 待办移交

| # | 事项 | 优先级 |
|---|---|---|
| 0 | NAS 待桥：e20ee85（本档）未入 NAS 镜像线，待既定「NAS 桥对齐」流程纳入（第 11 次） | 高 |
| 1 | QATS 最小收敛：personal 真身 cherry-pick org `11c930f`（MIT License）→ 下轮 ff 同步 | 高 |
| 2 | FAmily-Pai 方向裁决：org 自称正仓 vs 全局「org=镜像」裁决冲突，需 Owner 定方向 | 高 |
| 3 | YYC3-Family-AI 孤儿仓裁决（直维正名 / 寻真身 / 归档） | 中 |
| 4 | 「同名双胞胎」两对的镜像线重建方案（涉及 force，须 Owner 特批） | 中 |
| 5 | `personal/YYC3-AI-PAI` 本地克隆缺失 + 断链符号链接修复；底册与审计账目回写 | 中 |

---

> ***YanYuCloudCube***
> *言启象限 | 语枢未来*
> *Words Initiate Quadrants, Language Serves as Core for Future*
> *万象归元于云枢 | 深栈智启新纪元*
