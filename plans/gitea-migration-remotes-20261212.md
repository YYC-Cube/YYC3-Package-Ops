---
file: gitea-migration-remotes-20261212.md
title: 全家族仓 NAS remote 批量切换 GitBucket→Gitea（personal 域映射登记）
description: personal 全仓 Gitea remote 批量切换执行档——22 仓指纹映射表（SHA 血统+package.json 双指纹）、7 仓 remote 切换实录、同步状态、14 仓跳过原因
author: YYC³ Team <admin@0379.email>
date: 2026-12-13
version: v1.0.0
status: stable
tags: [gitea-migration, nas-remote, gitbucket, personal, package-ops]
category: plan
language: zh-CN
audience: developers,managers
complexity: basic
---

# 全家族仓 NAS remote 批量切换 GitBucket→Gitea（personal 域映射登记）

执行：YYC³ 包治理会话 · Gitea 迁移切换 Agent ｜ 日期：2026-12-13 ｜ Gitea：`http://100.65.172.88:8026`（yyc3 owner，私有模式）

## 0. 与任务书的差异声明

- 任务书预期「yyc3 owner 下 42 仓」，**API 实测为 22 仓**（`/api/v1/users/yyc3/repos` 与 `/repos/search` 双端点核对一致；yyc3 为用户非 org，`orgs/yyc3` 不存在）。另有 1 仓 `YanYuCloudCube/_cargo-index` 属 org 侧 cargo 索引，不在本批次范围。本档以 22 仓实测为准。
- 命名雷区遵守：所有映射经 **SHA 血统（merge-base 祖先判定）+ package.json name** 双指纹核对，禁止目录名推断。实测证明必要——至少 4 仓（Baby-MoChen/MiniMax-3/Leisuremanage/family-ai-agents）目录名近似但**零血统**，若凭名切换将污染真身。
- 路由实证：Gitea 磁盘文件名小写（`yyc3-package-ops.git`）但 API full_name 大写混排（`YYC3-Package-Ops`），**两种路径均可路由**（域仓 nas remote 用小写路径 ls-remote/push 成功）。本批次统一采用 API full_name。

## 1. 映射成立仓（8 · remote 已切换）

指纹方法：scratch 裸仓双侧 fetch（Gitea 全分支 25 ref × personal 113 仓 342 分支），merge-base 祖先判定 + package.json name 比对。

| Gitea 仓 | personal 真身 | 指纹依据 | 置信度 | remote 动作 | 同步状态 |
|---|---|---|---|---|---|
| `yyc3/YYC3-Package-Ops`（main） | **域仓** `/Users/yanyu/YYC-Cube/YYC3-Package-Ops`（非 personal/ 下） | 血统 main SAME-TIP `e8f48f07`（已切样本） | 高 | 已切（nas+nas-ts 均 Gitea） | **已同步**（领先 0） |
| `yyc3/YYC3-0379-World`（main） | `personal/YYC3-0379-World` | 血统 PERS-AHEAD（Gitea tip=63918905 为本地祖先）+ origin 名称精确 | 高 | **add 新增**（原无 nas） | **待推**（本地领先 41） |
| `yyc3/YYC3-AI-API-Token-Console` | `personal/YYC3-AI-API-Token-Console` | 血统 PERS-AHEAD + 名称精确 | 高 | add 新增 | **待推**（本地领先 58） |
| `yyc3/YYC3-AI-Family-Agent-HUB` | `personal/YYC3-AI-Family-Agent-HUB` | 血统 PERS-AHEAD + 名称精确 | 高 | **set-url 替换 GitBucket**（原 `http://192.168.3.45:8080/git/root/YYC3-AI-Family-Agent-HUB.git`） | **待推**（本地领先 34） |
| `yyc3/YYC3-DeepStack-Matrix` | `personal/YYC3-DeepStack-Matrix` | 血统 GITEA-AHEAD（本地 tip 为 Gitea 祖先）+ 名称精确 | 高 | add 新增 | **待拉取**（Gitea 领先 24，勿直推） |
| `yyc3/YYC3-Make` | `personal/YYC3-Make` | 血统 SAME-TIP `2e31521a` + pkg `yyc3-make` | 高 | **set-url 替换 ssh NAS 裸仓**（原 `ssh://yyc3-45/Volume3/docker/yyc3-make-nas.git`，非 GitBucket，按批次指令统一） | **已同步** |
| `yyc3/YYC3-MusAI` | `personal/YYC3-MusAI` | 血统 SAME-TIP `72baef85` + pkg `yyc3-musai` | 高 | add 新增 | **已同步** |
| `yyc3/YYC3-MiniMax`（空仓） | `personal/YYC3-MiniMax` | 名称精确（origin=`YYC-Cube/YYC3-MiniMax.git`）；Gitea 侧空仓无法血统验证 | 中 | add 新增 | **待推**（Gitea 空仓全量待首推） |

验证：8 仓 `git ls-remote nas <默认分支>` 全部可达（MiniMax 空仓返回空 ref 集、exit 0，符合预期）。

## 2. 跳过仓（14 · 无 personal 真身，禁猜测）

