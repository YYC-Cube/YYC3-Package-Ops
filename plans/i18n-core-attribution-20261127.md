# i18n-core 升级失败归因报告（Admin 仓 × @yyc3/i18n-core 3.0.2 → 3.6.0）

> 任务：P2 定案——先归因后升级。只读归因实验，全程未 commit、未建 PR。
> 仓：`/Users/yanyu/YYC-Cube/personal/YYC3-Administration`（remote = github.com/YYC-Cube/YYC3-Administration，分支 main，基线 HEAD `89e9fcd2c7c123ac3d1fcc08453d7564b302a0be`）
> 日期：2026-11-27 · 作者：ZCode 归因专项会话

---

## 1. 现状（实验前）

| 项 | 值 |
|---|---|
| i18n-core pin | `package.json` L46：`"@yyc3/i18n-core": "3.0.2"`（精确版本，无 `^`） |
| node_modules 实装 | 3.0.2 |
| 基线测试 | **全绿：70 文件 / 757 用例全过**（`pnpm test` = vitest run，31.7s） |
| 消费面 | 仅 2 文件，均经 `@yyc3/i18n-core/browser` 子路径：`src/app/components/i18n-context.tsx`（I18nEngine/MissingKeyReporter/t 类型）、`src/app/components/error-boundary.tsx`（t） |
| 消费模式 | 模块顶层单例 `new I18nEngine({ locale: 'zh-CN', cache, debug })` → 紧接着同步 `engine.registerTranslation('en', …)` / `('zh-CN', …)`（App 自有 4000+ 键扁平字典 flatToNested 后注册）；Provider effect 里 `engine.setLocale(coreLocale)` 异步对齐；`t()` 带 `engineReady` 门（engine.getLocale() === React locale 才信任 engine.t()，否则回退扁平字典） |

npm 上游版本线：3.0.2 → 3.1.0 → 3.2.0-3.2.3 → 3.3.0 → 3.4.0/3.4.1 → 3.5.0 → 3.6.0（真值源仓 `/Users/yanyu/YYC-Cube/personal/YYC3-i18n-Core`，tag 齐全）。

## 2. 复现实验（不改代码不 commit）

- 临时改 `package.json` 3.0.2→3.6.0，`pnpm install`（lockfile 变更仅在工作区，未 commit）。
- `pnpm test`：**37 失败精确复现**（9 个文件：auth-context 11、onboarding-tutorial 6、api-docs 5、theme-switcher 3、auth-context.supabase 3、data-export-modal 3、notification-drawer 3、pwa-install 2、dashboard-page 1）。与历史记录的 37 完全一致。
- 一次性探针测试（`tests/tmp-i18n-probe.test.ts`，实验后已删除）取直接证据（见 §3.3）。
- 实验后已恢复：`git checkout -- package.json pnpm-lock.yaml` + `pnpm install` 回 3.0.2，全量测试全绿（见 §6）。

## 3. 失败分类与根因

### 3.1 失败模式分类（37 例全部落两类，同一根因）

| 模式 | 数量 | 表现 | 例子 |
|---|---|---|---|
| A：中文文案变英文 | 34 | `TestingLibraryElementError: Unable to find an element with the text/placeholder/title/name "〈中文〉"` | `API 文档`、`全部`、`未读`、`注册新账户`、`admin 或 admin@yyc3.local`（插值模板）、`全部标为已读` 等 |
| B：文案重复渲染 | 3 | `TestingLibraryElementError: Found multiple elements with the text: Cyberpunk/Liquid Glass`（theme-switcher 3 例） | 组件硬编码英文 span + `t('tsb.themeCyberpunk')` 也返回英文值 "Cyberpunk" → 同屏两份 |

### 3.2 根因（一句话）

**上游 v3.1.0 的 C7 修复（commit `5e5f30c`，`src/lib/engine.ts`：`loadInitialLocale()` 改为 `explicitLocale ?? resolveInitialLocale()`）使显式 `locale: 'zh-CN'` 首次真正生效 → 构造函数随即 fire-and-forget `void this.setLocale('zh-CN')` → 异步 `loadLazyLocaleTranslation('zh-CN')` 完成后整体赋值 `state.translations['zh-CN'] = 上游内置包`，把消费者在构造后同步 `registerTranslation` 注册的 App 词条覆盖掉；引擎 locale 又恰为 'zh-CN'，Admin 的 `engineReady` 门判定"引擎已对齐"转信 `engine.t()` → 内置包查无 App 键 → 回退英文 → 34 例中文断言找不到目标、3 例英文值与硬编码英文重复。**

### 3.3 证据链（探针实测）

3.6.0 下（问题态）：
```
[probe] singleton getLocale() = zh-CN                          ← C7 显式生效
[probe] singleton t('tsb.themeCyberpunk') = "Cyberpunk"        ← 返回英文值
[probe] singleton zh-CN 顶层键 = common,nav,overview,welcome   ← 上游内置包（App 的 brand/nav/apiDocs…全没了）
[probe] zh-CN has tsb subtree = false                          ← registerTranslation 结果被覆盖
[probe] stored yyc3.i18n.locale = zh-CN                        ← persistLocale 已写引擎私有键
```

3.0.2 下（现状态）：
```
[probe] singleton getLocale() = en                             ← 旧行为：显式 locale 被 resolveInitialLocale('en') 覆盖
[probe] singleton zh-CN 顶层键 = brand,nav,taskBoard,apiDocs,… ← App 词条完好，未被覆盖
```
（3.0.2 测试环境 jsdom 探测 locale = 'en' = DEFAULT → `loadInitialLocale` 早退，不走异步加载路径 → 无覆盖；且 engine locale 'en' ≠ 'zh-CN' → `engineReady` 门走扁平字典 → 全绿。）

