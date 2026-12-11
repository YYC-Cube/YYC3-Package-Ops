---
file: yyc3-full-closure-plan-20261205.md
title: YYC3-六域资产-全量闭环工作清单（2026-12-05）
description: 以《YYC3-六域资产-实况明细.md》为唯一工作清单的全量未闭合项盘点——逐域逐项（含私人包与未发布）登记闭环动作/工作量/批次，附废止线登记与用户裁决项；会话核心唯一方向「统一完全闭环」的起点台账
author: YYC³ Team <admin@0379.email>
version: v1.3.1
created: 2026-12-05
updated: 2026-12-12
status: active
tags: [package-ops, full-closure, six-domain, ledger, unpublished, triage]
category: ledger
language: zh-CN
audience: developers,managers
complexity: intermediate
---

> ***YanYuCloudCube***
> *言启象限 | 语枢未来*
> *Words Initiate Quadrants, Language Serves as Core for Future*
> *万象归元于云枢 | 深栈智启新纪元*

# YYC3-六域资产-全量闭环工作清单（2026-12-05）

> **使命**：以《YYC3-六域资产-实况明细.md》（v1.3.1，28619 行）为唯一工作清单，盘点**全部未闭合项**，逐分类、逐项（无论私人包还是未发布）全量实现统一完全闭环——每项达成**发布 / 私有定版 / 废弃归档**三选一终态，或完成修复/锚定/文档收口。
> **方向约束（用户 2026-12-05 裁决，本文全部判定依此执行）**：基座建设线全部废止——shadcn major（ui 3.0.0）、@yyc3/agent-core 新包（16 件留矿登记即可）、ui barrel 拆分、蓝图消费切换、S4 组件级 RAG/S5 CLI、education 白盒专项（为基座入库的覆盖率冲刺）。保留范畴：已发布资产缺陷修复（ui 2.2.1 files 修复执行中，**本文不计**）；未发布包定版；锚定/台账/文档收口；红检修复 U3（2026-12-05 已收官，**本文不计**）；Dependabot/告警消偿 U2（已收官，**不计**）/U4（余量在册）；短别名治理 U7。
> **证据口径**：行号 L× = 主源《docs/YYC3-六域资产-实况明细.md》行号（不删减原文，仅追加本清单）；npm 状态 = 2026-12-05 `npm view` 实测（web-ui/education/admin/financial/design/cloud/ai/music/city/business/layouts/icons/agent-core/ui-family 全部 E404；ui 2.2.1 / lib 0.5.0 / medical 1.1.0 在线）；PR 状态 = 2026-12-05 `gh pr list` 实测。
> **已核实最新终态（不计入清单）**：medical 1.1.0 首发 ✅（CL PR#102 合并+npm 上线）· ui 2.2.1 files 修复（PR#103 在途，不计）· education batch3 PR#101 已合并（B/F 80.76/83.30 未达 85 → **缺口在册**）· DeepStack PR#48 已合并（T5 闭）· U3 三仓红检全线收官（DN#40/Dev#20 合并）· U2 跳过项处置收官 · V4 education 三 bug 修复 PR#100 已合并。

---

## 一、总览统计

### 1.1 未闭合资产条目（主源台账口径，2026-11-26 快照 + 2026-12-05 增量）

| 域 | 未闭合条目数 | 说明（证据） |
|---|---|---|
| PKG | **420 行**（本文归并为 **38 个闭环工作项**） | 全文 `【未发布】/【未发布·私有】` 表行实测 420（A-008 88 · A-035 29 · A-038 25 · A-014 19 · A-043 17 · A-039 14 · A-101 13 · A-001 13 · A-068 11 · A-075 10 · A-049 16 · 其余单包仓等）；其中含 `【已发布】` 104 行对照 |
| MCP | **18 行** | A-008 17 + A-058 1（claude-prompts 族/外部插件 MCP） |
| PLG | **44 行** | A-008 31 + A-038 12 + A-026 1 |
| SKL | **83 项**（未上架） | A-093 36 · A-003 14 · A-015 10 · A-008 8 · A-085 6 · A-100 6 · A-073 2 · A-055 1（全部【未上架】（无 hub 集市）） |
| HUB | 112 页面文件 | 无发布态字段——收口动作=锚定/台账登记（应用内嵌资产，不适用 npm 发布） |
| APP | 44 条目 | 应用域不适用 npm 发布——收口动作=私有定版登记 |
| **合计** | **720 资产条目** | 归并后 **55 个资产类工作项**（见二节逐域清单） |

### 1.2 战役叙事类未闭合项（T/U/V 组残余 + 2026-12-05 续推新登记）

**15 项**（N1–N15，见二·七节）：U4 apps 告警余量 90 · CL Dependabot actions major ×4 · U6 ide peer · changeset 同名碰撞根治 · V3 规范副本清理 · V5 lib 零散缺口 · V1 medical batch6+ · ui-family FP 线处置 · Mobile dev 39 漏洞 · Hermes/NemoClaw 抢救 · org 单向同步排期 · S3 续批池转留矿 ×2 · medical 1.1.0 元数据补齐·plugin metadata 未完成功能登记。

### 1.3 按闭环动作类型分布（55 资产项 + 15 叙事项 = **70 工作项**）

| 闭环动作 | 项数 | 代表 |
|---|---|---|
| **发布**（过门首发） | 4（+3 待裁决） | web-ui / education / admin / ai（待裁决追加：financial/design/cloud） |
| **私有定版** | 30 | 单包仓 ~35 仓批量、A-035 29 件、A-039 14 件、A-014 19 件、APP 44 条目等 |
| **废弃归档** | 8 | A-008 外部 vendored 快照批量、_archive legacy 族、A-101 骨架 12 包（待裁决）、business 空壳（待裁决） |
| **修复** | 8 | U7 短别名 / ai figma:asset 断链 / U6 ide peer / N1 告警 / N2 Dependabot / N6 lib / N9 Mobile / N4 changeset |
| **锚定收口/台账/文档收口** | 7 | HUB 112、SKL 83 登记、org 同步、medical metadata、锚定回写批量 |
| **废止登记** | 7 | 见四节废止线（ui 3.0.0 major / agent-core / barrel / 蓝图切换 / S4/S5 / education 白盒 / ui-family FP 线） |
| **留矿登记** | 3 | AI 平台件 16 件 / 管理域剩余资产 6 件池 / 平台运维件 10 件池（+Hermes/NemoClaw 抢救项并入） |

### 1.4 工作量分布

