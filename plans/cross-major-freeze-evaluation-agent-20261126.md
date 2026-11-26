所有数据已采集完毕。以下为评估报告（纯文本输出，未写入任何文件，未执行 git/publish/修复操作）。

---

# YYC³ 包管理域 · 跨主版本冻结队列评估报告

- 日期：2026-11-26
- 性质：只读分析（npm view 查询 + 仓内 grep + 上游 CHANGELOG/MIGRATION_GUIDE 阅读；零写入、零 git 操作、零 publish）
- 数据源：npm registry（dist-tags / versions / peerDependencies / exports）、`/Users/yanyu/YYC-Cube/personal/YYC3-Intelligent-Hub-System`、`/Users/yanyu/YYC-Cube/personal/YYC3-Administration`、`/Users/yanyu/YYC-Cube/personal/YYC3-i18n-Core`（上游仓）

---

## 1. npm 现状核查

### zod
| 项 | 实测值 |
|---|---|
| `latest` | **4.6.7** |
| 3.x 线末版 | **3.25.76**（确认：`>=3.25.0 <4` 序列终版即 3.25.76，dist-tags 无 v3 维护 tag → **3.x 线无后续修复版**，冻结不可能靠上游 3.x 补丁解除） |
| 4.x 现状 | 稳定线已推进到 4.5.x→4.6.7；另有 beta 4.1.13-beta.0 / canary 4.5.0-canary.* |
| 依赖 | 4.6.7 零 dependencies、零 peerDependencies |
| 增量迁移桥 | exports 含 **`./v3`、`./v4` 子路径**（`import { z } from 'zod/v3'` 可在 4.x 包内继续用 v3 运行时——官方提供的渐进迁移通道） |

Hub 相关生态位（决定升级摩擦）：
| 包 | 版本/peer | 兼容性 |
|---|---|---|
| `zod-validation-error`（Hub 锁 4.0.2） | 4.0.2 peer `^3.25.0 \|\| ^4.0.0`；latest 已是 5.0.0 | **升 zod@4 无需动它** |
| `eslint-plugin-react-hooks@7.1.1`（devDep 传递源） | 直接依赖 `zod ^3.25.0 \|\| ^4.0.0` | 升 zod@4 后 pnpm 可单实例解析，无双版本冲突 |

### @yyc3/i18n-core
| 项 | 实测值 |
|---|---|
| `latest` | **3.6.0**（唯一 dist-tag） |
| 版本线 | 2.1.0 → 3.0.1 → 3.0.2 → 3.1.0 … 3.6.0 |
| 3.6.0 engines | `node >= 20.19.0`（Admin package.json 无 engines 字段，需对齐 CI/容器基线） |
| Admin 安装态 | node_modules 内实际安装 **3.0.2**；package.json 第 46 行 dependencies 精确钉版 `"@yyc3/i18n-core": "3.0.2"` |

---

## 2. zod v3 → v4 官方破坏点 × Hub 命中矩阵

| # | 破坏点（官方迁移要点） | v4 替代 | Hub 是否命中 |
|---|---|---|---|
| 1 | `.catch()` / `.default()` **短路语义变化**：fallback 值不再流经内部 transform/refine 管线 | 无（行为变更，需回归验证） | **命中（唯一实质命中点）**——`numericParamSchema` 链尾正是 `.catch(fallback)` |
| 2 | `ZodError` 不再继承 `Error`；`.flatten()/.format()/.toString()/.addIssue()` 移除 | `z.flattenError()` / `z.treeifyError()` / `z.prettifyError()`；推荐遍历 `.issues` | 未命中（parse 结果直接消费成功值，错误面由 `.catch` 兜底，无 error 对象消费） |
| 3 | issue 文案与字段值格式变化（expected/received 引号风格、message 措辞） | — | 未命中（无文案断言暴露面） |
| 4 | 错误参数改名：`message` → `error`；`invalid_type_error`/`required_error` 移除 | `error` 参数 | 未命中（0 处使用） |
| 5 | `z.record()` 硬移除单参形式 | `z.record(keyType, valueType)` | 未命中（0 处） |
| 6 | `z.discriminatedUnion()` 硬移除展开参数形式 | 必须传数组 | 未命中（0 处） |
| 7 | `z.function()` 移除 | `z.custom<Function>()` / 函数块 API | 未命中（0 处） |
| 8 | 字符串格式校验顶层化：`z.email()`、`z.uuid()`、`z.iso.datetime()` 等 | 旧链式形式废弃但 v4 内暂可用 | 未命中（0 处） |
| 9 | `.strict()/.strip()/.passthrough()` 废弃 | `z.strictObject()` / `z.looseObject()` / `.loose()` | 未命中（0 处） |
| 10 | `z.nativeEnum()` 废弃 | `z.enum()` 原生支持 enum | 未命中（0 处） |
| 11 | `ZodType` 泛型签名变化（第三参由 Def 改为 Input） | 自定义子类需改写 | 未命中（无子类化） |