| Gitea 仓 | 跳过原因（实测指纹） |
|---|---|
| `yyc3/API-0379-world` | GitBucket A1 镜像（2026-09-27 首次入库，pkg=`yyc3-aify-api`）；personal 113 仓全分支零血统 |
| `yyc3/YYC3-AI-Family-Agent-Standards` | 规范文档仓，无 package.json；personal 全分支零血统、无同名 origin |
| `yyc3/YYC3-APPS-HUB` | Gitea 空仓；personal 无候选（`YYC3-APP-HUB.html` 为散文件非仓） |
| `yyc3/YYC3-Baby-MoChen` | pkg=`yanyucloudcube-mochen` ≠ personal/YYC3-Baby-MoYu 的 `yyc3-xy-unified`，且零血统——**MoChen≠MoYu，禁止猜测映射** |
| `yyc3/YYC3-Leisuremanage` | Gitea 版为 NAS 全量快照（2026-11-29「含 My- 私人资料,仅 NAS」），与 personal/YYC3-LeisureManage（GitHub 血统）零交集 |
| `yyc3/YYC3-MiniMax-3` | pkg=`yyc3-minimax-3` ≠ personal/YYC3-MiniMax-H3 的 `yyc3-minimax-h3`，零血统——禁止猜测 |
| `yyc3/YYC3-MiniMax-H3-DiffSynth` | 独立 DiffSynth 变体仓（default=figma-make），personal 无对应 |
| `yyc3/YYC3-OpsPanel` | NAS/本机 launchd 运维仓（`com.yyc3.ops.panel` DDNS 源），真身不在 personal/ |
| `yyc3/YYC3-duoduan-database-docs` | NAS 数据库文档仓（MariaDB EOL 评估/备份链治理），真身不在 personal/ |
| `yyc3/leisure-probe` | Gitea 空仓，personal 无候选 |
| `yyc3/push-diag-tmp` | Gitea 空仓（push 诊断临时仓），无真身 |
| `yyc3/yyc3-family-ai-agents` | GitBucket A1 镜像（2026-09-27），与 personal/YYC3-Family-AI-Agents（GitHub 血统，HEAD 在 `skills-library-alignment-batch6`）零血统——目录名近似但禁猜 |
| `yyc3/yyc3-nas-ops` | NAS 运维仓（活动提交 2026-12-13），真身不在 personal/ |
| `yyc3/yyc3-pipeline-demo` | NAS pipeline 演示仓（活动提交 2026-12-13），真身不在 personal/ |

> 注：跳过 ≠ 废弃——NAS 侧仓（OpsPanel/nas-ops/duoduan/pipeline-demo/Baby-MoChen 等）真身在 NAS 或本机，后续批次应从其真身宿主切换。

## 3. GitBucket / 旧 remote 处置清单

| 仓 | 原 nas 指向 | 处置 |
|---|---|---|
| `personal/YYC3-AI-Family-Agent-HUB` | GitBucket `192.168.3.45:8080/git/root/YYC3-AI-Family-Agent-HUB.git` | ✅ set-url → Gitea |
| `personal/YYC3-Make` | ssh NAS 裸仓 `ssh://yyc3-45/Volume3/docker/yyc3-make-nas.git` | ✅ set-url → Gitea（原 URL 已留档） |
| 域仓 `YYC3-Package-Ops` nas-ts | 已是 Gitea URL | ✅ 无需处置（实证） |
| `personal/YYC3-MusAI` **origin** | GitBucket `192.168.3.45:8080/git/root/YYC3-MusAI.git` | ⚠️ **未动**（本批次范围=nas/nas-ts）——登记待办：origin 迁移需单独裁决 |
| personal 其余 110 仓 | 无 nas/nas-ts remote | — |

## 4. 同步状态分布（切后实测 `rev-list nas/main..main` / 反向）

- **已同步 3**：YYC3-Make、YYC3-MusAI、域仓 YYC3-Package-Ops
- **待推 4**：YYC3-0379-World（41）、YYC3-AI-API-Token-Console（58）、YYC3-AI-Family-Agent-HUB（34）、YYC3-MiniMax（空仓首推）
- **待拉取 1**：YYC3-DeepStack-Matrix（Gitea 领先 24——本地落后，**先 fetch merge 再推，勿 force**）
- 推送执行原则：逐仓 `git push nas main`，推前核对工作区干净；DeepStack-Matrix 先合并远端领先提交。

## 5. 遗留项与建议

1. **yyc3/YYC3-0379-World 的 default_branch 为 `diag-fresh-1792048306`**（诊断分支残留），建议 admin 置回 `main`（`PATCH /repos/yyc3/YYC3-0379-World` `default_branch=main`）。
2. personal/YYC3-MusAI 的 origin 仍指 GitBucket（见 §3）。
3. NAS 侧真身仓（OpsPanel/nas-ops/duoduan/yyc3-nas-ops/pipeline-demo/Baby-MoChen 等 14 仓）的 remote 切换需登录 NAS 或其真身宿主执行，本机 personal/ 域无法覆盖。
4. 空仓 4 个（APPS-HUB/MiniMax/leisure-probe/push-diag-tmp）：MiniMax 已映射待首推；其余 3 个按需创建或删除。
5. 诊断残渣：`yyc3/push-diag-tmp`、`YYC3-0379-World` 的 `diag-fresh-*`/`from-minimax-diag` 分支、`YYC3-MiniMax-3`（疑似 MiniMax-H3 迁移产物）建议 admin 巡检后清理。

## 六、执行统计

- 映射成立：**8 / 22**（含已切样本 Package-Ops）；remote 切换执行 **7**（新增 5 + 替换 2），全部 ls-remote 验证通过
- 跳过：**14**（无 personal 真身 10 / 空仓无候选 3 / 零血统禁猜 4，含交叉）
- 待推 4 · 待拉取 1 · 已同步 3

---

> ***YanYuCloudCube***
> *言启象限 | 语枢未来*
> *Words Initiate Quadrants, Language Serves as Core for Future*
> *万象归元于云枢 | 深栈智启新纪元*