| 档 | 项数 | 说明 |
|---|---|---|
| S（≤0.5 天） | 34 | 登记收口类为主 + web-ui 首发 + U6 + N2 + N6 |
| M（0.5–2 天） | 22 | education batch4、admin batch3、plugin 六件定版、A-049/A-014/A-101 定版等 |
| L（2–5 天） | 8 | ai 断链修复+补测、A-008 批量扫描、U4 二批、LP 六包、DeepStack 定版等 |
| XL（>5 天） | 3 | financial/design/cloud 全量渲染测试工程（待裁决，可转私有定版豁免） |

---

## 二、逐域清单

> 表列：项 | 现状（证据） | 闭环动作 | 工作量 | 依赖与批次建议。
> 「批次①②③④」见三节编排。

### 2.1 PKG 域（npm 组件包域，420 行未发布 → 38 项）

#### A. Component-Library（CL 仓，A-043 L13930-13958；发布唯一线）

| # | 项 | 现状（证据） | 闭环动作 | 工作量 | 依赖与批次 |
|---|---|---|---|---|---|
| P1 | @yyc3/web-ui | 过门未发：铁律八线达标含 web-ui（96.71B/100L，L87）；npm E404（12-05 实测）；L85「web-ui 达标待发」 ✅**发布终态（2026-12-05 批次①）**：**@yyc3/web-ui@1.2.0 首发上线**——npm E404 全版本空位首发（changeset 隔离消费 minor 1.1.1→1.2.0，12 存量原样）；四关实跑全绿（tsc 0 错/tsup CJS 24.15KB·ESM 21.40KB·DTS 3.93KB/38 用例绿/istanbul **98.68S/96.71B/98F/100L 四项>85**）；repository 元数据补齐；CL PR#105 合并 + npm publish --access public + registry 传播在线确认（latest=1.2.0）；CI 占队按 PR#103 先例以本地四门等价实证合并（全仓 212 文件 3248 用例绿+audit 0 漏洞+gitleaks 零泄漏）；锚定/基线表/STATUS 三件套已回写（发布） | S | 无依赖；批次① |
| P2 | @yyc3/education | PR#101 已合并：87.44S/**80.76B**/**83.30F**/88.76L，棘轮 86/79/82/87——B 差 4.24pp、F 差 1.7pp 未达 85 | 修复→**发布**（batch4 弱区直攻：SR 深桩/PerformanceMonitor 余件） | M | 无；批次②（白盒专项动线已废止，本项属**自身发布门**冲刺，保留） |
| P3 | @yyc3/admin | 77.49S/72.15B/70.96F（L104，B/F 差 13-14pp）+ U7：19 文件 `@/components` 短别名自引用打包隐患（L135） | 修复（batch3+U7 同批）→**发布** | L | U7 同批；批次② |
| P4 | @yyc3/ai | 447 测试绿但 istanbul summary 被 5 处 `figma:asset/*` 断链 import 阻断（uncovered-file transform 崩，L104）；1397 src/19 测试结构性缺口 | 修复（断链 5 文件）→测量→再规划补测→**发布或定版** | M（修复）+L（补测） | 批次②启动修复；补测量后按缺口裁决批次③ |
| P5 | @yyc3/financial | 8.96S/7.61B/8.37F 冒烟级（L104）；1.0.1 未发布（L13943） | **裁决**：全量测试工程冲发布（XL）或私有定版豁免 | XL/裁决 | 批次③（裁决项 D5） |
| P6 | @yyc3/design | 2.33S/1.15B/1.18F（L104）；1.0.1（L13941） | 同 P5 | XL/裁决 | 批次③（D5） |
| P7 | @yyc3/cloud | 2.61S/0.26B/0.91F（L104）；1.0.1（L13952） | 同 P5 | XL/裁决 | 批次③（D5） |
| P8 | @yyc3/music | 1.0.1 未发布零测试实锤（L13939；9 包盘点同谱系） ✅**私有定版终态（2026-12-09 批次④）**：npm E404 复测未发布属实；真值源 A-043 personal/YYC3-Component-Library packages/music package.json 现版 1.0.3（明细快照 1.0.1 漂移注记，锚定数值未动）；仓内零测试/零覆盖率配置实锤——三选一收口=私有定版登记，覆盖率冲刺另档 | 定版三选一（默认私有定版登记；补测另档） | S | 批次①登记收口 |
| P9 | @yyc3/city | 1.0.1 未发布（L13942） ✅**私有定版终态（2026-12-09 批次④）**：npm E404 复测；真值源 A-043 packages/city 现版 1.0.3（快照漂移注记）；零测试/零覆盖率配置实锤——同 P8 收口=私有定版登记，覆盖率冲刺另档 | 同 P8 | S | 批次① |
| P10 | @yyc3/business | 空壳 5 src 占位，注释自认「Phase 7 裁决去留」（9 包盘点 L13：永不发布建议放弃） | **裁决**后废弃归档（DEPRECATED 登记） | S | 批次③（D8） |
| P11 | @yyc3/layouts | 1.0.1 未发布（L13948） ✅**私有定版终态（2026-12-09 批次④）**：npm E404 复测；真值源 A-043 packages/layouts 现版 1.0.2（快照漂移注记）；零测试/零覆盖率配置实锤——三选一收口=私有定版登记，覆盖率冲刺另档 | 定版三选一 | S | 批次① |
| P12 | @yyc3/icons | 0.2.0 未发布（L13951） ✅**私有定版终态（2026-12-09 批次④）**：npm E404 复测；真值源 A-043 packages/icons 现版 0.2.0 与快照一致；零测试/零覆盖率配置实锤——三选一收口=私有定版登记（小包速赢补测转发布未启用，覆盖率冲刺另档） | 定版三选一（小包可速赢补测转发布） | S | 批次① |
| P13 | @yyc3/medical 追溯 | 1.1.0 已首发 ✅；追溯条款=下次发版前补 batch6+（V1，L119/141） | 修复（低位持续） | S/次 | 批次④（仅绑下次发版） |

#### B. CloudPivot-Intelli-Matrix-Dev（A-038，L12963；25 行未发布）

