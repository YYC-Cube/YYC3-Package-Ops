# CL#49 更名 PR 裁决评审报告（2026-11-28）

> PR：YYC3-Component-Library#49 `refactor(a2)!: @yyc3/ui 更名 @yyc3/ui-enterprise — 双线分工终裁落地`（100 文件，长期 OPEN）
> PR 主张：A2 终裁「双线分工」——CL radix 线更名 **@yyc3/ui-enterprise**（本 PR），FP base-ui 线保留 **@yyc3/ui**（3.0.0-alpha beta tag）；包目录 packages/ui → packages/ui-enterprise；701 文件/3,494 处机械替换。

## 治理域现状（PR 主张与现实的冲突点）

1. **@yyc3/ui 名字已被 CL shadcn 线正式占用**：2.1.0→2.1.1→2.1.2→2.1.3 已发布（2026-11-26～28），锚定 L1 核心包，istanbul 97.47S/94.30B/97.12F/98.07L 四项过门，全家族消费（DataNexus/apps/Hub/Mobile 等锚定引用）。
2. **PR#49 基于过时前提**：其"A2 终裁"时 @yyc3/ui 尚未正式发版定名；此后治理战役已将 2.1.x 系发布落地并锚定——**名字归属已成既成事实**。
3. **PR#49 若合并的破坏面**：3494 处替换 + 目录更名 → 锚定 L1 重写 → 全家族消费方（DataNexus/apps/Hub…）import 全断 → 2.1.3 成孤儿版本 → npm latest 混乱。

## 裁决建议（三选一，域内推荐 a）

| 选项 | 内容 | 代价/收益 |
|---|---|---|
| **a. 关闭 PR#49，维持现状（推荐）** | @yyc3/ui = CL shadcn 线（2.1.x 已发布+锚定）；FP 3.0.0-alpha 线如需正式发布，用 **@yyc3/ui-family** 分化名（家族先例：ui/web-ui、i18n-core/i18n-react、@yyc3/* vs @yyc3-deepstack/*） | 零破坏；与 ide/DeepStack 拍板逻辑一致（**名字归真实消费方与已发布血统**） |
| b. 接受 PR#49 | CL 线改 ui-enterprise，@yyc3/ui 让给 FP alpha | 全家族消费方破坏性升级+锚定重写+2.1.3 孤儿——代价不成比例 |
| c. 折中 | FP alpha 用 @yyc3/ui-family beta tag，CL 不动 | 同 a 但显式给 FP 线命名预留 |

## 建议

**关闭 PR#49**（注明裁决依据本报告），FP 3.0.0-alpha 线如推进正式发布时以 **@yyc3/ui-family** 命名（分化先例三组背书）。A2 终裁的"双线分工"精神保留——只是命名方向随既成事实反转（enterprise 线继续用 @yyc3/ui，family 线用 family 后缀）。

**待用户拍板**（命名类决策发布后不可改——同 ide/DeepStack 先例）。