结论：Hub 命中面收敛为**一个 schema 工厂 + 三处 parse 调用**，全部使用 v4 完整保留的 API（`z.string/transform/refine/catch/parse`）；仅 #1 短路语义需行为回归验证，且语义上 fallback 本就是最终值（number），短路反而更符合直觉。

---

## 3. 两仓使用面实测

### 3.1 YYC3-Intelligent-Hub-System（zod）

| 指标 | 值 |
|---|---|
| 直接 `import { z } from 'zod'` 文件数 | **1**（`app/marketplace/search/page.tsx`） |
| `z.object / z.enum / z.record / discriminatedUnion / nativeEnum` | 全部 **0** |
| schema 工厂构成 | `z.string().transform().refine().transform().catch(fallback)` ×1（`numericParamSchema`） |
| `.parse()` 调用 | **3** 处（minRating/minPrice/maxPrice URL 参数校验，同文件） |
| `.safeParse()` | 0 |
| 测试防线 | `tests/business/marketplace-search.test.tsx` 存在（覆盖该页面） |
| lockfile 共享 | `zod@3.25.76` 同时服务 runtime（本文件）与 `eslint-plugin-react-hooks@7.1.1`（dev 链） |

### 3.2 YYC3-Administration（i18n-core）

| 指标 | 值 |
|---|---|
| 直接 import `@yyc3/i18n-core/browser` | **2** 个文件：`src/app/components/i18n-context.tsx`（`I18nEngine`、`MissingKeyReporter`、类型 `Locale`/`TranslationMap`）、`src/app/components/error-boundary.tsx`（顶层 `t()`） |
| 间接消费面 | **95** 个源文件经 `'@/app/components/i18n-context'` 使用 `useI18n`/`I18nProvider`/`Locale` |
| 测试直接相关 | **14** 个测试文件 import i18n-context + `tests/components/error-boundary.test.tsx`（1 个） |
| 使用的上游 API | `new I18nEngine({ locale, cache: {enabled,maxSize,ttl}, debug })`、`engine.plugins.register(...)`、`engine.registerTranslation(locale, map)`、`t(key, params)` |
| 附带发现 | Admin 的 zod 已是 **`^4.6.7`**——zod v4 迁移在 Admin 侧已完成，可作 Hub 的内部参照 |

### 3.3 上游 3.1.0 → 3.6.0 各 minor 要点（YYC3-i18n-Core/CHANGELOG.md）

| 版本 | 性质 | 要点 | 对 Admin 消费面的影响 |
|---|---|---|---|
| 3.1.0 | additive+收窄 | `./node` 子路径（StdioTransport、JSON 文件工具**迁出主入口**）；主入口透出 `SUPPORTED_LOCALES`/`isSupportedLocale`；`LRUCache<T = unknown>` 默认泛型 | 主入口收窄若被测试 import 命中则破坏；默认泛型属类型级变更 |
| 3.2.0 | additive | 插件合同 v2（v1 零改动兼容）、Glossary、MCP 工具 7→13、exports 契约门禁 | 无影响（Admin 不用 MCP/插件扩展面） |
| 3.3.0 | additive | 技能矩阵、`createI18nToolkit`、`CAPABILITY_VOCABULARY` | 无影响 |
| 3.4.0 | additive | OTA、AuditLogger、`ota://status` | 无影响 |
| 3.4.1 | additive | 4 个类型导出补齐（纯 additive） | 无影响（反而有利） |
| 3.5.0 | additive | TranslationWorkflow、OIDC、MCP 5 工具（缺省 13 工具面零变化） | 无影响 |
| 3.6.0 | additive + **打包契约变更** | WorkflowStore 持久化；**全子路径补 `require` 条件（require(esm)）+ `types` 条件前置** | **最可疑的失败向量**——导出条件重排影响 Vitest/Vite 解析与 TS 解析顺序 |

