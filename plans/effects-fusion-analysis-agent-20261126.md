分析完成，证据链闭合。以下为完整对比分析报告。

---

# @yyc3/effects 双线融合对比分析报告

**分析员**：YYC³ 包管理域只读分析 · **日期**：2026-11-26 · **模式**：只读（零写入/零 git 操作）
**样本**：A 线 = npm `@yyc3/effects@1.1.0` 解包（`/tmp/effects-eval/package/`，org/YYC3-FAmily-Pai）；B 线 = CL 本地 `packages/effects`（`/Users/yanyu/YYC-Cube/personal/YYC3-Component-Library/packages/effects/`，v1.0.1）

---

## 1. 结论先行

**两线不是同一功能的两个实现，而是"真实现 vs 空壳占位"的关系。** npm 1.1.0 是含 33 个组件导出 + 1 个 webgl 子路径的成品特效库；CL 本地 1.0.1 仅导出一个布尔常量 `EFFECTS_PLACEHOLDER = true`。功能层面 org 线是 CL 线的严格超集（CL 功能集 = ∅）。hash 0 重合的原因即在于此——两者产物完全无共同内容。

---

## 2. 逐维对比表

| 维度 | A 线：npm 1.1.0（org） | B 线：CL 本地 1.0.1 |
|---|---|---|
| **版本** | 1.1.0（npm 已发布） | 1.0.1（仅本地 workspace） |
| **定位** | UI 特效组件库（成品） | 空壳占位（Phase 1 可构建占位，Phase 7 待裁决） |
| **主入口导出** | 33 个符号：32 组件 + 类型（`NeonCard` `GlitchText` `ParticleCanvas` `ParticleEmitter` `CyberpunkWidget`；3D×8：`TiltCard` `FlipCard` `StackedCards` 等；微交互×9；视差/滚动×11）+ 15 个 Props/类型导出 | 1 个符号：`EFFECTS_PLACEHOLDER: true` |
| **子路径导出** | `./webgl`：4 组 GLSL 片元着色器 + 顶点着色器 + WebAudio 工具（`initAudioContext`/`playCompletionSound`），源自 yyc3-shader-reminder-components 移植 | 无（无 exports 字段，仅 main/module/types 三字段） |
| **运行时依赖** | **零直接依赖**；peer: `motion ^12`、`react/react-dom ^18\|\|19`（dist 实测仅 import `motion/react` + `react`） | 声明 5 个直接依赖：`@yyc3/ui workspace:*`、`framer-motion ^11`、`@react-three/fiber ^8.17`、`@react-three/drei ^9.114`、`three ^0.180` —— **占位代码全部未使用（死重依赖）** |
| **模块格式** | 纯 ESM（`type: module`，仅 import 条件） | CJS + ESM 双格式（tsup） |
| **类型产物** | 完整 d.ts（主入口 15.7KB + webgl 9.8KB） | **tsup `dts: false`，但 package.json 指向 `./dist/index.d.ts` —— 悬空路径，TS 解析必失败** |
| **体积** | dist ≈ 240KB（index.js 64.8KB，size-limit 80KB 设防） | dist ≈ 16KB（实际逻辑 ~116B） |
| **React 版本约束** | ^18 \|\| ^19（宽） | 仅 ^19（窄） |
| **质量设施** | vitest + coverage + happy-dom + size-limit + eslint10 | 冒烟测试 ×1（barrel 可导入） |
| **CHANGELOG** | **缺陷：tarball 内仅记录 1.0.0，1.1.0 增量未记载**（据 dist 推断 1.1.0 新增 `ParticleEmitter` + `./webgl` 子路径，此为推断） | 1.0.1 仅记录 `@yyc3/ui@2.1.0` 依赖变更（changesets） |
| **测试/引擎** | node ≥18、pnpm ≥8、MIT、repo 指向 FAmily-Pai | 无 engines、无 license 字段 |

**附带缺陷清单**（两线各自）：
- A 线：① CHANGELOG 缺 1.1.0 条目；② peer `motion ^12` 与 B 线规划的 framer-motion 生态存在版本代差（framer-motion v11→motion v12 更名迁移）。
- B 线：① `types` 悬空指向不存在的 d.ts；② three/@react-three 全家桶为"规划内容"预埋但当前零使用，且 `@types/three ^0.160` 与 `three ^0.180` 自身错位；③ 无 exportsmap、无 license。
- **下游消费实测**：CL monorepo 内 `EFFECTS_PLACEHOLDER` 仅被包自身（src/smoke test）+ 文档（`docs/YYC3-组件库-可视化导览.html`）引用，**无任何业务代码消费**——换血影响面≈0。

