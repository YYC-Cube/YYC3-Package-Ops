# YYC³ 依赖替换清单——项目仓副本 → npm 正式版（分离运维落地）

> 统计日期：2026-11-21 ｜ 依据：包管理分离运维决策（2026-11-21 定案）  
> 扫描口径：全区 105 仓全部 package.json 中对 @yyc3/* 与 yyc3* 的依赖引用（dependencies/devDependencies/peerDependencies/optionalDependencies）  
> 目标版本：优先取 VERSION_ANCHOR.yaml 锚定值，无锚定取 npm latest（实测）  
> 明细数据：[yyc3-dependency-replacement-manifest-20261121.csv](./yyc3-dependency-replacement-manifest-20261121.csv)

## 一、依赖引用总况

| 指标 | 数值 |
|---|---|
| 依赖引用总数 | 746 |
| 被引用包名 | 83 |
| 引用类型 | workspace 568 · version 86 · file 62 · link 30 |

### 处理动作分布

| 动作 | 引用数 | 说明 |
|---|---|---|
| 内部接线保留 | 528 | 同仓 monorepo 内 workspace 接线，本地可解析；真值源仓发布前按大纲 3.2.2 替换 |
| **P0 断链** | **56** | 跨仓 workspace / 路径断裂 / npm 无包——安装即失败 |
| 版本漂移 | 68 | 引用 npm 已发布包但 spec ≠ 锚定/npm latest |
| 需替换 | 80 | 消费仓 file/link 本地引用 → 替换为 npm 正式版 |
| 版本一致 | 14 | 无需动作 |

## 二、P0 断链清单（56 条，安装即失败）

### 断链类型分布

| 类型 | 数量 |
|---|---|
| 跨仓 workspace（workspace: 跨仓不可解析）且 npm 无包 | 42 |
| 跨仓 workspace 且 npm 有包 | 2 |
| file/link 路径断裂且 npm 无包 | 8 |
| npm 无此包（version 引用） | 4 |

- 🔴 `personal/YYC3-AI-Agent-Archive` → **@yyc3/core** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链：workspace跨仓不可解析 → "^1.4.0"｜文件：`personal/YYC3-AI-Agent-Archive/_archive/mcp-hub-dual-track-code/client/package.json`
- 🔴 `personal/YYC3-AI-Agent-Archive` → **@yyc3/core** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链：workspace跨仓不可解析 → "^1.4.0"｜文件：`personal/YYC3-AI-Agent-Archive/_archive/packages-skills-legacy/package.json`
- 🔴 `personal/YYC3-AI-FAmily-Agent` → **@yyc3/ai-family-kernel** `^2.56.0`（version·n/a）｜P0断链·npm无此包：改为真值源workspace或推动发布｜文件：`personal/YYC3-AI-FAmily-Agent/examples/embedded-kernel/package.json`
- 🔴 `personal/YYC3-DeepStack-Matrix` → **yyc3-sdk** `^1.0.0`（version·n/a）｜P0断链·npm无此包：改为真值源workspace或推动发布｜文件：`personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/apps/yyc3-yyc-platform/package.json`
- 🔴 `personal/YYC3-DeepStack-Matrix` → **@yyc3/core-engine** `file:packages/core-engine`（file·PATH-BROKEN）｜P0路径断裂且npm无包：移除或改名｜文件：`personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/docs/projects/education/package.json`
- 🔴 `personal/YYC3-DeepStack-Matrix` → **@yyc3/five-dimensional-management** `file:packages/five-dimensional-management`（file·PATH-BROKEN）｜P0路径断裂且npm无包：移除或改名｜文件：`personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/docs/projects/education/package.json`
- 🔴 `personal/YYC3-DeepStack-Matrix` → **@yyc3/learning-system** `file:packages/learning-system`（file·PATH-BROKEN）｜P0路径断裂且npm无包：移除或改名｜文件：`personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/docs/projects/education/package.json`
- 🔴 `personal/YYC3-DeepStack-Matrix` → **@yyc3/widget-ui** `file:packages/widget-ui`（file·PATH-BROKEN）｜P0路径断裂且npm无包：移除或改名｜文件：`personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/docs/projects/education/package.json`
- 🔴 `personal/YYC3-DeepStack-Matrix` → **yyc3-sdk** `^1.0.0`（version·n/a）｜P0断链·npm无此包：改为真值源workspace或推动发布｜文件：`personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/docs/projects/yyc-platform/package.json`
- 🔴 `personal/YYC3-DeepStack-Matrix` → **@yyc3/core-engine** `file:packages/core-engine`（file·PATH-BROKEN）｜P0路径断裂且npm无包：移除或改名｜文件：`personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/docs/projects/yyc3-learning/package.json`
- 🔴 `personal/YYC3-DeepStack-Matrix` → **@yyc3/five-dimensional-management** `file:packages/five-dimensional-management`（file·PATH-BROKEN）｜P0路径断裂且npm无包：移除或改名｜文件：`personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/docs/projects/yyc3-learning/package.json`
- 🔴 `personal/YYC3-DeepStack-Matrix` → **@yyc3/learning-system** `file:packages/learning-system`（file·PATH-BROKEN）｜P0路径断裂且npm无包：移除或改名｜文件：`personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/docs/projects/yyc3-learning/package.json`
- 🔴 `personal/YYC3-DeepStack-Matrix` → **@yyc3/widget-ui** `file:packages/widget-ui`（file·PATH-BROKEN）｜P0路径断裂且npm无包：移除或改名｜文件：`personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/docs/projects/yyc3-learning/package.json`
- 🔴 `personal/YYC3-DeepStack-Matrix` → **yyc3-sdk** `^1.0.0`（version·n/a）｜P0断链·npm无此包：改为真值源workspace或推动发布｜文件：`personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/code/02-UI-Applications/cloud-platform/YYC-platform/package.json`
- 🔴 `?/projects/YYC3-Cube-AI-Family-API-Console` → **@yyc3/family-agents** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Cube-AI-Family-API-Console/YYC3-AI-Family-Token-Console/apps/console/package.json`
- 🔴 `?/projects/YYC3-Cube-AI-Family-API-Console` → **@yyc3/family-core** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Cube-AI-Family-API-Console/YYC3-AI-Family-Token-Console/apps/console/package.json`
- 🔴 `?/projects/YYC3-Cube-AI-Family-API-Console` → **@yyc3/family-core** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Cube-AI-Family-API-Console/YYC3-AI-Family-Token-Console/packages/family-agents/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/shell** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/full/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/plugin-ai-family** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/full/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/plugin-monitor** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/full/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/plugin-ops** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/full/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/plugin-ai** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/full/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/plugin-dev** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/full/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/plugin-admin** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/full/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/shell** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/standalone-admin/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/plugin-ai-family** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/standalone-admin/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/shell** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/standalone-ai/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/plugin-ai-family** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/standalone-ai/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/shell** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/standalone-ai-family/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/plugin-ai-family** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/standalone-ai-family/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/shell** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/standalone-dev/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/plugin-ai-family** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/standalone-dev/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/shell** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/standalone-monitor/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/plugin-ai-family** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/standalone-monitor/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/shell** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/standalone-ops/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/plugin-ai-family** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/standalone-ops/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/shell** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/packages/plugin-admin/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/shell** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/packages/plugin-ai/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/shell** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/packages/plugin-ai-family/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/shell** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/packages/plugin-dev/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/shell** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/packages/plugin-dynasty/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/plugin-ai-family** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/packages/plugin-dynasty/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/shell** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/packages/plugin-monitor/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/shell** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/packages/plugin-ops/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/dynasty-core** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/packages/dynasty-bridge/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/family-agents** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/packages/dynasty-bridge/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/family-core** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/packages/dynasty-bridge/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/family-core** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/packages/dynasty-core/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/family-core** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/packages/family-agents/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/family-skills** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/packages/family-agents/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/family-agents** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/packages/family-skills/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/family-core** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/packages/family-skills/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/dynasty-bridge** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/packages/family-ui/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/dynasty-core** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/packages/family-ui/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/family-agents** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/packages/family-ui/package.json`
- 🔴 `?/projects/YYC3-Mobile-Intelligent-AI-System` → **@yyc3/family-core** `workspace:*`（workspace·CROSS-REPO-BROKEN）｜P0跨仓断链且npm无包：改为真值源npm版或推动发布｜文件：`projects/YYC3-Mobile-Intelligent-AI-System/packages/family-ui/package.json`


## 三、已发布但版本落后实例（44 个，收敛时对齐）

| 区域/仓名 | 包名 | 本地版本 | npm latest | 类型 |
|---|---|---|---|---|
| personal/yyc3-ai-agent-archive | @yyc3/agent-runtime | 1.2.0 | 1.2.1 | PKG |
| personal/yyc3-ai-agent-archive | @yyc3/mcp-runtime | 1.5.0 | 1.5.2 | MCP |
| personal/yyc3-ai-agent-archive | @yyc3/skill-gateway | 1.4.0 | 1.4.2 | SKL |
| personal/yyc3-ai-agent-archive | @yyc3/skill-registry | 1.3.0 | 1.3.2 | SKL |
| personal/yyc3-ai-agent-archive | @yyc3/skill-sandbox | 1.0.1 | 1.1.0 | SKL |
| personal/YYC3-AI-Agent-Archive | @yyc3/i18n-react | 0.1.0 | 0.2.0 | PKG |
| personal/YYC3-AI-Intelligent-Calling | @yyc3/ai-hub | 1.4.0 | 1.4.3 | HUB |
| personal/YYC3-AI-Intelligent-Calling | @yyc3/cli | 1.0.0 | 1.2.0 | CLI工具 |
| personal/YYC3-AI-Intelligent-Calling | @yyc3/i18n-core | 2.5.0 | 3.6.0 | PKG |
| personal/YYC3-AI-Intelligent-Calling | @yyc3/mcp-servers | 1.0.0 | 3.0.0 | MCP |
| personal/YYC3-AI-Intelligent-Calling | @yyc3/plugins | 1.4.0 | 1.4.2 | PLG |
| personal/YYC3-AI-Intelligent-Calling | @yyc3/ui | 2.0.0 | 2.0.2 | 组件 |
| personal/YYC3-CloudPivot-Intelli-Matrix-Dev | @yyc3/i18n-core | 2.0.1 | 3.6.0 | PKG |
| personal/YYC3-Component-Library | @yyc3/effects | 1.0.1 | 1.1.0 | 组件 |
| personal/YYC3-Component-Library | @yyc3/theme | 2.2.0 | 1.0.0 | 组件 |
| personal/YYC3-Component-Library | @yyc3/ui | 2.1.0 | 2.0.2 | 组件 |
| personal/YYC3-DataNexus | @yyc3/cli | 1.0.0 | 1.2.0 | CLI工具 |
| personal/YYC3-DataNexus | @yyc3/ui | 2.0.0 | 2.0.2 | 组件 |
| personal/YYC3-DeepStack-Matrix | @yyc3/core | 1.0.1 | 1.5.0 | APP |
| personal/YYC3-DeepStack-Matrix | @yyc3/ai-hub | 1.0.0 | 1.4.3 | HUB |
| personal/YYC3-DeepStack-Matrix | @yyc3/core | 1.0.0 | 1.5.0 | PKG |
| personal/YYC3-DeepStack-Matrix | @yyc3/core | 1.0.0 | 1.5.0 | PKG |
| personal/YYC3-Dynasty | @yyc3/i18n-core | 2.0.1 | 3.6.0 | PKG |
| personal/YYC3-Dynasty-Design-Delivery | @yyc3/i18n-core | 2.0.1 | 3.6.0 | PKG |
| personal/YYC3-Dynasty-Design-Delivery | @yyc3/i18n-react | 0.1.0 | 0.2.0 | PKG |
| personal/YYC3-Family-PAI-Cube | @yyc3/ai-hub | 1.4.2 | 1.4.3 | HUB |
| personal/YYC3-Family-PAI-Cube | @yyc3/cli | 1.1.1 | 1.2.0 | CLI工具 |
| personal/YYC3-Family-PAI-Cube | @yyc3/core | 1.4.0 | 1.5.0 | PKG |
| personal/YYC3-Family-PAI-Cube | @yyc3/effects | 1.0.0 | 1.1.0 | 组件 |
| personal/YYC3-Family-PAI-Cube | @yyc3/i18n-core | 2.4.0 | 3.6.0 | PKG |
| personal/YYC3-Family-PAI-Cube | @yyc3/i18n-react | 0.1.0 | 0.2.0 | PKG |
| personal/YYC3-Financial-Dashboard | @yyc3/i18n-core | 2.0.1 | 3.6.0 | PKG |
| personal/YYC3-Knowledge-Base | @yyc3/core | 1.0.0 | 1.5.0 | PKG |
| personal/YYC3-MusAI | @yyc3/music-ai | 1.0.0 | 2.0.1 | PKG |
| personal/YYC3-MusAI | @yyc3/music-community | 1.0.0 | 2.0.1 | PKG |
| personal/YYC3-MusAI | @yyc3/music-ui | 1.0.0 | 2.0.1 | 组件 |
| personal/YYC3-NemoClaw | @yyc3/i18n-core | 2.4.0 | 3.6.0 | PKG |
| org/YYC3-FAmily-Pai | @yyc3/core | 1.4.0 | 1.5.0 | PKG |
| org/YYC3-FAmily-Pai | @yyc3/i18n-core | 2.4.0 | 3.6.0 | PKG |
| org/YYC3-FAmily-Pai | @yyc3/i18n-react | 0.1.0 | 0.2.0 | PKG |
| org/YYC3-FAmily-Pai | @yyc3/ui | 3.0.0-alpha.4 | 2.0.2 | 组件 |
| org/yyc3-i18n-core | @yyc3/i18n-core | 2.0.1 | 3.6.0 | PKG |
| projects/projects | @yyc3/i18n-core | 2.0.1 | 3.6.0 | PKG |
| projects/projects | @yyc3/i18n-core | 2.0.1 | 3.6.0 | PKG |


## 四、消费仓替换清单（23 仓 197 条，按仓分组）

> 动作列含义：`版本漂移` = 更新 spec 至锚定/npm 版；`替换` = file/link 本地引用改 npm 正式版；`P0` = 见第二节。

### personal 区

#### YYC3-DeepStack-Matrix（60 条）

- 🔵 `personal/YYC3-DeepStack-Matrix/apps/app-mp-artist/package.json` dependencies：**@yyc3/leisure-core** `file:../../packages/leisure-core` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/apps/education/package.json` dependencies：**@yyc3/core-engine** `file:packages/core-engine` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/apps/education/package.json` dependencies：**@yyc3/five-dimensional-management** `file:packages/five-dimensional-management` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/apps/education/package.json` dependencies：**@yyc3/learning-system** `file:packages/learning-system` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/apps/education/package.json` dependencies：**@yyc3/widget-ui** `file:packages/widget-ui` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/apps/education/packages/autonomous-engine/package.json` dependencies：**@yyc3/core-engine** `file:../core-engine` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/apps/education/packages/autonomous-engine/package.json` dependencies：**@yyc3/model-adapter** `file:../model-adapter` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/apps/education/packages/widget-ui/package.json` dependencies：**@yyc3/autonomous-engine** `file:../autonomous-engine` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/apps/education/packages/widget-ui/package.json` dependencies：**@yyc3/core-engine** `file:../core-engine` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/apps/education/services/ai-engine/package.json` dependencies：**@yyc3/core-engine** `file:../../packages/core-engine` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/apps/education/services/data-service/package.json` dependencies：**@yyc3/core-engine** `file:../../packages/core-engine` → 本地引用·消费仓替换 → "^"
- 🟡 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/apps/yyc3-ai-family-pi/packages/family-ui/package.json` peerDependencies：**@yyc3/core** `>=1.0.0` → 版本漂移：>=1.0.0 → "^1.4.0"
- 🟡 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/apps/yyc3-wz/yyc3-medical/frontend/package.json` dependencies：**@yyc3/core** `^1.0.0` → 版本漂移：^1.0.0 → "^1.4.0"
- 🔴 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/apps/yyc3-yyc-platform/package.json` dependencies：**yyc3-sdk** `^1.0.0` → P0断链·npm无此包：改为真值源workspace或推动发布
- 🔴 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/docs/projects/education/package.json` dependencies：**@yyc3/core-engine** `file:packages/core-engine` → P0路径断裂且npm无包：移除或改名
- 🔴 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/docs/projects/education/package.json` dependencies：**@yyc3/five-dimensional-management** `file:packages/five-dimensional-management` → P0路径断裂且npm无包：移除或改名
- 🔴 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/docs/projects/education/package.json` dependencies：**@yyc3/learning-system** `file:packages/learning-system` → P0路径断裂且npm无包：移除或改名
- 🔴 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/docs/projects/education/package.json` dependencies：**@yyc3/widget-ui** `file:packages/widget-ui` → P0路径断裂且npm无包：移除或改名
- 🔴 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/docs/projects/yyc-platform/package.json` dependencies：**yyc3-sdk** `^1.0.0` → P0断链·npm无此包：改为真值源workspace或推动发布
- 🔴 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/docs/projects/yyc3-learning/package.json` dependencies：**@yyc3/core-engine** `file:packages/core-engine` → P0路径断裂且npm无包：移除或改名
- 🔴 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/docs/projects/yyc3-learning/package.json` dependencies：**@yyc3/five-dimensional-management** `file:packages/five-dimensional-management` → P0路径断裂且npm无包：移除或改名
- 🔴 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/docs/projects/yyc3-learning/package.json` dependencies：**@yyc3/learning-system** `file:packages/learning-system` → P0路径断裂且npm无包：移除或改名
- 🔴 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/docs/projects/yyc3-learning/package.json` dependencies：**@yyc3/widget-ui** `file:packages/widget-ui` → P0路径断裂且npm无包：移除或改名
- 🔵 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/packages/yyc3-learning/package.json` dependencies：**@yyc3/core-engine** `file:packages/core-engine` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/packages/yyc3-learning/package.json` dependencies：**@yyc3/five-dimensional-management** `file:packages/five-dimensional-management` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/packages/yyc3-learning/package.json` dependencies：**@yyc3/learning-system** `file:packages/learning-system` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/packages/yyc3-learning/package.json` dependencies：**@yyc3/widget-ui** `file:packages/widget-ui` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/packages/yyc3-learning/packages/autonomous-engine/package.json` dependencies：**@yyc3/core-engine** `file:../core-engine` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/packages/yyc3-learning/packages/autonomous-engine/package.json` dependencies：**@yyc3/model-adapter** `file:../model-adapter` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/packages/yyc3-learning/packages/widget-ui/package.json` dependencies：**@yyc3/autonomous-engine** `file:../autonomous-engine` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/packages/yyc3-learning/packages/widget-ui/package.json` dependencies：**@yyc3/core-engine** `file:../core-engine` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/packages/yyc3-learning/services/ai-engine/package.json` dependencies：**@yyc3/core-engine** `file:../../packages/core-engine` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/packages/yyc3-learning/services/data-service/package.json` dependencies：**@yyc3/core-engine** `file:../../packages/core-engine` → 本地引用·消费仓替换 → "^"
- 🟡 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T01-ai-intelligent-center/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T02-admin-dashboard/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T03-landing-page/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T04-ai-medical/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T05-learning-platform/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T06-smart-city/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T07-3d-portal/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T08-crm-system/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T09-data-dashboard/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T10-ai-code-ide/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T11-financial-quant/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T12-music-player/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T13-devops-monitor/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T14-saas-platform/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T15-ai-call-center/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T16-knowledge-wiki/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T17-ecommerce-shop/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T18-portfolio/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T19-table-converter/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/T20-forum-community/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/blueprints/_shared/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/code/01-Core/YYC3-Auraflow/package.json` dependencies：**@yyc3/i18n-core** `^2.4.0` → 版本漂移：^2.4.0 → "^3.5.0"
- 🔴 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/code/02-UI-Applications/cloud-platform/YYC-platform/package.json` dependencies：**yyc3-sdk** `^1.0.0` → P0断链·npm无此包：改为真值源workspace或推动发布
- 🔵 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/code/02-UI-Applications/education-learning/yyc3-learning-platform/package.json` dependencies：**@yyc3/core-engine** `file:packages/core-engine` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/code/02-UI-Applications/education-learning/yyc3-learning-platform/package.json` dependencies：**@yyc3/five-dimensional-management** `file:packages/five-dimensional-management` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/code/02-UI-Applications/education-learning/yyc3-learning-platform/package.json` dependencies：**@yyc3/learning-system** `file:packages/learning-system` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-DeepStack-Matrix/docs/yyc3-ui-mono/templates/code/02-UI-Applications/education-learning/yyc3-learning-platform/package.json` dependencies：**@yyc3/widget-ui** `file:packages/widget-ui` → 本地引用·消费仓替换 → "^"

#### YYC3-CloudPivot-Intelli-Matrix-apps（30 条）

- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-admin/package.json` dependencies：**@yyc3/shared** `link:../../packages/shared` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-admin/package.json` dependencies：**@yyc3/database** `link:../../packages/database` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-admin/package.json` dependencies：**@yyc3/ui** `link:../../packages/ui` → 本地引用·消费仓替换 → "^2.2.0-canary.1"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-ai-assistant/package.json` dependencies：**@yyc3/shared** `link:../../packages/shared` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-ai-assistant/package.json` dependencies：**@yyc3/database** `link:../../packages/database` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-ai-assistant/package.json` dependencies：**@yyc3/ui** `link:../../packages/ui` → 本地引用·消费仓替换 → "^2.2.0-canary.1"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-ai-family/package.json` dependencies：**@yyc3/shared** `link:../../packages/shared` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-ai-family/package.json` dependencies：**@yyc3/database** `link:../../packages/database` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-ai-family/package.json` dependencies：**@yyc3/ui** `link:../../packages/ui` → 本地引用·消费仓替换 → "^2.2.0-canary.1"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-comic-drama/package.json` dependencies：**@yyc3/shared** `link:../../packages/shared` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-comic-drama/package.json` dependencies：**@yyc3/database** `link:../../packages/database` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-comic-drama/package.json` dependencies：**@yyc3/ui** `link:../../packages/ui` → 本地引用·消费仓替换 → "^2.2.0-canary.1"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-dev/package.json` dependencies：**@yyc3/shared** `link:../../packages/shared` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-dev/package.json` dependencies：**@yyc3/database** `link:../../packages/database` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-dev/package.json` dependencies：**@yyc3/ui** `link:../../packages/ui` → 本地引用·消费仓替换 → "^2.2.0-canary.1"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-digital-human/package.json` dependencies：**@yyc3/shared** `link:../../packages/shared` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-digital-human/package.json` dependencies：**@yyc3/database** `link:../../packages/database` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-digital-human/package.json` dependencies：**@yyc3/ui** `link:../../packages/ui` → 本地引用·消费仓替换 → "^2.2.0-canary.1"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-gateway/package.json` dependencies：**@yyc3/shared** `link:../../packages/shared` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-gateway/package.json` dependencies：**@yyc3/database** `link:../../packages/database` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-gateway/package.json` dependencies：**@yyc3/ui** `link:../../packages/ui` → 本地引用·消费仓替换 → "^2.2.0-canary.1"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-monitor/package.json` dependencies：**@yyc3/shared** `link:../../packages/shared` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-monitor/package.json` dependencies：**@yyc3/database** `link:../../packages/database` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-monitor/package.json` dependencies：**@yyc3/ui** `link:../../packages/ui` → 本地引用·消费仓替换 → "^2.2.0-canary.1"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-music/package.json` dependencies：**@yyc3/shared** `link:../../packages/shared` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-music/package.json` dependencies：**@yyc3/database** `link:../../packages/database` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-music/package.json` dependencies：**@yyc3/ui** `link:../../packages/ui` → 本地引用·消费仓替换 → "^2.2.0-canary.1"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-ops/package.json` dependencies：**@yyc3/shared** `link:../../packages/shared` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-ops/package.json` dependencies：**@yyc3/database** `link:../../packages/database` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-apps/apps/yyc3-ops/package.json` dependencies：**@yyc3/ui** `link:../../packages/ui` → 本地引用·消费仓替换 → "^2.2.0-canary.1"

#### YYC3-Learning-Platform（10 条）

- 🔵 `personal/YYC3-Learning-Platform/package.json` dependencies：**@yyc3/core-engine** `file:packages/core-engine` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-Learning-Platform/package.json` dependencies：**@yyc3/five-dimensional-management** `file:packages/five-dimensional-management` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-Learning-Platform/package.json` dependencies：**@yyc3/learning-system** `file:packages/learning-system` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-Learning-Platform/package.json` dependencies：**@yyc3/widget-ui** `file:packages/widget-ui` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-Learning-Platform/packages/autonomous-engine/package.json` dependencies：**@yyc3/core-engine** `file:../core-engine` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-Learning-Platform/packages/autonomous-engine/package.json` dependencies：**@yyc3/model-adapter** `file:../model-adapter` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-Learning-Platform/packages/widget-ui/package.json` dependencies：**@yyc3/autonomous-engine** `file:../autonomous-engine` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-Learning-Platform/packages/widget-ui/package.json` dependencies：**@yyc3/core-engine** `file:../core-engine` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-Learning-Platform/services/ai-engine/package.json` dependencies：**@yyc3/core-engine** `file:../../packages/core-engine` → 本地引用·消费仓替换 → "^"
- 🔵 `personal/YYC3-Learning-Platform/services/data-service/package.json` dependencies：**@yyc3/core-engine** `file:../../packages/core-engine` → 本地引用·消费仓替换 → "^"

#### YYC3-AI-Intelligent-Calling（8 条）

- 🟡 `personal/YYC3-AI-Intelligent-Calling/docs/packages/ai-hub/package.json` dependencies：**@yyc3/core** `^1.5.0` → 版本漂移：^1.5.0 → "^1.4.0"
- 🔵 `personal/YYC3-AI-Intelligent-Calling/docs/packages/i18n-core/examples/vite-react-zh-cn/package.json` dependencies：**@yyc3/i18n-core** `file:..` → 本地引用·消费仓替换 → "^3.5.0"
- 🔵 `personal/YYC3-AI-Intelligent-Calling/package.json` dependencies：**@yyc3/ai-hub** `file:docs/packages/ai-hub` → 本地引用·消费仓替换 → "^1.4.3"
- 🔵 `personal/YYC3-AI-Intelligent-Calling/package.json` dependencies：**@yyc3/core** `file:docs/packages/core` → 本地引用·消费仓替换 → "^1.4.0"
- 🟡 `personal/YYC3-AI-Intelligent-Calling/package.json` dependencies：**@yyc3/i18n-core** `2.4.0` → 版本漂移：2.4.0 → "^3.5.0"
- 🟡 `personal/YYC3-AI-Intelligent-Calling/package.json` dependencies：**@yyc3/mcp-servers** `1.0.0` → 版本漂移：1.0.0 → "^3.0.0"
- 🔵 `personal/YYC3-AI-Intelligent-Calling/package.json` dependencies：**@yyc3/plugins** `file:docs/packages/plugins` → 本地引用·消费仓替换 → "^1.4.2"
- 🔵 `personal/YYC3-AI-Intelligent-Calling/package.json` dependencies：**@yyc3/ui** `file:docs/packages/ui` → 本地引用·消费仓替换 → "^2.2.0-canary.1"

#### YYC3-Dynasty-Design-Delivery（4 条）

- 🔵 `personal/YYC3-Dynasty-Design-Delivery/docs/YYC3-AI-Dev/i18n/packages/i18n-core/examples/vite-react-zh-cn/package.json` dependencies：**@yyc3/i18n-core** `file:..` → 本地引用·消费仓替换 → "^3.5.0"
- 🟡 `personal/YYC3-Dynasty-Design-Delivery/package.json` dependencies：**@yyc3/i18n-core** `^3.0.2` → 版本漂移：^3.0.2 → "^3.5.0"
- 🔵 `personal/YYC3-Dynasty-Design-Delivery/package.json` dependencies：**@yyc3/i18n-react** `file:./vendor/@yyc3/i18n-react` → 本地引用·消费仓替换 → "^0.2.0"
- 🟡 `personal/YYC3-Dynasty-Design-Delivery/vendor/@yyc3/i18n-react/package.json` peerDependencies：**@yyc3/i18n-core** `>=2.4.0` → 版本漂移：>=2.4.0 → "^3.5.0"

#### YYC3-AI-Agent-Archive（3 条）

- 🔴 `personal/YYC3-AI-Agent-Archive/_archive/mcp-hub-dual-track-code/client/package.json` dependencies：**@yyc3/core** `workspace:*` → P0跨仓断链：workspace跨仓不可解析 → "^1.4.0"
- 🔴 `personal/YYC3-AI-Agent-Archive/_archive/packages-skills-legacy/package.json` dependencies：**@yyc3/core** `workspace:*` → P0跨仓断链：workspace跨仓不可解析 → "^1.4.0"
- 🟡 `personal/YYC3-AI-Agent-Archive/packages/yyc3-i18n/packages/i18n-react/package.json` peerDependencies：**@yyc3/i18n-core** `>=2.4.0` → 版本漂移：>=2.4.0 → "^3.5.0"

#### YYC3-AI-FAmily-Agent（2 条）

- 🔴 `personal/YYC3-AI-FAmily-Agent/examples/embedded-kernel/package.json` dependencies：**@yyc3/ai-family-kernel** `^2.56.0` → P0断链·npm无此包：改为真值源workspace或推动发布
- 🟡 `personal/YYC3-AI-FAmily-Agent/examples/family-app-template/package.json` dependencies：**@yyc3/ai-family-agent** `^2.56.0` → 版本漂移：^2.56.0 → "^2.57.0"

#### YYC3-CloudPivot-Intelli-Matrix-Dev（2 条）

- 🟡 `personal/YYC3-CloudPivot-Intelli-Matrix-Dev/docs/packages/ai-assistant/package.json` peerDependencies：**@yyc3/i18n-core** `^2.4.0` → 版本漂移：^2.4.0 → "^3.5.0"
- 🔵 `personal/YYC3-CloudPivot-Intelli-Matrix-Dev/i18n/packages/i18n-core/examples/vite-react-zh-cn/package.json` dependencies：**@yyc3/i18n-core** `file:..` → 本地引用·消费仓替换 → "^3.5.0"

#### YYC3-NemoClaw（2 条）

- 🔵 `personal/YYC3-NemoClaw/package.json` dependencies：**@yyc3/i18n-core** `file:./packages/i18n-core` → 本地引用·消费仓替换 → "^3.5.0"
- 🔵 `personal/YYC3-NemoClaw/packages/i18n-core/examples/vite-react-zh-cn/package.json` dependencies：**@yyc3/i18n-core** `file:..` → 本地引用·消费仓替换 → "^3.5.0"

#### YYC3-i18n-Core（2 条）

- 🟡 `personal/YYC3-i18n-Core/packages/i18n-dashboard/package.json` peerDependencies：**@yyc3/i18n-core** `>=3.4.1` → 版本漂移：>=3.4.1 → "^3.5.0"
- 🟡 `personal/YYC3-i18n-Core/packages/i18n-react/package.json` peerDependencies：**@yyc3/i18n-core** `>=3.1.0` → 版本漂移：>=3.1.0 → "^3.5.0"

#### YYC3-AI-Aisistant（1 条）

- 🟡 `personal/YYC3-AI-Aisistant/package.json` dependencies：**@yyc3/i18n-core** `^2.4.0` → 版本漂移：^2.4.0 → "^3.5.0"

#### YYC3-AI-Family-Agent-HUB（1 条）

- 🟡 `personal/YYC3-AI-Family-Agent-HUB/package.json` dependencies：**@yyc3/i18n-core** `^3.6.0` → 版本漂移：^3.6.0 → "^3.5.0"

#### YYC3-Administration（1 条）

- 🟡 `personal/YYC3-Administration/package.json` dependencies：**@yyc3/i18n-core** `^3.0.0` → 版本漂移：^3.0.0 → "^3.5.0"

#### YYC3-Agent-Builder（1 条）

- 🟡 `personal/YYC3-Agent-Builder/package.json` dependencies：**@yyc3/i18n-core** `^2.4.0` → 版本漂移：^2.4.0 → "^3.5.0"

#### YYC3-Auraflow（1 条）

- 🟡 `personal/YYC3-Auraflow/package.json` dependencies：**@yyc3/i18n-core** `^2.4.0` → 版本漂移：^2.4.0 → "^3.5.0"

#### YYC3-Brain-Compute-System（1 条）

- 🟡 `personal/YYC3-Brain-Compute-System/package.json` dependencies：**@yyc3/i18n-core** `^2.4.0` → 版本漂移：^2.4.0 → "^3.5.0"

#### YYC3-CloudPivot-Matrix-Ops（1 条）

- 🟡 `personal/YYC3-CloudPivot-Matrix-Ops/package.json` dependencies：**@yyc3/i18n-core** `^3.6.0` → 版本漂移：^3.6.0 → "^3.5.0"

#### YYC3-DataNexus（1 条）

- 🔵 `personal/YYC3-DataNexus/package.json` dependencies：**@yyc3/ui** `file:./package-ui` → 本地引用·消费仓替换 → "^2.2.0-canary.1"

#### YYC3-Dynasty（1 条）

- 🔵 `personal/YYC3-Dynasty/docs/YYC3-AI-Dev/i18n/packages/i18n-core/examples/vite-react-zh-cn/package.json` dependencies：**@yyc3/i18n-core** `file:..` → 本地引用·消费仓替换 → "^3.5.0"

#### YYC3-Family-PAI-Cube（1 条）

- 🟡 `personal/YYC3-Family-PAI-Cube/packages/i18n-react/package.json` peerDependencies：**@yyc3/i18n-core** `>=2.4.0` → 版本漂移：>=2.4.0 → "^3.5.0"

#### YYC3-Hermes-Agent（1 条）

- 🟡 `personal/YYC3-Hermes-Agent/web/package.json` dependencies：**@yyc3/i18n-core** `3.0.2` → 版本漂移：3.0.2 → "^3.5.0"

#### YYC3-Intelligent-Hub-System（1 条）

- 🟡 `personal/YYC3-Intelligent-Hub-System/package.json` dependencies：**@yyc3/i18n-core** `3.0.2` → 版本漂移：3.0.2 → "^3.5.0"

#### YYC3-Pai（1 条）

- 🟡 `personal/YYC3-Pai/dashboard/package.json` dependencies：**@yyc3/i18n-core** `^3.0.2` → 版本漂移：^3.0.2 → "^3.5.0"

### org 区

#### YYC3-FAmily-Pai（23 条）

- 🟡 `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T01-ai-intelligent-center/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T02-admin-dashboard/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T03-landing-page/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T04-ai-medical/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T05-learning-platform/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T06-smart-city/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T07-3d-portal/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T08-crm-system/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T09-data-dashboard/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T10-ai-code-ide/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T11-financial-quant/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T12-music-player/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T13-devops-monitor/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T14-saas-platform/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T15-ai-call-center/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T16-knowledge-wiki/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T17-ecommerce-shop/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T18-portfolio/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T19-table-converter/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/T20-forum-community/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🟡 `org/YYC3-FAmily-Pai/packages/cli/templates/blueprints/_shared/package.json` dependencies：**@yyc3/ui** `^2.0.2` → 版本漂移：^2.0.2 → "^2.2.0-canary.1"
- 🔵 `org/YYC3-FAmily-Pai/packages/i18n-core/examples/vite-react-zh-cn/package.json` dependencies：**@yyc3/i18n-core** `file:..` → 本地引用·消费仓替换 → "^3.5.0"
- 🟡 `org/YYC3-FAmily-Pai/packages/i18n-react/package.json` peerDependencies：**@yyc3/i18n-core** `>=2.4.0` → 版本漂移：>=2.4.0 → "^3.5.0"

### projects 区

#### projects（41 条）

- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/full/package.json` dependencies：**@yyc3/shell** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/full/package.json` dependencies：**@yyc3/plugin-ai-family** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/full/package.json` dependencies：**@yyc3/plugin-monitor** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/full/package.json` dependencies：**@yyc3/plugin-ops** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/full/package.json` dependencies：**@yyc3/plugin-ai** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/full/package.json` dependencies：**@yyc3/plugin-dev** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/full/package.json` dependencies：**@yyc3/plugin-admin** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/standalone-admin/package.json` dependencies：**@yyc3/shell** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/standalone-admin/package.json` dependencies：**@yyc3/plugin-ai-family** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/standalone-ai/package.json` dependencies：**@yyc3/shell** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/standalone-ai/package.json` dependencies：**@yyc3/plugin-ai-family** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/standalone-ai-family/package.json` dependencies：**@yyc3/shell** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/standalone-ai-family/package.json` dependencies：**@yyc3/plugin-ai-family** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/standalone-dev/package.json` dependencies：**@yyc3/shell** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/standalone-dev/package.json` dependencies：**@yyc3/plugin-ai-family** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/standalone-monitor/package.json` dependencies：**@yyc3/shell** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/standalone-monitor/package.json` dependencies：**@yyc3/plugin-ai-family** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/standalone-ops/package.json` dependencies：**@yyc3/shell** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/apps/standalone-ops/package.json` dependencies：**@yyc3/plugin-ai-family** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔵 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/i18n/packages/i18n-core/examples/vite-react-zh-cn/package.json` dependencies：**@yyc3/i18n-core** `file:..` → 本地引用·消费仓替换 → "^3.5.0"
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/packages/plugin-admin/package.json` peerDependencies：**@yyc3/shell** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/packages/plugin-ai/package.json` peerDependencies：**@yyc3/shell** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/packages/plugin-ai-family/package.json` peerDependencies：**@yyc3/shell** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/packages/plugin-dev/package.json` peerDependencies：**@yyc3/shell** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/packages/plugin-dynasty/package.json` peerDependencies：**@yyc3/shell** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/packages/plugin-dynasty/package.json` peerDependencies：**@yyc3/plugin-ai-family** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/packages/plugin-monitor/package.json` peerDependencies：**@yyc3/shell** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/docs/AI-Dev/packages/plugin-ops/package.json` peerDependencies：**@yyc3/shell** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔵 `projects/YYC3-Mobile-Intelligent-AI-System/docs/i18n/packages/i18n-core/examples/vite-react-zh-cn/package.json` dependencies：**@yyc3/i18n-core** `file:..` → 本地引用·消费仓替换 → "^3.5.0"
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/packages/dynasty-bridge/package.json` dependencies：**@yyc3/dynasty-core** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/packages/dynasty-bridge/package.json` dependencies：**@yyc3/family-agents** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/packages/dynasty-bridge/package.json` dependencies：**@yyc3/family-core** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/packages/dynasty-core/package.json` dependencies：**@yyc3/family-core** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/packages/family-agents/package.json` dependencies：**@yyc3/family-core** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/packages/family-agents/package.json` devDependencies：**@yyc3/family-skills** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/packages/family-skills/package.json` dependencies：**@yyc3/family-agents** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/packages/family-skills/package.json` dependencies：**@yyc3/family-core** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/packages/family-ui/package.json` dependencies：**@yyc3/dynasty-bridge** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/packages/family-ui/package.json` dependencies：**@yyc3/dynasty-core** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/packages/family-ui/package.json` dependencies：**@yyc3/family-agents** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Mobile-Intelligent-AI-System/packages/family-ui/package.json` dependencies：**@yyc3/family-core** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布

#### projects（3 条）

- 🔴 `projects/YYC3-Cube-AI-Family-API-Console/YYC3-AI-Family-Token-Console/apps/console/package.json` dependencies：**@yyc3/family-agents** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Cube-AI-Family-API-Console/YYC3-AI-Family-Token-Console/apps/console/package.json` dependencies：**@yyc3/family-core** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布
- 🔴 `projects/YYC3-Cube-AI-Family-API-Console/YYC3-AI-Family-Token-Console/packages/family-agents/package.json` peerDependencies：**@yyc3/family-core** `workspace:*` → P0跨仓断链且npm无包：改为真值源npm版或推动发布



## 五、执行顺序建议（结合分离运维决策）

1. **P0 断链（56 条）先行**：安装即失败，按 CSV 逐条修复——npm 有包的替换为 npm 版；npm 无包的（42+12 条）指向对应真值源仓推动发布或移除引用。
2. **消费仓替换（80 条 file/link + 68 条漂移）**：集中在 YYC3-DeepStack-Matrix（60）、projects/YYC3-Mobile-Intelligent-AI-System（41）、YYC3-CloudPivot-Intelli-Matrix-apps（30）、org/YYC3-FAmily-Pai（23）、YYC3-Learning-Platform（10）。
3. **真值源仓内部接线（528 条）保留**：monorepo 开发期合法；由包管理域在发布流水线中统一执行"workspace → npm 版"替换（大纲 3.2.2）。
4. **44 个版本落后实例**：真值源仓按 SemVer 发布新版对齐 npm，镜像仓副本直接作废引用 npm 正式版。
5. 每批替换走分支 + PR，替换后跑 `pnpm install --frozen-lockfile` 验证可解析。

---

关联：[[yyc3-package-centralized-ops-decision]] [[yyc3-package-duplicate-scan-20261111]] [[yyc-cube-ecosystem-overview]]
