# 9 个未发布包发布流水线盘点报告（只读扫描 · 2026-11-27）

> 归档自智能体盘点（全只读，npm 复核 9 包全部 E404 未发布实锤）。锚定校准随本档同批落仓。

## 逐包盘点表

| 包 | 真值源（唯一/竞位） | 本地版本 | 测试现状 | 构建基建 | 协议风险 | 规模 | 一行结论 |
|---|---|---|---|---|---|---|---|
| **@yyc3/ide** | `personal/YYC3-Family-PAI-Cube/packages/ide`（private:true）；竞位 `personal/YYC3-Family-IDE-Matrix/ide`（private:true，electron 应用）；org/YYC3-FAmily-Pai 为镜像 | 两处均 1.0.0 | PAI-Cube 39 个测试文件（vitest，v8 口径非 istanbul）；IDE-Matrix 57 个 | **双真值源均无库形态**：PAI-Cube 无 build/main/exports；IDE-Matrix 的 build 是应用构建，main 指 electron/main.js | 无泄漏 | 154 src（PAI-Cube）/ 167（IDE-Matrix） | **需补基建**：先裁决双真值源，再去 private + 建库构建 + istanbul 85%——大工程 |
| **@yyc3/qats** | `personal/YYC3-Financial-Quantitative-Trading-System`（仓库名=量化交易系统，包名=qats，**名实错位**）；org/YYC3-QATS 为 0.1.0 旧镜像 | 2.3.1 | 47 个测试文件，v8 coverage、无阈值 | vite build（应用构建），无 main/exports/files，private:true | 无泄漏 | 231 src | **建议降级/改名**：应用冒充库 + 真值源仓库名与包名完全错位，按现状不发布 |
| **@yyc3/my-mgmt** | `personal/YYC3-Administration`（private:true） | **本地 1.0.7 > 旧锚 1.0.6（版本漂移，已校准）** | 全家族最厚：79 内联 + 82 tests/，istanbul provider + 阈值 70/66/72/72（未达 85），COV_ALL 全口径不设阈值不进 CI | tsc -b && vite build（应用构建），无库出口字段 | 无泄漏 | 165 src | **需大工程**：测试基建最好，但 app→库改造 + 全口径 85% 是硬门槛 |
| **@yyc3/admin** | `personal/YYC3-Component-Library/packages/admin` | 1.0.1 | 151 src 对 1 个真测试；包级无 test script——零测试实锤 | tsup 就绪 | **泄漏**：@yyc3/lib / theme / ui 均 workspace:*，**@yyc3/lib npm 404 硬阻塞** | 151 src | **需补测试 + 协议需修** |
| **@yyc3/business** | `personal/YYC3-Component-Library/packages/business` | 1.0.1 | 5 src 对 1 个冒烟占位测试，注释自认"空壳包占位（Phase 7 裁决去留）" | tsup 就绪 | 泄漏 @yyc3/lib@workspace:*（硬阻塞） | 5 src | **永不发布（建议放弃）**：空壳包 |
| **@yyc3/education** | `personal/YYC3-Component-Library/packages/education`（全盘唯一真值） | **本地 1.0.1；旧锚"1.1.0"不存在（疑为 web-ui 版本串写，已校准）** | 86 src 对 4 个真测试（intelligent-ai-widget 系列，质量好）；包级无 test script | tsup 就绪 | 泄漏 @yyc3/lib（硬阻塞）+ theme/ui 可解析 | 86 src | **需补测试 + 协议需修** |
| **@yyc3/medical** | `personal/YYC3-Component-Library/packages/medical` | 1.0.1 | 171 src 对 1 个冒烟测试——零测试实锤 | tsup 就绪 | 泄漏 @yyc3/lib（硬阻塞） | 171 src | **需补测试 + 协议需修**：171 组件补到 85% = 9 包中最大测试工程 |
| **@yyc3/ai-assistant** | `personal/YYC3-Data-Dashboard-Design/src/app/components/ai-assistant/`（嵌在 app src 树内，连 private 都未标）；CloudPivot-Dev/docs/packages/ 另有 0.1.0 文档快照非真值 | 2.0.0 | **0 测试** | 无 scripts 无 build 无 tsconfig | 无 deps | 33 文件 | **降级为项目内模块**：当前形态永不发布 |
| **@yyc3/web-ui** | `personal/YYC3-Component-Library/packages/web-ui`；Knowledge-Base 下另有 1.0.0 副本 | 1.1.0 | 13 src 对 1 个 Phase 5a 验收测试（有雏形） | tsup 就绪 | 泄漏 @yyc3/lib（硬阻塞） | 13 src | **需补测试 + 协议需修**：CL 5 包中体量最小、最接近可发 |

## 批次建议

- **批次 0（公共前置，一次解 5 包）**：`@yyc3/lib` 未发布且 npm 404 = CL 5 包共同硬阻塞。二选一：(a) lib 自身过四关先发布；(b) 5 包对 lib 改 peerDependencies + tsup external。5 包包级 test script 均需补齐（根仓 vitest ^5.1.0 可复用）。
- **批次 1（速赢）**：web-ui（13 src 有测试雏形）→ education（86 src 4 个高质量测试在手）。
- **批次 2（中型）**：admin（151 src 补测）、medical（171 src 拆子批次）、my-mgmt（app→库改造 + 版本校准已随锚定落仓）。
- **批次 3（先裁决）**：ide（PAI-Cube vs IDE-Matrix 双真值源二合一裁决）。
- **放弃/降级**：business（空壳，Phase 7 裁决）、ai-assistant（降级 Data-Dashboard 项目内模块）、qats（应用不库化，保持私有或改名再议）。

## 总体结论

- 可入发布流水线：**2/9**（web-ui、education，均卡批次 0 的 @yyc3/lib 阻塞后）
- 需中大型工程：**4/9**（admin、medical、my-mgmt、ide）
- 应放弃/降级/改名：**3/9**（business、ai-assistant、qats）
- 五个跨包关键发现：①9 包中 5 个真值源 private 或无库形态——"发布"首先是**形态改造**而非补测试；②@yyc3/lib npm 404 是比 workspace:* 泄漏更底层的硬阻塞；③my-mgmt 本地 1.0.7 超前旧锚（已校准）；④education 1.1.0 全盘不存在（旧锚串写，已校准）；⑤零测试实锤：business / ai-assistant / medical / admin / web-ui——与"零测试包不可发布"铁律一致。
