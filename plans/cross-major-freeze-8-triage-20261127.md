# 跨主版本冻结队列"原 8 条"复核 triage（2026-11-27）

> 归档自智能体只读复核。**总统计：解冻 5 条（≈0.7-0.8 人日）· 维持冻结 1 条 · 放弃跟进 2 条**。解冻执行已派发（P1 AI-Call + P2 三仓批量 bump）。

## 清单溯源（补 11-26 报告缺的明细）

原 8 条 = wave-1（2026-11-21）被"防跨主版本"拦截的 spec 对齐动作（13 行 CSV `ledger/yyc3-deps-check-20261123.csv` 剔除 5 行 wave-2 扩充后的 8 行核心项）。

## 两个上游实证（新证据）

1. **i18n-core 2.x→3.x 根本不是 API 破坏**：`git diff v2.4.4..v3.0.2`（真值源仓）= **零 src/ 变更**（仅版本号 + exports 条目）；主入口 `I18nEngine/i18n/t` 签名一致；3.0.0 系"误发后重发正源"。**唯一真实行为变化 = 3.1.0 C7**（TOCTOU，Admin 归因已定案），解冻闸门 = 上游 3.6.1。
2. **npm 无中间友好版**：i18n-core latest 仍 3.6.0、mcp-servers 仍 3.0.0、i18n-react 仍 0.2.0——等待闸门的继续等，其余无上游 excuse。

## 逐条 triage

| # | 条目 | 现时点核实 | 建议 | 工作量 |
|---|---|---|---|---|
| 1 | AI-Call · i18n-core 2.4.0→3.6.0 | 唯一消费点只用 setLocale+t，**零 registerTranslation** → C7 豁免 | **解冻**（保持精确钉） | 0.25 人日 |
| 2 | AI-Call · mcp-servers 1.0.0→3.0.0 | 动态 import 零 API 调用，破坏点未命中 | **解冻**（与 #1 同 PR） | 合并计 |
| 3 | Agent-Builder · i18n-core ^2.4.0→3.x | **全仓零 import**（声明未用） | **解冻**（bump 或删依赖——删更优属独立裁决） | 0.1 人日 |
| 4 | AI-Aisistant · 同上 | **零 import**；仓静默 | **解冻** | 0.1 人日 |
| 5 | Brain-Compute-System · 同上 | **零 import**；仓静默 | **解冻** | 0.1 人日 |
| 6 | Auraflow · i18n-core ^2.4.0→3.x | **命中 TOCTOU 同款潜伏模式**：模块初始化即 registerTranslation ×9 locale + 单例——真实 zh 浏览器词条会被上游内置包覆盖（Admin 归因 §3.5 同款） | **维持冻结**——与 Admin 同闸门（上游 3.6.1） | 3.6.1 后 0.25-0.5 人日 |
| 7 | AI-Agent-Archive · i18n-react peer ≥2.4.0→^3.5.0 | **动作已失效**：peer 宽范围本就容纳 3.6.0；本地 0.1.0 已被 npm 0.2.0（peer ≥3.1.0）取代 | **放弃跟进**（副本退役归重复包收敛线） | 0 |
| 8 | Family-PAI-Cube · 同上 | 同 #7 | **放弃跟进** | 0 |

## 优先级

1. **P1**：AI-Call 合并 PR（#1+#2，唯一真实运行时消费）
2. **P2**：零 import 三仓批量 bump（Agent-Builder / AI-Aisistant / Brain-Compute-System）
3. **P3（闸门挂钩）**：Auraflow——挂"上游 i18n-core 3.6.1"事件，与 Admin 升级同窗
4. **关闭登记**：#7/#8 划掉；两处本地 i18n-react 0.1.0 副本移交重复包收敛线

## 边界说明

- wave-2 扩充 5 行不在本次范围：3 行 gitignored/org-only 建议标"不适用"；**CloudPivot-Dev docs/packages/ai-assistant peer 行与 Template-Electron theme ^1.0.0→2.2.0 行是真实版本化文件**——列入下一批 triage（theme 锚定已回官方正式版，后者大概率可轻解冻）
- Admin pin 3.0.2 结论不变（闸门同为上游 3.6.1）
- 8 条中 6 条 i18n-core 升级后遵守对齐 npm 实测 latest 教训（当前锚定 3.6.0 = npm latest，无漂移）
