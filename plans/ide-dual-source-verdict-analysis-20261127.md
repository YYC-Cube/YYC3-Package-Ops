# @yyc3/ide 双真值源裁决分析（只读 · 2026-11-27）

> 归档自智能体五维对比分析。**裁决待用户拍板**——本档先落数据与建议，物理动作（归档 A/拆包）未执行。

## 颠覆性前提发现

1. **B（IDE-Matrix）是 A（PAI-Cube）系血统的后继，不是平行竞品**——B 起仓提交 `ec0903c`（2026-08-20）自证"保底提交 docs/ide 单体快照基线（2026-03 版）+ 回迁系列"：原始 ide 单体（2026-03）→ 2026-05 拆入 A → 2026-08 B 起仓重组回迁 → 2026-09 B 完成舰队/AI 全链路/CI/部署闭环（**ide.yyc3.top 已部署上线**）。
2. **`@yyc3/ide` 全盘 6 处同名**（台账 snapshot-20261123.json）：A、B、DeepStack-Matrix（0.1.0）、AI-Dev（0.1.0）、AI-Intelligent-Calling/docs（文档快照）、org 镜像。**唯一被真实消费的是 DeepStack 那份**（30 子路径 exports 被 shell/ops/app-desktop `workspace:*` 导入 20+ 处）——独立血统，与 A/B 均不同源。
3. 家族分化真实先例 = `i18n-core/i18n-react` + `ui/web-ui`（"ui-family" 在台账不存在）。

## 对比硬指标

| 维度 | A（PAI-Cube） | B（IDE-Matrix） |
|---|---|---|
| 源文件 | 155（平铺） | 168（services/{mcp,llm,pipeline,security,storage,collab,terminal,agent,plugins} 域化分层） |
| 测试 | 535 passed；coverage include 虚设（exclude 排除绝大多数） | **1148 passed 0 失败**；per-file 阈值（AgentSkills 90/95/85/90）+ 五口径报告 |
| tsc | 3 个真实类型错误；typecheck script = `echo 'skipped (private)'` 自我豁免 | **0 错误**；类型门禁在 build 链内 |
| CI | 包级无 | ide-test-coverage.yml + CodeQL |
| 形态 | 无 main/exports/bin/files——"无形态库坯子" | electron 应用（已部署）；services/lib/stores 层天然可剥离库坯 |
| 活跃度 | 实质开发止于 2026-06-14（停摆 5 个月） | 2026-09-28 收尾部署（停摆 2 个月，"移植+收尾"非弃坑） |
| 同名文件 | 仅 18 个同路径且**内容全部不同**——两棵不同的树 | |
| 独有面 | ~137 文件（panels 全家/聊天套件/代码智能/PreviewEngine） | ~149 文件（security 四件套/storage 深水区/llm 深水区/terminal 沙箱/snapshot 引擎/agent 舰队） |

## 裁决建议（智能体推荐：选项三两步走）

- **选项一（A 为真值源）不推荐**：质量全面劣后 + 丢弃已上线产品，零收益。
- **选项二（B 为真值源，A 归档）可行**：A 归档影响面极小（仅 docs-site 两个导航链接 + org 镜像注记）；代价=A 独有 ~137 文件需回迁清单或有意放弃 + 四份文档迁 B + 应用库同床病灶未除。
- **选项三（推荐）：分化命名**——内容真值源归 B，B 仓拆 `@yyc3/ide-app`（应用壳）+ `@yyc3/ide-core`（services/lib/stores/hooks/types 剥出，57 测试随行，85% 按模块分批）；腾出的 `@yyc3/ide` 名字留给 DeepStack 实际消费血统。**两步走**：先按选项二宣布 B 唯一真值源归档 A（一次裁决止血），分化拆包作为发布前第二阶段。

## 待用户拍板

1. 命名：维持 `@yyc3/ide`（选项二）vs 分化 `ide-app`/`ide-core`（选项三推荐）
2. A 独有 ~137 文件：回迁清单 vs 有意放弃
3. DeepStack 独立血统是否正式接管 `@yyc3/ide` 名字

## 关键路径

- 台账 6 处同名：`YYC3-Package-Ops/ledger/data/snapshot-20261123.json`
- B 血统证据：`git -C personal/YYC3-Family-IDE-Matrix log --reverse`（`ec0903c` 基线 + `65e41db` 回迁系列）
- A 待迁文档：`personal/YYC3-Family-PAI-Cube/packages/ide/{README,MAINTENANCE,CHANGELOG,COMPLIANCE}.md`
- A 唯一影响点：`personal/YYC3-Family-PAI-Cube/docs-site/.vitepress/config.ts`（2 导航链接）
- 第三仓撞名：`personal/YYC3-DeepStack-Matrix/packages/ide/package.json`（exports 表）