---

## 3. 三选项决策矩阵

### 选项 A：org 1.1.0 为准，CL 本地降级对齐 ⭐ 推荐度 9/10

- **动作**：CL `packages/effects` 改为对 npm `@yyc3/effects@1.1.0` 的薄壳（依赖重导出或直接以 npm 包替换 workspace 包），删除 `EFFECTS_PLACEHOLDER`（保留 1 个 deprecated 别名过渡亦可）；预埋的 three/framer-motion 死重依赖移出依赖声明、转入 Phase 7 规划备注。
- **工作量**：0.5–1 天（改 package.json + index.ts + 冒烟测试改断言 + 更新 README/POSITIONING + 可视化导览 HTML 中占位说明）。零 npm 发布。
- **破坏性风险**：低。npm 侧消费者零感知；CL 侧唯一"消费者"是冒烟测试自身与一份文档。
- **下游影响**：workspace 内部 1 处文档 + 1 处测试；npm 下游无影响。
- **与治理裁决关系**：与"锚定维持 npm 1.1.0（实测）"完全同向，落地即闭环。

### 选项 B：CL 1.0.1 为准，1.2.0 升级重发布覆盖 ⭐ 推荐度 2/10

- **动作**：以 CL 空壳内容为主体发 1.2.0 → 等于用 `EFFECTS_PLACEHOLDER=true` 覆盖线上 33 个导出。
- **工作量**：3–5 天起（若要避免删库需先把 org 源码迁入 CL monorepo、统一 framer-motion 11 vs motion 12 依赖代差、重建 dts 管线——但那实质已变成"org 内容搬家"，失去"CL 为准"意义）。
- **破坏性风险**：**最高且违背 Semver**——minor 版本号承载删除 32 个组件的 breaking change；npm 已发布 1.1.0 的任何消费者升级即崩；需要 force-deprecate + major（2.0.0）才能语义自洽，但那等于亲手处决已锚定的实测线。
- **下游影响**：所有 npm 消费者 + CL 未来消费方双重受损。
- **裁决关系**：与治理倾向直接冲突。

### 选项 C：双线分化改名（effects-org / effects-cl）⭐ 推荐度 4/10

- **动作**：保留 `@yyc3/effects@1.1.0` 不动，CL 线另起名（`@yyc3/effects-cl` 或按规划拆 `@yyc3/motion`）。
- **工作量**：1–2 天（新包脚手架 + 首次发布 + 文档分流）。
- **破坏性风险**：低（现网不动），但为 CL 的**空壳**支付改名+发布成本属过度工程；且长期造成 `@yyc3` scope 内语义重复的命名碎片（两个 effects 包），品牌内 discoverability 受损。
- **下游影响**：新增命名空间，未来消费者需做选型判断，认知成本永久化。
- **裁决关系**：中性偏保守；仅在"A 线拒收 CL 未来 framer-motion 动效内容"时才有意义。CL README 已言明 Phase 7 的动效件（page-transition/dynamic-loading）归宿评估——若该内容未来入包，以 A 线 1.2.0 增量发布即可，无需第二个名字。

---

## 4. 最终推荐

**执行选项 A（org 1.1.0 锚定 + CL 本地降级对齐）**，附加三条 hygiene 待办：

1. **立即**：CL 本地包降级为 npm 1.1.0 的依赖壳/重导出，同步清除 `types` 悬空路径与 three 系死重依赖；`EFFECTS_PLACEHOLDER` 标记 deprecated 或直接移除（无代码消费者，仅文档提及）。
2. **近期（A 线自身修复）**：npm 包补发 CHANGELOG 的 1.1.0 条目（下个 patch 附带即可），明确 `ParticleEmitter` + `./webgl` 为 1.1.0 增量（当前属推断，需向 org 仓求证）。
3. **Phase 7（融合评估待办兑现）**：CL 规划的 framer-motion 系动效件（含 `packages/ui` 的 page-transition/dynamic-loading）以**增量组件**形式进入锚定包 → 真正的 1.2.0 additive 语义；届时统一 peer 依赖到 `motion ^12`（framer-motion v11 与其 API 兼容迁移成本低），不留双包。

**一句话**：这不是融合问题，是收编问题——CL 线无内容可保，选项 A 是唯一零破坏、零冗余、与实测锚定裁决同向的路径。