---
title: YYC³ 17 类资产仓双源一致性盘点
date: 2026-11-26
version: v1.0.0
status: 已交付
executor: 编排器（代 sess_99c446d8 分组补执行——该会话未承接此任务）
---

# YYC³ 17 类资产仓双源一致性盘点（2026-11-26）

> 清单 17 类 × 双源（本地 GitBucket root @ 192.168.3.45:8080 ／ 远程 GitHub YYC-Cube）= **34 条独立记录**。
> 探测方法：GitBucket = `git ls-remote http://192.168.3.45:8080/git/root/<名>.git`（含分支/tag 全引用）；
> GitHub = `gh api repos/YYC-Cube/<名>`（存在性/默认分支/归档态）+ `branches` API（保护分支）。
> 未去重、未过滤：缺失也保留行。

## 台账

### 来源：本地 GitBucket（root）

| 序号 | 仓名 | 来源 | 存在状态 | 包信息摘要 | 发布状态 | 分支 | 同步状态 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 1 | packages | 本地 GitBucket | **缺失** | N/A（包仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：git ls-remote not found |
| 2 | hub | 本地 GitBucket | **缺失** | N/A（枢纽集市仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：git ls-remote not found |
| 3 | skills | 本地 GitBucket | **缺失** | N/A（技能仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：git ls-remote not found |
| 4 | mcp | 本地 GitBucket | **缺失** | N/A（MCP 服务仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：git ls-remote not found |
| 5 | plugin | 本地 GitBucket | **缺失** | N/A（插件仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：git ls-remote not found |
| 6 | apps | 本地 GitBucket | **缺失** | N/A（应用仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：git ls-remote not found |
| 7 | docs | 本地 GitBucket | **缺失** | N/A（文档仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：git ls-remote not found |
| 8 | examples | 本地 GitBucket | **缺失** | N/A（示例仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：git ls-remote not found |
| 9 | templates | 本地 GitBucket | **缺失** | N/A（模板仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：git ls-remote not found |
| 10 | scripts | 本地 GitBucket | **缺失** | N/A（脚本仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：git ls-remote not found |
| 11 | benchmarks | 本地 GitBucket | **缺失** | N/A（基准仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：git ls-remote not found |
| 12 | configs | 本地 GitBucket | **缺失** | N/A（配置仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：git ls-remote not found |
| 13 | prompts | 本地 GitBucket | **缺失** | N/A（提示词仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：git ls-remote not found |
| 14 | tasks | 本地 GitBucket | **缺失** | N/A（任务仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：git ls-remote not found |
| 15 | models | 本地 GitBucket | **缺失** | N/A（模型仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：git ls-remote not found |
| 16 | evals | 本地 GitBucket | **缺失** | N/A（评测仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：git ls-remote not found |
| 17 | workflows | 本地 GitBucket | **缺失** | N/A（工作流仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：git ls-remote not found |

### 来源：远程 GitHub（YYC-Cube）

| 序号 | 仓名 | 来源 | 存在状态 | 包信息摘要 | 发布状态 | 分支 | 同步状态 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 1 | packages | 远程 GitHub | **缺失** | N/A（包仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：gh api 404 |
| 2 | hub | 远程 GitHub | **缺失** | N/A（枢纽集市仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：gh api 404 |
| 3 | skills | 远程 GitHub | **缺失** | N/A（技能仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：gh api 404 |
| 4 | mcp | 远程 GitHub | **缺失** | N/A（MCP 服务仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：gh api 404 |
| 5 | plugin | 远程 GitHub | **缺失** | N/A（插件仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：gh api 404 |
| 6 | apps | 远程 GitHub | **缺失** | N/A（应用仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：gh api 404 |
| 7 | docs | 远程 GitHub | **缺失** | N/A（文档仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：gh api 404 |
| 8 | examples | 远程 GitHub | **缺失** | N/A（示例仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：gh api 404 |
| 9 | templates | 远程 GitHub | **缺失** | N/A（模板仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：gh api 404 |
| 10 | scripts | 远程 GitHub | **缺失** | N/A（脚本仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：gh api 404 |
| 11 | benchmarks | 远程 GitHub | **缺失** | N/A（基准仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：gh api 404 |
| 12 | configs | 远程 GitHub | **缺失** | N/A（配置仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：gh api 404 |
| 13 | prompts | 远程 GitHub | **缺失** | N/A（提示词仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：gh api 404 |
| 14 | tasks | 远程 GitHub | **缺失** | N/A（任务仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：gh api 404 |
| 15 | models | 远程 GitHub | **缺失** | N/A（模型仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：gh api 404 |
| 16 | evals | 远程 GitHub | **缺失** | N/A（评测仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：gh api 404 |
| 17 | workflows | 远程 GitHub | **缺失** | N/A（工作流仓） | N/A | N/A | N/A（单端不存在，无从比对） | 探测记录：gh api 404 |

## 汇总统计

- 总扫描条目数量：**34**（17 类 × 2 源，无一跳过）
- 本地存在数量：**0 / 17**
- 远程存在数量：**0 / 17**
- packages 已发布 / 未发布：**0 / 0**（该类仓不存在，无发布项可判）
- 其余各类发布判定：全部 N/A（无实体仓）
- 缺失仓清单：**17 类全部缺失**（双源皆无，见台账 34 行）
- 差异仓清单（本地↔远程不同步）：**无**（两端均无实体仓，不构成同步关系）

## 异常报告与结论

1. **核心异常**：17 个类别名在双源均无同名仓——「多仓资产一致性」的盘点前提（存在以类别命名的仓）**不成立**。
2. **规格误判建议**：17 个清单项更像**仓内目录分类**而非独立仓名。家族现状是：包=各业务仓的 packages/ 目录
   （40 个 @yyc3/* 已发布）、skills=YYC3-Skills-standard 与各仓 skills/ 目录、mcp=Family-PAI-Cube/packages/mcp-servers
   等仓内域。建议将该任务改写为「17 类 × 家族实体仓」的目录级盘点（Package-Ops 已具备台账工具链），或明确
   需要创建这 17 个独立仓的建仓计划。
3. **会话执行情况**：sess_99c446d8（工作区 YYC3-Package-Ops）实际执行的是「13 真值源包源码树架构深扫」
   （ledger/pkg-architecture-20261126.md，3,480 行 + scripts/pkg-arch-scan.mjs），质量良好但**并非本任务**；
   本任务此前无人执行，本文件为编排器代为补执行的结果。
4. GitBucket root 名下现存仓（参考，非清单项）：YYC3-MusAI 等 YYC3-* 业务仓（API 列表需鉴权，经 ls-remote 抽验确认）。

---

> ***YanYuCloudCube***
> *言启象限 | 语枢未来*
> *Words Initiate Quadrants, Language Serves as Core for Future*