### 3.4 与上游变更逐项对照（v3.0.2→v3.6.0）

| 上游变更 | 版本 | 是否致败 |
|---|---|---|
| **C7：显式 locale 优先**（`loadInitialLocale` 用 `explicitLocale ?? resolveInitialLocale()`） | 3.1.0（`5e5f30c`） | **是——唯一直接根因**（触发构造期异步覆盖链） |
| C8：setLocale 世代守卫（丢弃过期异步完成） | 3.2.3（`ed84679`） | 否（守卫只护 setLocale 完成序，不护 registerTranslation 的 TOCTOU） |
| 导出面迁移（StdioTransport/path-guards/json-file → `./node`）、engines ≥20.19 | 3.1.0 | 否（Admin 只用 `./browser` 子路径的 I18nEngine/MissingKeyReporter/t；本机 node v22.22.3 满足） |
| 3.2.x 导出补漏 / 3.3.0 技能矩阵+toolkit / 3.4.0 OTA+审计 / 3.4.1 类型导出 / 3.5.0 工作流+OIDC / 3.6.0 WorkflowStore+require 条件 | additive | 否（Admin 未消费这些面） |

上游"3.1→3.6 全 additive"的说法**对导出面成立、对运行时行为不成立**：C7 是 3.1.0 CHANGELOG 里列在"⚠️ 破坏性变更"节下的行为修复（该节名义上只讲导出面迁移），其"显式 locale 生效"的连带效应（构造期异步加载**整体替换**已注册词条）未被记录——上游 843 测试自绿是因为上游测试用内置语言包、不做"构造后 registerTranslation"这个消费模式。

### 3.5 附带发现（严重度提示，建议单独立项核实）

裸引擎探针在 **3.0.2** 下模拟生产 zh 路径（预置引擎私有 storage 键 `yyc3.i18n.locale='zh-CN'`，无显式 locale）同样出现覆盖：
```
[probe] raw async getLocale() = zh-CN, t = "tsb.themeCyberpunk"(键名), zh-CN keys = common,nav,overview,welcome, has tsb = false
```
即：**覆盖隐患在 3.0.2 就存在**（凡初始解析 locale ≠ en 的环境——真实 zh 浏览器——构造期异步加载都会替换 App 词条）。3.1.0 C7 不是制造隐患，而是把它从"生产环境潜伏"变成"测试环境确定性复现"。推论：pin 3.0.2 保护的是测试，不保护生产；升 3.6.0 对生产 zh 用户行为无增量回退（都是英文泄漏风险），但请用真实 zh 浏览器验证一次现网（本次会话未验证生产，不下定论）。

## 4. 升级路径建议

**推荐：上游小修（根治）→ Admin 直接升 3.6.0，不建议桥接/补丁包。**

1. **首选——上游修复（YYC3-i18n-Core，约 0.5-1 天）**：`setLocale` 在 `await loadLazyLocaleTranslation` 恢复后、赋值前**复查 `state.translations[locale]` 是否已被消费者注册**（TOCTOU 闭合：已注册则跳过赋值或按键合并）；并补"构造后同步 registerTranslation + 异步完成不覆盖"的回归测试。改一个文件 + 测试，发 3.6.1。此后 Admin 零代码改动直接升。
2. **备选——Admin 侧先行解封（约 0.5 天）**：单例构造去掉 `locale: 'zh-CN'`（Provider effect 的 `setLocale` 对齐逻辑已存在），3.6.0 下测试环境回到 3.0.2 等价路径（探测 en → 早退 → 无覆盖 → engineReady 门走字典）→ 37 失败消失，生产行为与 3.0.2 现状一致（含 §3.5 潜伏项）。但这是绕开不是根治，§3.5 仍在。
3. **不建议**：pnpm overrides/patch-package 桥接（维护成本 > 上游 0.5 天修复）；等上游自行发现也不现实（上游测试面覆盖不到此消费模式）。

## 5. 工作量估算

| 事项 | 估算 |
|---|---|
| 上游根治（TOCTOU 复查 + 回归测试 + 3.6.1 发布） | 0.5-1 人日 |
| Admin 直接升 3.6.0（上游修复后，升级 + 全量回归） | 0.5 人日 |
| （备选）Admin 侧单行解封 + 回归 | 0.5 人日 |
| （附 §3.5）真实 zh 浏览器现网核实 | 0.5 人日 |

## 6. 现场恢复确认

- 探针文件已删除：`tests/tmp-i18n-probe.test.ts` 不存在。
- `git checkout -- package.json pnpm-lock.yaml` + `pnpm install` → node_modules `@yyc3/i18n-core` = **3.0.2**。
- 恢复后全量 `pnpm test`：**全绿 70 文件 / 757 用例（与基线一致，29.8s）**。
- 仓状态回到实验前：HEAD `89e9fcd`，已跟踪文件零改动，仅保留原有 2 个 untracked（`.env.production.example`、`.mimosa/`）。
- 全程未 commit、未建 PR、未推送。

## 附：中间产物

- 失败明细日志：`/tmp/i18n-exp-fail-detail.log`（theme-switcher + api-docs 全报错）、`/tmp/i18n-exp-fail-rest.log`（其余 7 文件）
- 探针输出：`/tmp/i18n-probe2-360.log`（3.6.0）、`/tmp/i18n-probe2-302.log`（3.0.2）
- 根因 commit（真值源仓）：`5e5f30c fix: 生产闭环审查修复——17 项发现闭环 + 新修 C7/R7/T1/L7（3.1.0 就绪）`，落点 `/Users/yanyu/YYC-Cube/personal/YYC3-i18n-Core` `src/lib/engine.ts` `loadInitialLocale()`/`setLocale()`