关键判断：Admin 实际消费的 API（引擎构造/插件注册/注册译文/t()）在 3.1–3.6 的 CHANGELOG 中**全部为 additive，零 breaking 记录**。所谓「37 测试失败」在两仓 docs 内均无根因记录（检索到的「37」均为「37 个页面」语义，另有 954 用例全绿基线记录于 2026-08-19 审核报告）。失败大概率属于**解析面/类型面/测试环境级**而非行为级——但这只是推断，解冻前必须先复现归因。

---

## 4. 逐项冻结评估对比表

| # | 冻结项 | 仓 / 阻塞点 | spec 现状 → 目标 | 硬移除 API 命中 | 迁移工作量 | 破坏性风险 | 建议执行窗口 |
|---|---|---|---|---|---|---|---|
| 1 | zod 3.25.76 → 4.x | YYC3-Intelligent-Hub-System（唯一 runtime 消费文件 1 个） | `^3.25.76` → `^4.6.7` | **0 命中**（仅 .catch 短路语义需验证） | **0.5–1 人日**（bump + typecheck + 全量测试 + 页面行为核对） | **低**（生态位 peer 全兼容；有 `zod/v3` 桥兜底；有 marketplace-search 测试防线） | **近期即可**：随任意常规 feature 分支，无发布耦合 |
| 2 | @yyc3/i18n-core 3.0.2 → 3.6.0 | YYC3-Administration（95 源文件间接消费 / 37 页 × 2 语言 E2E 门禁） | `3.0.2`（精确钉）→ `3.6.0`（建议维持精确钉风格） | 上游 3.1–3.6 零 breaking 记录，但**失败根因未文档化** | **1–2 人日**（复现归因 0.5 + 修复 0.5–1 + 双套件回归 0.5）；若归因为行为级则升至 **3–5 人日** | **中**（37 失败未解释前不得解冻；扩散面大） | **独立分支**：先做 0.5 人日失败复现归因专项；vitest 全量（954 用例基线）+ playwright i18n 审计（37 页 × zh/en，key 泄漏 0 基线）双绿后合入；避开发布冻结期 |
| 3 | 原 8 条待评估项 | 无明细，两仓 docs 未检索到冻结队列登记文件 | 未知 | 未知 | **批量分诊 0.5–1 人日**（一次 triage 会话产出全部明细） | 未定（默认维持冻结） | 建议尽快安排一次专项 triage，按本报告第 2/3 节模板逐项产出「人日+风险+窗口」一行结论 |

---

## 5. 迁移步骤草案

### A. zod 3 → 4（Hub，解冻候选 P1）
1. 建 feature 分支，`package.json` dependencies 区 `zod: ^3.25.76 → ^4.6.7`，`pnpm install`（预期 eslint-plugin-react-hooks 的 `^3.25||^4` range 与应用共享单实例 zod@4.6.7，无重复安装）。
2. `tsc` typecheck——重点 `app/marketplace/search/page.tsx`（本例无 `z.infer` 消费，预期零类型改动）。
3. 全量 vitest；重点核对 `tests/business/marketplace-search.test.tsx` 与 URL 参数行为：空参/非数值/NaN/越界输入下 minRating∈[0,5]、价格∈[0,120] 的回退与夹取语义不变（覆盖 v4 `.catch` 短路语义差异）。
4. 若行为回归失败：临时将 import 改为 `import { z } from 'zod/v3'`（4.x 包内自带桥，零额外依赖），行为立即回到 v3 语义，再排期正式迁移；若成功则直接删除该桥。
5. 在依赖台账登记解除冻结结论（版本、日期、回归证据）。