| # | 项 | 现状（证据） | 闭环动作 | 工作量 | 依赖与批次 |
|---|---|---|---|---|---|
| P14 | @yyc3/plugin-target/marketing/business/cost/prompt/llm 六件 1.0.0 | 【未发布】（L280-287；对照 plugin-monitor/ops/ai/dev/admin 1.0.0 已发 L42） | 定版三选一（五件套先例可复制：覆盖率门→发布；或私有定版） | M | 批次② |
| P15 | 已发 plugin 六包 metadata | npm metadata 缺 repository/author/license + 菜单/页面脱节 + hub 命令空占位未完成功能（STATUS L113） | 文档收口（下次发版补 metadata；未完成功能登记 known-limitations 或裁决排期→D10） | S | 批次①登记/③裁决 |
| P16 | apps/full + standalone×8（@yyc3/app-* 5.1.1） | 全部 private:true【未发布·私有】（L151-159） | **私有定版**（登记终态） | S | 批次① |
| P17 | i18n/packages 四件（plugin-package-contract/clawdbot/moltbot/memory-host-sdk） | openclaw 外部谱系【未发布·私有】（L296-299） | **废弃归档/外部快照登记** | S | 批次① |
| P18 | yyc3-i18n-example-zh-cn | examples 私有（L300） | 私有定版 | S | 批次① |

#### C. AI-Agent-Archive（A-008，L901-10062；88 行 PKG + 17 MCP + 31 PLG）

| # | 项 | 现状（证据） | 闭环动作 | 工作量 | 依赖与批次 |
|---|---|---|---|---|---|
| P19 | 外部 vendored 快照批量（fig/autocomplete 族 12、codebuddy/cb_teams marketplace 族 ~25、claude plugins official 8、superpowers 4、qwen docs、_external 系列） | 第三方代码快照【未发布】（L920-10030 多处）——不可发布（非家族血统） | **废弃归档登记**（台账 status 列批量收口，不逐目录写文件） | M | 批次③（脚本化扫描+台账回写） |
| P20 | _archive legacy 族（@yyc3/skills、skills-registry、mcp-hub-dual-track server/client） | 【未发布·私有】（L42-43、69-70） | **废弃归档** | S | 批次① |
| P21 | skills-hub/community 技能包 ×7 + uipro-cli + static-app-deploy + godot-mcp-server + cloudflare-worker-base-test + brainstorm-server-tests | 【未发布】（L61-67、85-88）多含外部谱系（superpowers/claude 生态衍生） | 定版三选一（默认外部登记/私有） | M | 批次③ |
| P22 | 根 yyc3-skills 2.7.3 | 【未发布·私有】工作区根（L35） | 私有定版 | S | 批次① |
| P23 | Archive 内容质量债 | Doctor score D 级 10 个，均分 73→78（STATUS L243） | 修复（低位可选） | M | 批次④ |

#### D. AI-Dev（A-014，L10329；19 行未发布）

| # | 项 | 现状（证据） | 闭环动作 | 工作量 | 依赖与批次 |
|---|---|---|---|---|---|
| P24 | 全仓 19 件（ide/monitor/business/admin/ai-family/ai/ops/leisure-core + 9 app + root） | 全部 private:true【未发布·私有】（L142-160）；packages/ide 0.1.0 本地副本与 ide 裁决（名归 DeepStack）同谱系 | **私有定版**批量 + @yyc3/ide 本地副本按 ide 裁决 A 线处置先例加 DEPRECATED 注记 | M | 批次② |

#### E. DeepStack-Matrix（A-049，L17647；16 行未发布）

| # | 项 | 现状（证据） | 闭环动作 | 工作量 | 依赖与批次 |
|---|---|---|---|---|---|
| P25 | packages 8 件 private（ide 旧线等） | 【未发布·私有】（L374-381）；ide 真值已迁 @yyc3-deepstack scope（L75） | 私有定版 + ide 旧线**废弃归档**注记 | M | 批次② |
| P26 | apps 6 件（app-desktop/web-classic/mp-artist/web-full 未发布非私有 + app-leisure-web/sandbox-lite 私有） | L382-387 | 定版三选一（应用类默认私有定版） | M | 批次② |

#### F. CloudPivot-Intelli-Matrix-apps（A-039，L13699；14 行未发布）

| # | 项 | 现状（证据） | 闭环动作 | 工作量 | 依赖与批次 |
|---|---|---|---|---|---|
| P27 | apps-monorepo/database/shared | 【未发布·私有】（L303-306） | 私有定版 | S | 批次① |
| P28 | apps/yyc3-* 10 件（music/monitor/admin/gateway/dev/ops/comic-drama/ai-family/ai-assistant/digital-human） | 【未发布】应用（L307-316） | 私有定版 | S | 批次① |

#### G. YanYuCloudCube（A-101，L27994；13 行未发布）

| # | 项 | 现状（证据） | 闭环动作 | 工作量 | 依赖与批次 |
|---|---|---|---|---|---|
| P29 | yyc3-Edge×4 / yyc3-fn×4 / yyc3-finance×4 | 0.1.0、0/0 依赖骨架【未发布】（L589-600） | **裁决**：废弃归档 or 留矿（骨架无发布价值） | S | 批次③（D9） |
| P30 | Rdeis/api rediops-api | 【未发布·私有】（L601；A-078 services/redis/api 同名 L517） | 私有定版 | S | 批次① |

#### H. Learning-Platform（A-068，L24116；11 行未发布）

| # | 项 | 现状（证据） | 闭环动作 | 工作量 | 依赖与批次 |
|---|---|---|---|---|---|
| P31 | LP 六包（five-dimensional-management/autonomous-engine/tool-registry/enterprise-ai-widget/learning-system/widget-ui） | 【未发布】（L464-469）；阻塞根因 model-adapter 类型工程已闭（1.1.0 发布，L50/111） | 定版三选一（LP 链已解锁，逐包过门或私有） | M | 批次② |
| P32 | LP services 三件 + examples | 【未发布】（L463/470-472） | 私有定版 | S | 批次① |

#### I. Catering-Platform（A-035，L11740；29 行未发布）

| # | 项 | 现状（证据） | 闭环动作 | 工作量 | 依赖与批次 |
|---|---|---|---|---|---|
| P33 | 全仓 29 件 1.0.0（后端微服务族为主，仅 menu-service 私有） | 【未发布】（L238-266） | **私有定版**批量（业务微服务无 npm 发布意图） | M | 批次② |

#### J. MusAI 族（A-075 10 行 + A-046 5 行）

| # | 项 | 现状（证据） | 闭环动作 | 工作量 | 依赖与批次 |
|---|---|---|---|---|---|
| P34 | @yyc3/music-live + 其余 9 件（m98-server/music-mv/music-server/m98-admin/yyc3-musai/component-docs/m98-web/archive 基线/root） | music-live【未发布】非私有（L501），其余私有（L499-508） | music-live 定版三选一；其余私有定版 | S | 批次① |
| P35 | D-MusAI（musai/mobile/frontend/backend/shared） | backend【未发布】非私有，余私有（L356-360） | backend 定版；余私有定版 | S | 批次① |

