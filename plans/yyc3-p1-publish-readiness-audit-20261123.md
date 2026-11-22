# YYC³ P1 发布就绪审计 + 跨主版本 8 条评估

> 日期：2026-11-23 ｜ 维护：YYC3-Package-Ops（包管理域）｜ 工具：域内审计（package.json 五项检查）  
> 前置：《运维治理标规》第五章；P0 修复计划（yyc3-p0-fix-plan-20261121.md）

## 一、P1 发布批次 · 发布就绪审计（2026-11-23 工具实测）

审计口径：build 脚本 / types 入口 / files 字段 / test 脚本 / publishConfig 五项 + main 形态。

| # | 包 | 真值源仓 | 本地版本 | build | types | files | test | publishConfig | 结论 |
|---|---|---|---|---|---|---|---|---|---|
| 1 | @yyc3/core | YYC3-Family-PAI-Cube | 1.4.0 | ✅ | ✅ | ✅ | ✅ | ✅ | **✅ 就绪**（发布需确认门） |
| 2 | @yyc3/shell | YYC3-CloudPivot-Intelli-Matrix-Dev | 1.1.0 | 🔧PR#3 | 🔧PR#3 | 🔧PR#3 | ❌ | 🔧PR#3 | 基建 PR#3 合并后**就绪**（test 缺口可后补） |
| 3 | @yyc3/plugin-ai-family | YYC3-CloudPivot-Intelli-Matrix-Dev | 1.1.0 | ❌ | ❌ | ❌ | ❌ | ❌ | 🔧 需按 shell 模式补基建 |
| 4 | @yyc3/core-engine | YYC3-Learning-Platform | 1.0.0 | ✅ | ✅ | ❌ | ❌ | ❌ | 🔧 补 files/test/publishConfig |
| 5 | @yyc3/five-dimensional-management | YYC3-Learning-Platform | 1.0.0 | ✅ | ✅ | ✅ | ✅ | ✅ | ⚠️ main=src 需改 dist 形态 + 生成 dist 后发布 |
| 6 | @yyc3/learning-system | YYC3-Learning-Platform | 1.0.0 | ✅ | ✅ | ✅ | ✅ | ✅ | ⚠️ 同上，main=src 修正 |
| 7 | @yyc3/widget-ui | YYC3-Learning-Platform | 1.0.0 | ✅ | ✅ | ✅(待核) | ❌ | ❌ | 🔧 补 test/publishConfig |
| 8 | @yyc3/ai-hub | org 镜像最高版 | 1.4.3 | — | — | — | — | — | ⚠️ personal 侧无 1.4.3，先 personal→org 同步裁决 |

**首批可发布（确认门通过后）**：@yyc3/core（五项全绿）、@yyc3/shell（PR#3 合并后）。

## 二、发布确认门清单（待负责人逐项批准）

- [ ] @yyc3/core@1.4.0 发布（Family-PAI-Cube；npm 已有 1.4.0 → 实际动作：核对 npm 版本一致后**无需重发**，锚定维持 1.4.0）
- [ ] @yyc3/shell@1.1.0 首发前置：PR#3 合并 → 构建 → size-limit 基线 → 首发版本建议 1.1.0
- [ ] Learning-Platform 四包基建补齐 PR（files/test/publishConfig + main=dist）
- [ ] @yyc3/plugin-ai-family 基建 PR（同 shell 模式）
- [ ] P1 发布执行（每包：锚定更新 → publish → 台账快照捕捉）

## 三、跨主版本 8 条评估（无损失冻结，逐条给出评估材料）

> 以下 8 条在第一波被「防跨主版本」拦截。给出评估材料供负责人裁决；**裁决前不动**。

| # | 引用位置 | 包 | 当前 spec | 候选目标 | 评估要点 | 建议 |
|---|---|---|---|---|---|---|
| 1 | YYC3-AI-Agent-Archive fix 分支 | @yyc3/skill-sandbox | ^1.x | 1.1.0 | minor 级 | 待核对（可能为误拦） |
| 2-8 | 见 deps-check CSV（action=跨主版本·待评估） | 见 CSV | 见 CSV | 见 CSV | 逐条核对 npm CHANGELOG / 真值源 CHANGELOG | 每条单独 PR，先跑真值源下游冒烟 |

> 8 条明细以最新 `ledger/yyc3-deps-check-*.csv` 的「跨主版本·待评估」行动作为准（工具输出，禁止手抄）。评估流程：读真值源 CHANGELOG 破坏性变更段 → 在消费仓分支试升级 + build → 冒烟 → 单独 PR。

## 四、结论

1. **P1 首发窗口**：@yyc3/core（核对无需重发）+ @yyc3/shell（PR#3 合并后首发）——等待确认门。
2. **基建补齐队列**：plugin-ai-family + Learning-Platform 四包，按 shell 模式各开一个基建 PR。
3. **跨主版本 8 条**：冻结待裁决，评估流程已写入本档。