### B. @yyc3/i18n-core 3.0.2 → 3.6.0（Admin，P2，先归因后升级）
1. 独立分支，`3.0.2 → 3.6.0`（保持精确钉版风格），`pnpm install`；确认 CI/容器 node ≥ 20.19（上游 engines 基线）。
2. **第一步永远是复现 37 失败清单**，按「模块解析失败 / 类型编译失败 / 行为断言失败」三类归因（优先排查 3.6.0 的 exports `require(esm)` + `types` 前置对 Vitest/Vite 解析的影响）。
3. 预期修复面极小：`i18n-context.tsx` 所用 API 全部 additive 兼容，不动业务代码；若 3.1.0 主入口收窄命中测试 import，改从 `./node` 子路径导入即可。
4. 双套件回归：vitest 全量（对齐 954 用例基线）+ playwright i18n 审计（对齐「37 页 × zh/en、原始 key 泄漏 0」基线，见 `docs/YYC3-Administration-trae-20260926/06-i18n全量审计测试报告.md`）。
5. 构建产物验证：Vite build 成功 + 产物 bundle 冒烟（对齐基线 `index.*.js` 命名纪律）。
6. 引用上游证据链：YYC3-i18n-Core 3.6.0「843 测试全绿 / 覆盖率 96.75·90.31 / 契约门禁 0 违规」可直接作为上游健康度证据写入评估结论。

### C. 原 8 条待评估项（P3）
统一 triage SOP（每项约 15–30 分钟）：
1. `npm view <pkg> dist-tags/versions/peerDependencies` 确认目标版与 peer 兼容面；
2. 消费仓 grep 使用面（import 文件数 × API 清单）；
3. 对照目标主版本官方迁移指南，标注「硬移除 API 命中 / 仅废弃 API 命中 / 零命中」；
4. 产出项级一行结论（人日 + 风险 + 窗口）→ 解冻或维持冻结，登记入包管理域台账。
注：本次在三仓 docs 中均未找到这 8 条的原始登记文件，队列明细应存在于包管理域自有 tracker——triage 前需先拿到该清单。

---

## 6. 推荐结论

1. **zod（Hub）：建议近期解冻执行（P1，0.5–1 人日，风险低）。**
   依据：使用面极小（1 文件 / 1 schema 工厂 / 3 parse 调用）、硬移除 API 零命中、`zod-validation-error@4.0.2` 与 `eslint-plugin-react-hooks@7.1.1` 的 peer/依赖 range 均已兼容 `^4`、4.x 包内自带 `zod/v3` 回退桥、存在现成测试防线、且 Admin 仓已在 `^4.6.7`（内部有先例可参照）。3.x 线终版 3.25.76 无后续修复版，冻结不产生任何上游安全价值，反而持续累积跨版本债务。
2. **i18n-core（Admin）：维持冻结，先归因后升级（P2）。**
   依据：直接消费 API 在上游 3.1–3.6 全为 additive、行为级兼容概率高，但「37 测试失败」根因在两仓文档中均无记录，且消费扩散面大（95 源文件、37 页双语 E2E 门禁）。盲升不可取；建议 0.5 人日复现归因专项作为解冻前置条件。归因后大概率是低成本低风险修复（导出解析/类型面）。
3. **8 条待评估项（P3）：无法在无明细状态下评估**，建议一次批量 triage 会话按本报告模板补齐明细；同时建议将冻结队列登记表落到包管理域可检索的文档位置（本次跨仓检索未能命中其登记文件）。

关键文件路径：
- `/Users/yanyu/YYC-Cube/personal/YYC3-Intelligent-Hub-System/app/marketplace/search/page.tsx`（zod 唯一消费文件，25/62/64/67 行）
- `/Users/yanyu/YYC-Cube/personal/YYC3-Intelligent-Hub-System/package.json`（第 114 行 `zod: ^3.25.76`）
- `/Users/yanyu/YYC-Cube/personal/YYC3-Intelligent-Hub-System/tests/business/marketplace-search.test.tsx`（回归防线）
- `/Users/yanyu/YYC-Cube/personal/YYC3-Administration/src/app/components/i18n-context.tsx`（i18n-core 唯一引擎接线点）
- `/Users/yanyu/YYC-Cube/personal/YYC3-Administration/src/app/components/error-boundary.tsx`（`t()` 直接消费）
- `/Users/yanyu/YYC-Cube/personal/YYC3-Administration/package.json`（第 46 行 `@yyc3/i18n-core: 3.0.2`；第 70 行 `zod: ^4.6.7`）
- `/Users/yanyu/YYC-Cube/personal/YYC3-i18n-Core/CHANGELOG.md`（3.1.0–3.6.0 上游变更权威记录）
- `/Users/yanyu/YYC-Cube/personal/YYC3-i18n-Core/MIGRATION_GUIDE.md`（上游迁移指南）