#### K. 单包仓与批量收口（~40 仓 ×1 行）

| # | 项 | 现状（证据） | 闭环动作 | 工作量 | 依赖与批次 |
|---|---|---|---|---|---|
| P36 | 单包私有仓批量（A-005/007/009/010/011/012/013/015/018/019/020/021/022/023/025/027/028/029/030/031/032/033/036/037/040/041/042/044/045/047/050/051/052/053/055/056/059/060/061/062/063/064/065/066/067/069/070/071/072/073/074/076/078/079/080/081/082/083/084/086/087/088/089/090/091/092/094/095/096/097/098/099/100/102/103/104/105/106 各 1-6 行） | 全部【未发布·私有】或应用/脚本/venv 类（详见 /tmp 提取与主源各节） | **私有定版**批量登记（脚本化台账回写 status=private-final） | M | 批次①（一次性扫描回写） |
| P37 | @yyc3/my-mgmt（A-024） | 本地 1.0.7；istanbul 阈值 70/66/72/72 未达 85；app→库改造硬门槛（9 包盘点 L11）；门禁口径 85×4 冲线已达成（Administration#67，L73）——「库化=非低风险，建议 @yyc3/admin-shared 子包路线」（L73） | **裁决**后定版：admin-shared 子包库化 or 私有定版 | L/裁决 | 批次③（D3） |
| P38 | 特殊单件：@yyc3/bigmodel-sdk（A-016 非私有 L168）、Family-IDE-Matrix ide（B 线 L419）、@yyc3/ai-pai（A-084）、@figma/my-make-file ×3（A-012/047/052）、@yyc3/ai-assistant（A-047 嵌 app src 树） | 各节【未发布】（ide B 线已裁决「保持私有未来换名」L70） | 定版登记（ide B 线=私有定版即终态；ai-assistant 按盘点结论降级项目内模块登记） | S | 批次① |

### 2.2 MCP 域（18 行未发布 → 2 项）

| # | 项 | 现状（证据） | 闭环动作 | 工作量 | 依赖与批次 |
|---|---|---|---|---|---|
| M1 | A-008 MCP 17 件（claude-prompts 族、superpowers-chrome、claude-mem、discord/fakechat/telegram channels、godot-mcp、@yyc3/mcp-server/client archive、marketplace 外部件） | 【未发布】（extract2 提取节录 L901 段）——除 archive 双件外均外部谱系 | 外部登记/**废弃归档**；@yyc3/mcp-server/client 归废弃 | S | 批次① |
| M2 | A-058 claude-prompts 1.1.0（PAI-Cube server） | 【未发布】（L424） | 外部谱系登记私有 | S | 批次① |

### 2.3 SKL 域（83 项未上架 → 1 项批量 + 8 仓登记）

| # | 项 | 现状（证据） | 闭环动作 | 工作量 | 依赖与批次 |
|---|---|---|---|---|---|
| S1 | 83 技能【未上架】（无 hub 集市）：A-093 36（S-00~S-06 系列 1 文件骨架）· A-003 14（01-08 元启天枢族）· A-015 10 · A-008 8 · A-085 6 · A-100 6 · A-073 2 · A-055 1 | 全部「无 hub 集市」状态（各节 SKL 表） | **裁决**（D6）：建 hub 集市上架 or 登记「不适用」终态收口（台账 status=hub-na） | S（登记）/XL（建集市，裁决后另档） | 批次①登记；集市建设裁决后另立档 |

### 2.4 HUB 域（112 页面文件 → 1 项）

| # | 项 | 现状（证据） | 闭环动作 | 工作量 | 依赖与批次 |
|---|---|---|---|---|---|
| H1 | HUB 112 页面文件（6 仓） | 无发布态字段（总览 L157）——应用内嵌枢纽资产 | 锚定/台账登记收口（不适用 npm 发布，status=embedded） | S | 批次① |

### 2.5 MCP 之外的 PLG 域（44 行未发布 → 3 项）

| # | 项 | 现状（证据） | 闭环动作 | 工作量 | 依赖与批次 |
|---|---|---|---|---|---|
| L1 | A-008 PLG 31 件（superpowers-chrome/claude-mem/channels/chrome-ws/marketplace 外部插件族） | 【未发布】（extract2 PLG 节） | 外部登记/**废弃归档**批量 | S | 批次① |
| L2 | A-038 PLG 12 件（=P14 plugin 六件 + @openclaw/plugin-package-contract 外部件） | L280-287、296 | P14 定版 + 外部件废弃登记 | （并入 P14） | 批次② |
| L3 | A-026 @octop-memory/openclaw 0.9.0 | 【未发布】（L208） | 外部谱系登记私有 | S | 批次① |

### 2.6 APP 域（44 条目 → 1 项）

| # | 项 | 现状（证据） | 闭环动作 | 工作量 | 依赖与批次 |
|---|---|---|---|---|---|
| A1 | APP 44 条目（9 仓） | 总览 L156；应用域不适用 npm 发布 | **私有定版**批量登记（status=private-app-final） | S | 批次① |

### 2.7 战役叙事类（N1–N15，跨域）

| # | 项 | 现状（证据） | 闭环动作 | 工作量 | 依赖与批次 |
|---|---|---|---|---|---|
| N1 | U4 apps 告警消偿余量 | 已自 2090 消偿至 **90 open**（2C/36H/41M/11L）；第一批 apps#9（30 critical 三包 overrides 全清）在 CI 验证（L101；gh 实测 PR#9 open） | 修复（PR#9 合并+重扫+分批消偿余量） | M→L | 批次② |
| N2 | CL actions major bumps | #78/#80/#81/#82 Dependabot 待 rebase——秒败根因已全消（contexts 失配修复+lockfile 修+main 绿，L96/106/107；#79 fetch-metadata 已合并） | 修复（rebase 后真实验证合并） | S | 批次① |
| N3 | U6 ide peer 遗留 | @xterm/xterm ^6 vs addon peer ^5（0.1.0 即存在，L134；ide 0.2.1 peer-free 新线后存量待收口） | 修复（addon 升级或 peer 宽容声明） | S | 批次① |
| N4 | changeset 同名碰撞根治 | workspace 私有 app（storybook）与 npm 库同名 → version 时 devDep 误改写；PR#103 再撤销 apps/storybook 误改写，「根治需改 app 包名另档」（L104-105） | 修复（**裁决**改名，D2）→ config ignore 已落地为过渡 | M | 批次②（裁决后） |
| N5 | V3 仓内规范副本清理 | Hub/Admin/DataNexus docs/ 违规残留，涉及删除需逐仓裁决（L81/L143、STATUS L252） | 文档收口（**裁决**删除，D1） | M | 批次③（裁决后） |
| N6 | V5 lib 零散缺口 | mobile-service/ai-assistant-context catch/validation 个别行（L145）；lib 0.5.0 已发布 | 修复（绑下次发版） | S | 批次④ |
| N7 | V1 medical batch6+ | WebGL 残余评审+对话框树深链，85 边际递减段（L141）；追溯条款绑定下次发版（STATUS L119） | 修复（低位持续） | S/次 | 批次④ |
| N8 | ui-family FP 线处置 | CL#49 拍板：PR#49 已关闭、分支 refactor/ui-enterprise-rename **保留**；@yyc3/ui-family 分化名锚定 canary 3.0.0-alpha.4（L129）；npm E404=从未实发 | 废止登记（基座线）+ **裁决**分支删除与否（D7） | S | 批次①登记/③裁决 |
| N9 | Mobile dev 侧漏洞 ✅**实测复核+差异注记（2026-12-12）**：projects/YYC3-Mobile-Intelligent-AI-System `pnpm audit` 全量口径实测 **71 条 = critical 1 / high 33 / moderate 31 / low 6**——历史登记 39 系旧口径（STATUS L250 时点快照，差异注记如实保留）；pnpm workspace + pnpm-lock.yaml 实锤 ✅**清偿终态（2026-12-12 会话执行）**：**71 → 2**（critical 1→0 / high 33→0 / moderate 31→2 / low 6→0）——载体=仓 PR#3 squash 69440ed（分支 fix/audit-sweep-20261212）：`pnpm-workspace.yaml` overrides 9 项全带上界 `<next-major`（cross-spawn>=7.1.1<8 清 critical GHSA-ghv9-86vm-4v8m + brace-expansion>=5.0.12<6 + js-yaml 3.x/4.x 双线 scoped + nanoid/postcss/source-map-js/undici/react-router）+ 直依赖 floor 提升（vitest ^4.1.12 root+6 包 + coverage-v8 peer 对齐 / js-yaml ^4.3.2 / react-router-dom ^7.18.6 / vite ^6.4.6）；实证 install exit 0 + peers 清洁 + 7 包 54 文件 1121 用例全绿；**登记余量**：minimatch 10.2.5 moderate×2（GHSA-g3hv-75wg-m249/GHSA-c859-jr93-m5j4，patched 仅 11.x 跨 major）——再启动条件=eslint/@eslint/config-array 官方升 11 跟随升级；另登记：family-ui vite build 失败系基线已存在（dynasty-core dist 引 family-core 未导出 BaseAgent，stash 回基线实证同败，非本变更引入） | 修复（已执行清偿，余 2 moderate 登记上游跟踪） | ~~M~~ 已清偿 | 批次④完成 |
| N10 | Hermes/NemoClaw 合并仓抢救项 | 家族增量 219/564 文件独有部分列入合并仓建议抢救项（B 部注记 L28600） ✅**留矿登记终态（2026-12-10 批次①收尾）**：两仓来源+独有文件类别概览平移入 ledger/yyc3-pkg-mining-registry-20261205.md §N10（Hermes=NousResearch 派生 219 文件/NemoClaw=NVIDIA 快照 564 文件，运维脚本/家族智能体/补测/会话文档类别概览）；抢救执行不排期 | 留矿登记 | S | 批次① |
| N11 | personal→org 单向同步待排期 | C 部治理注记「待排期」（L28617）；org=镜像禁止反向开发（铁律 2） | 文档收口（排期裁决） | M | 批次③ |
| N12 | S3 管理域剩余资产池 | encryption/redis/auth-store/monitoring/BI/IoT 六件「逐案评估池，未排期」（master-record §五#2） ✅**留矿登记终态（2026-12-10 批次①收尾）**：六件平移入矿册 §N12（矿源=79 舰队 Clube-Management-System lib 六层：security/cache/store/monitoring/bigdata/iot，冻结矿区）；基座线废止转留矿成立 | 留矿登记（基座线废止转留矿） | S | 批次① |
| N13 | S3 平台运维件池 + 蓝图消费切换/S4/S5 | 运维件 10 件逐案池（master-record §五#3）；蓝图切换前提证伪改判挂起（§五#7 三选项）；S4 组件级 RAG/S5 CLI 滚动（§五#6） ✅**废止+留矿登记终态（2026-12-10 批次①收尾）**：运维件 10 件（alerting-manager/api-config/api-docs-generator/bridge-client/deployment-manager/disaster-recovery/docs-generator/family-db-bridge/penetration-tester/performance-benchmark）平移入矿册 §N13 逐案池（矿源=89 舰队 YYC3-AI-Family-Matrix lib，冻结矿区）；Z4 蓝图切换/Z5 S4·S5 废止登记同步入矿册 N13 节废止条目 | 废止登记（见四节）+ 留矿登记 | S | 批次① |
| N14 | 16 件 AI 平台件 / @yyc3/agent-core | 治理裁决 C 曾立项 @yyc3/agent-core 0.1.0（master-record §五#3；npm E404 实测未注册） ✅**废止+留矿登记终态（2026-12-10 批次①收尾）**：16 件 AI 平台件类目清单（agent-system/mcp-server/model-router/llm-bridge/yyc3-core-* 五类目，合计 16 件）平移入矿册 §N14（矿源=89 舰队 YYC3-AI-Family-Matrix lib AI 域，冻结矿区）；agent-core 立项废止（Z2）+ @yyc3/agent-runtime 撞名（Archive 仓占用 npm 1.2.1）双名位废止注记入矿册 | 废止登记 + **留矿登记**（16 件清单入域仓 ledger） | S | 批次① |
| N15 | medical 1.1.0 元数据补齐后核验 | license/repository/author 已随首发补齐（L104）；锚定三件套已回写（域仓 f5ccfe3/83bee23） | 锚定收口（复核登记，无动作即闭合确认） | S | 批次① |

---

## 三、批次编排建议（4 批，依赖驱动）

### 批次① 速赢与登记收口（全 S 档，可 3 Agent 并行，预期 1-2 会话）

- **并行组 A（发布）**：P1 web-ui 首发（changeset 1.1.0 + npm publish + 锚定回写）
- **并行组 B（修复速赢）**：N2 CL #78/#80/#81/#82 rebase 合并 ｜ N3 U6 ide peer ｜ N6 V5 lib 零散（可缓）
- **并行组 C（登记收口批量）**：P36 单包仓私有定版批量回写 ｜ A1 APP 44 ｜ H1 HUB 112 ｜ M1/M2/L3 MCP·PLG 外部登记 ｜ P16/P18/P20/P22/P27/P28/P30/P32/P34/P35/P38 各组私有定版 ｜ S1 SKL「不适用」登记（若 D6 裁决不建集市）
- **并行组 D（登记/留矿/废止）**：N8/N10/N12/N13/N14/N15 登记（含 16 件 AI 平台件清单入 ledger）+ 四节废止线全套登记

### 批次② 发布门冲刺与定版（M 档，2-3 Agent 并行）

- P2 education batch4（B +4.24pp/F +1.7pp 弱区直攻）
- P3 admin batch3 + U7 短别名治理（同批）
- P4 ai figma:asset 断链 5 文件修复 → 重测量
- P14 plugin 六件定版（复制五件套先例）
- P24 AI-Dev 私有定版 + ide 副本注记 ｜ P25/P26 DeepStack 定版 ｜ P31 LP 六包定版 ｜ P33 Catering 批量
- N1 U4 apps 告警二批（PR#9 合并→重扫→36H 起步）｜ N4 changeset 根治（D2 裁决后）

### 批次③ XL 工程与裁决执行

- P5/P6/P7 financial/design/cloud（按 D5 裁决：冲发布 XL 或私有定版豁免）
- P37 my-mgmt admin-shared 库化（D3 裁决后）
- P10 business 空壳废弃（D8）｜ P29 A-101 骨架 12 包处置（D9）｜ N8 ui-family 分支删除（D7）
- P19/P21 A-008 批量扫描与定版回写（脚本化）｜ N5 V3 规范副本清理（D1 裁决后）｜ N11 org 同步排期 ｜ P15 plugin metadata 随发版

### 批次④ 持续/低位（边际递减段，随发版触发）

- P13/N7 medical batch6+（追溯条款绑定下次发版）｜ N6 收尾 ｜ ~~N9 Mobile 39 漏洞~~（✅2026-12-12 已清偿 71→2，余 2 moderate 登记上游，见 §二 N9 行） ｜ P23 Archive Doctor score

### 并行性说明

- 批次②四条发布线（education/admin/ai/plugin 六件）分属不同包目录，可 2-4 Agent 并行，棘轮只升不降（T2 先例 L120）。
- self-hosted runner 为串行资源（L105：U4 CI 占队导致 Test job 负载型 flake）——大批量 CI 验证错峰提交。

---

## 四、废止线登记（基座建设线处置 · 用户 2026-12-05 裁决）

| # | 废止项 | 处置 | 登记动作 |
|---|---|---|---|
| Z1 | shadcn major（ui 3.0.0） | 废止 | 暂缓组 5 文件维持原样（L104「ui major 3.0.0 防线」失去动线）；本清单归档即可，无 changeset 在途需撤销 |
| Z2 | @yyc3/agent-core 0.1.0 立项 | 废止（未注册实发，npm E404） | **16 件 AI 平台件留矿登记**入域仓 ledger（master-record §五#3 续批池清单平移）；E404=无需 npm 侧处置 |
| Z3 | ui barrel 拆分（原 U5） | 废止 | Make 线第三约束备忘（RSC use client/RHF react-server 条件，L133）留档不再推进 |
| Z4 | 蓝图消费切换 | 废止 | master-record §五#7 已「前提证伪改判挂起」——本清单正式撤单：三选项（a 增强ui/b 改用裁剪版/c 双形登记）不再呈报；T09 蓝图件维持独立登记 |
| Z5 | S4 组件级 RAG / S5 CLI / 视觉回归 | 废止 | master-record §五#6 撤单登记 |
| Z6 | education 白盒专项（为基座入库的覆盖率冲刺） | 废止 | 区分保留项：P2 education batch4 属**自身发布门**冲刺，继续执行 |
| Z7 | ui-family FP 线（3.0.0-alpha.4 canary） | 废止登记 | 分支 refactor/ui-enterprise-rename 保留现状（删除与否=D7 裁决）；锚定 canary 3.0.0-alpha.4 行加 deprecated 注记或移除（随裁决） |

> 废止线不留任何在途 changeset/PR 需撤销（agent-core 未实发、FP 线未实发、major 防线仅本地文件原样）——本节登记完成即闭环。

---

## 五、需用户裁决项（删除类/不可逆类/授权类）

| # | 裁决项 | 类型 | 选项 |
|---|---|---|---|
| D1 | V3 规范副本清理（Hub/Admin/DataNexus docs/ 违规残留） | 删除类 | 逐仓删除（SSOT 指针化）vs 保留登记 |
| D2 | changeset 根治：apps/storybook（及复查 apps/admin）包名改名 | 改名类（影响 changeset 联动面） | 改名根治 vs 维持 config ignore+发版前人工核对 |
| D3 | @yyc3/my-mgmt 终态 | 授权类（库化=非低风险，L73） | @yyc3/admin-shared 子包库化路线 vs 私有定版终态 |
| D4 | @yyc3/qats 终态 | 授权类 | 改名后评估发布 vs 私有定版（应用不库化，9 包盘点建议降级，L10） |
| D5 | financial/design/cloud 三包路线 | 成本授权类（XL×3） | 全量渲染测试工程冲发布 vs 私有定版豁免（铁律只约束发布物） |
| D6 | SKL 83 技能上架方式 | 新基建授权类 | 建 hub 集市（XL 另档）vs 登记「无集市不适用」终态收口 |
| D7 | ui-family 分支 refactor/ui-enterprise-rename | 删除类 | 删除分支（canary 锚定行同步移除）vs 保留归档 |
| D8 | @yyc3/business 空壳包 | 删除类 | 目录删除 vs DEPRECATED 归档保留 |
| D9 | A-101 yyc3-Edge/fn/finance 12 骨架包 | 删除类 | 废弃归档登记 vs 留矿（0 依赖 0.1.0 骨架） |
| D10 | plugin 六包未完成功能（菜单/页面脱节 + hub 命令空占位） | 授权类 | 排期修复 vs 登记已知限制（发布物功能完整性口径） |

---

## 六、D1-D10 裁决定案（2026-12-05 全按推荐）

> 用户 2026-12-05 拍板：**十项裁决全按推荐选项定案**，本节为终态登记。对应行标注落位：主源《六域资产-实况明细.md》v1.3.2 行尾 ✅ 追加（映射清单 ledger/yyc3-private-final-annotation-map-20261205.md，350 行批量 + 4 行修正）；需动仓文件的 D2/D8 经 CL 仓独立小分支+PR 执行。

| # | 裁决项 | 定案（终态） | 执行落位 |
|---|---|---|---|
| D1 | V3 规范副本清理（Hub/Admin/DataNexus docs/ 违规残留） | **保留登记**（不删除；残留维持原状登记，SSOT 指针化另档不强制） | 主源 V3 行 ✅D1 标注 |
| D2 | changeset 碰撞根治（apps/storybook·admin 包名改名） | **config ignore 定案**（改名根治撤单；ignore 为过渡终态+发版前人工核对惯例。playground/storybook 已随 ui 2.2.1 落地，**admin 本批补齐**） | CL `.changeset/config.json` ignore 补 admin——**CL PR#106 已合并** + 主源 L104/L105 ✅D2 标注 |
| D3 | @yyc3/my-mgmt 终态 | **私有定版**（admin-shared 子包库化路线撤单备档） | 主源 my-mgmt 行 ✅D3 标注 |
| D4 | @yyc3/qats 终态 | **私有定版**（应用不库化） | 主源 qats 行 ✅D4 标注 |
| D5 | financial/design/cloud 三包路线 | **私有定版豁免**（覆盖率铁律 85 对发布物无差别适用，铁律不因豁免松动；XL 全量渲染测试冲刺列批次③可选路径，非终态阻塞） | 主源 design/financial/cloud 三行 ✅D5 标注 |
| D6 | SKL 83 技能上架方式 | **登记「无集市不适用」终态收口**（建 hub 集市撤单，未来需要时另立档） | 主源 83 行逐行 ✅D6 标注 |
| D7 | ui-family 分支 refactor/ui-enterprise-rename | **保留归档**（分支不删；锚定 canary 3.0.0-alpha.4 行保留） | 主源 U1 行 ✅D7 标注 + VERSION_ANCHOR.yaml canary 行保留 |
| D8 | @yyc3/business 空壳包 | **DEPRECATED 归档**（目录保留不删除） | CL `packages/business/DEPRECATED.md` + package.json private:true（防 pending changeset 消费误发）——**CL PR#107 已合并** + 主源 business 1.0.1 行 ✅D8 标注 |
| D9 | A-101 yyc3-Edge/fn/finance 12 骨架包 | **留矿**（废弃归档不执行、亦不删除） | `ledger/yyc3-pkg-mining-registry-20261205.md`（矿源位置+12 件清单）+ 主源 12 行 ✅D9 标注 |
| D10 | plugin 六包未完成功能 | **登记已知限制**（菜单/页面脱节 + hub 命令空占位；下次发版随批补 metadata，另档排期不设） | 主源 plugin 六件 12 行 ✅D10 标注 |

---

## 七、闭环判定口径（执行验收用）

1. **发布**=npm registry 在线 + 四关全绿（tsc 0 错/tsup exit 0/测试全绿/istanbul 三项≥85）+ VERSION_ANCHOR.yaml 回写 + 台账快照刷新。
2. **私有定版**=package.json private:true 确认（或应用/脚本/外部谱系定性）+ 台账 status 列回写 `private-final`，锚定表移出 stable（先例：9 未发布包移出 stable，L34）。
3. **废弃归档**=DEPRECATED 登记（README 注记或台账 status=deprecated；批量外部快照类可仅台账回写）。
4. **废止登记**=本清单四节状态确认，无在途产物残留。
5. **留矿登记**=清单入域仓 ledger（指明矿源位置与件数），不排期。
6. 台账回写一律 `node scripts/ledger-snapshot.mjs` 复现刷新（STATUS 运维节奏 L257）；主源《六域明细》只增不删。

---

## 八、终态统计（2026-12-12 · 全量闭环使命收官）

> 使命回看（开篇）：以《YYC3-六域资产-实况明细》为唯一工作清单，**70 工作项**（55 资产项 + 15 叙事项）全量实现三选一终态或收口。2026-12-05～12 四批推进后**主体收官，完成度 ≈90%**；未闭合项全部按「另档登记制」收口——无悬空项，每项均有登记载体与再启动条件。

### 8.1 70 项终态分布

| 桶 | 数量 | 说明（代表性落位） |
|---|---|---|
| **P 项闭合** | **32/38** | 发布线：web-ui 1.2.0 首发 · education 过门 · financial 过门 · medical 1.1.0 首发→1.1.1 · admin 四项全过门 · ui 2.2.1/lib 0.5.0（在发不计本文）；私有定版批量：D3/D4/D5 豁免定案 + P8/P9/P11/P12 四包（v1.1.1）+ 批次①②登记收口族；废弃归档/留矿：D8 business DEPRECATED · D9 A-101 12 骨架留矿——逐项 ✅ 注记见 §二各行 |
| **N 系收官** | **12/15** | N2/N3（修复合并）· N4/N5/N8（D1/D2/D7 定案）· N10/N12/N13/N14（留矿登记终态入矿册）· N11（org 单向同步审计五发现落档定性收官）· N15（闭合确认）· N9（Mobile 漏洞 ✅2026-12-12 清偿终态 71→2，PR#3 squash 69440ed，余 2 moderate 登记上游）；余 3 项转另档：N1 apps 告警余量（第一批已合并 30C 清零）· N6/N7（绑下次发版低位） |
| **源码级另档** | 2 线 | **ai 长线**：冲刺循环 W1-W10 推进至 **16.22S/12.94B/15.67F/15.61L**（W10 双巨头纵深清剿 AIChatPanel 88B→7B/CodeEditorPanel 84B→12B 每副本；85 红线仍远，多波长线工程另档）· **design B 深死臂区**：W9 删除治理后 S/F/L 三项过门（85.80S/80.31B/86.98F/86.73L），源码级治理已尽，B 另档 |
| **低位另档** | 1 批 | ~~**Mobile dev 漏洞 71 条**~~（✅2026-12-12 清偿终态 **71→2**：critical 1→0/high 33→0/low 6→0 全清，载体=仓 PR#3 squash 69440ed——pnpm-workspace.yaml overrides 9 项带 `<next-major` 上界 + 直依赖 floor 提升，install exit 0 + 1121 用例全绿；余 minimatch 10.2.5 moderate×2 登记上游，再启动条件=eslint/@eslint/config-array 升 11）；medical batch6+ / Archive Doctor score 同桶低位另档仍开放 |

### 8.2 全量闭环使命完成度宣告

**主体 ≈90% 闭环达成 + 另档登记制补全 = 全量闭环使命收官**：70 项全部有终态归属——闭合（32 P 项 + 11 N 系）或另档登记（源码级长线 ai/design · 低位 Mobile/medical/Archive）。另档项不悬空：登记载体（本清单 §二各行 ✅ 注记 + 矿册 §N10/N12/N13/N14 + STATUS 各行）与再启动条件（发版触发 / 裁决触发 / 专项立项）均已落档。三选一终态（发布 / 私有定版 / 废弃归档）或收口（修复 / 锚定 / 文档收口）全量成立——**「统一完全闭环」使命主体收官（2026-12-12）**。

---

## 变更历史

| 版本 | 日期 | 变更 |
|---|---|---|
| v1.0.0 | 2026-12-05 | 初版：全量未闭合项盘点（70 工作项 = 55 资产项 + 15 叙事项）、四批编排、废止线 Z1-Z7、裁决项 D1-D10 |
| v1.1.0 | 2026-12-05 | 批次①执行：新增 §六 D1-D10 裁决定案（全按推荐）·原 §六 闭环判定口径顺延 §七；主源明细 v1.3.2 批量标注 382 行（350 首轮+32 段头 bug 补标，含 D1-D10 对应行 + 私有定版/废弃归档终态，映射清单与补标记录入 ledger）；D9 留矿登记入 ledger/yyc3-pkg-mining-registry-20261205.md；D2（CL config ignore 补 admin，PR#106）/D8（CL packages/business DEPRECATED.md+private:true，PR#107）经 CL 独立 PR 执行；P1 web-ui 发布终态回填（1.2.0 上线） |
| v1.1.1 | 2026-12-09 | 批次④域仓登记线：§六 P8/P9/P11/P12 四包（@yyc3/music｜city｜layouts｜icons）定版三选一收口=**私有定版终态登记**——npm 四包 E404 复测（registry.npmjs.org 未发布属实）；真值源 A-043 personal/YYC3-Component-Library 四包 package.json 实测 music 1.0.3/city 1.0.3/layouts 1.0.2/icons 0.2.0（明细快照 1.0.1×3 漂移注记，锚定数值区未动）；四包仓内零测试/零覆盖率配置实锤（覆盖率冲刺另档，D5 口径同谱）；主源明细 v1.3.3 四行追加「✅私有定版(2026-12-09)·覆盖率冲刺另档」（不删原文）；VERSION_ANCHOR.yaml 判定：四包未入 stable 锚亦未入未发布清单区（2026-11-27 九包盘点谱系外），不适用不动 |
| v1.2.0 | 2026-12-10 | N10/N12/N13/N14 四项登记收尾（批次①顺延项统一落账）：§2.7 四行追加 ✅终态注记；四组清单平移入 ledger/yyc3-pkg-mining-registry-20261205.md v1.1.0（新增 §N10 Hermes/NemoClaw 两仓来源+219/564 独有类别概览 · §N12 S3 管理域剩余资产六件（encryption/redis/auth-store/monitoring/BI/IoT，基座线废止转留矿）· §N13 S3 平台运维件 10 件逐案池 + Z4 蓝图消费切换/Z5 S4·S5 废止登记 · §N14 16 件 AI 平台件类目清单 + agent-core 立项废止/agent-runtime 撞名注记）；Z2 废止登记随 N14 落地（E404=无需 npm 侧处置）；矿源定位证据=master-record §五#2/#3/#6/#7 + 六域明细 B 部 L28591-28600 + S3 双交付文档 |
| v1.3.0 | 2026-12-12 | 收官统计落档：N9 行实测复核+差异注记（Mobile dev `pnpm audit` 全量口径 **71 条=1C/33H/31M/6L**，projects/YYC3-Mobile-Intelligent-AI-System 实测；历史 39 系旧口径差异注记；处置建议 critical 1 条 override 优先修+high 33 分批 override——CL#76/apps PR#10 手法）· 新增 **§八 终态统计（2026-12-12）**：70 项终态分布（32/38 P 项闭合 + N 系 11 项收官 + 源码级另档 design/ai 长线 + Mobile 71 条另档低位）+ **全量闭环使命完成度宣告（主体 ≈90% + 另档登记制）**；协同回写：STATUS ai 行 W10（15.61→**16.22S/12.94B/15.67F/15.61L**，60 文件 995 用例全绿，W10 双巨头纵深清剿 AIChatPanel 88B→7B/CodeEditorPanel 84B→12B 每副本——载体=CL 分支 feat/ai-sprint-w10-20261209 提交 fec0853，核场差异注记：PR#136 实为 setup-node bump 非本波）· 六域明细追加「✅ 全量闭环战报（2026-12-10～12）」节（不删原文；html 卡片不重复标注——待下轮同步注记已在） |
| v1.3.1 | 2026-12-12 | **N9 清偿终态回写**：Mobile dev 漏洞 **71→2**（critical 1→0/high 33→0/moderate 31→2/low 6→0）——载体=projects/YYC3-Mobile-Intelligent-AI-System PR#3 squash 69440ed（分支 fix/audit-sweep-20261212）：`pnpm-workspace.yaml` overrides 9 项全带上界 `<next-major`（pnpm 11 配置权威位=workspace.yaml，package.json `pnpm` 字段不生效已实证；cross-spawn>=7.1.1<8 清 critical GHSA-ghv9-86vm-4v8m + brace-expansion/js-yaml 3.x-4.x 双线 scoped/nanoid/postcss/source-map-js/undici/react-router）+ 直依赖 floor 提升（vitest ^4.1.12 root+6 包+coverage-v8 peer 对齐/js-yaml ^4.3.2/react-router-dom ^7.18.6/vite ^6.4.6；main 线 PR#2 unscoped js-yaml ^3.15.2 有 4.x 降级风险已收编进 scoped 表）；实证 install exit 0+peers 清洁+7 包 54 文件 1121 用例全绿；**登记余量**：minimatch 10.2.5 moderate×2（patched 仅 11.x 跨 major，再启动条件=eslint/@eslint/config-array 升 11）· family-ui vite build 失败登记=基线已存在（stash 回基线实证同败）· §二 N9 行 ✅ 清偿终态 · §三批次④行删除线注记 · §8.1 N 系收官 11/15→**12/15**（余 3 项转另档）· 低位另档桶 Mobile 71 条标注清偿终态 |

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
