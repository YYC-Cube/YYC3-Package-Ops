<div align="center">

<img src="public/yyc3-family.png" alt="YYC³ Family" width="720">

# YYC3-Package-Ops — YYC³ 包管理域

**_YYC³_**（YanYuCloudCube™ · 注册商标）｜ 言启象限 | 语枢未来
***Words Initiate Quadrants, Language Serves as Core for the Future***
万象归元于云枢 | 深栈智启新纪元
***All things converge in the cloud pivot; Deep stacks ignite a new era of intelligence***

[![Release Packages](https://img.shields.io/badge/npm_%E4%B8%8A%E7%BA%BF-30%2B%E5%8C%85%E6%AC%A1-8b5cf6?style=for-the-badge&logo=npm)](https://www.npmjs.com/org/yyc3)
[![DeepStack Scope](https://img.shields.io/badge/%40yyc3--deepstack-%E5%9B%9B%E4%BB%B6%E5%A5%97%200.1.0-06b6d4?style=for-the-badge&logo=npm)](https://www.npmjs.com/org/yyc3-deepstack)
[![覆盖率铁律](https://img.shields.io/badge/%E9%93%81%E5%BE%8B-%E5%85%AB%E7%BA%BF%E5%9B%9B%E9%A1%B9%E8%BE%BE%E6%A0%87-22c55e?style=for-the-badge&logo=vitest)](docs/STATUS-20261126.md)
[![Version Anchor](https://img.shields.io/badge/%E9%94%9A%E5%AE%9A-VERSION__ANCHOR.yaml-f59e0b?style=for-the-badge&logo=yaml)](VERSION_ANCHOR.yaml)
[![标规](https://img.shields.io/badge/%E6%A0%87%E8%A7%84-v1.0.3-ec4899?style=for-the-badge&logo=markdown)](docs/YYC3-团队通用-标规文档/YYC3-团队通用-包资产运维治理标规.md)
[![Runner](https://img.shields.io/badge/self--hosted-yyc3--22%20M4%20Max-0ea5e9?style=for-the-badge&logo=githubactions)](docs/STATUS-20261126.md)

**双 scope 家族谱系** ｜ [![Family](https://img.shields.io/badge/%40yyc3-*--Family%E8%A1%80%E7%BB%9F-8b5cf6?style=flat-square)](https://www.npmjs.com/org/yyc3) [![DeepStack](https://img.shields.io/badge/%40yyc3--deepstack-*--DeepStack%E8%A1%80%E7%BB%9F-06b6d4?style=flat-square)](https://www.npmjs.com/org/yyc3-deepstack)

**[📖 治理台账展示页（ECS 站点）](https://package.yanyucloudcube.cn/)** · [📊 治理现状 STATUS](docs/STATUS-20261126.md) · [⚓ 版本锚定](VERSION_ANCHOR.yaml)

</div>

---

> 生效日期：2026-11-23 ｜ 决策依据：包管理分离运维（2026-11-21 定案）
> 本仓 = 全矩阵自有包（`@yyc3/*` 与 `yyc3*` 命名空间 + `@yyc3-deepstack/*` 血统）的**唯一台账、版本锚定与发布治理域**。

## 📌 治理现状快照（STATUS）

**[docs/STATUS-20261126.md](docs/STATUS-20261126.md)** — 治理现状全量数字、npm 发布目录、版本锚定态、各真值源包文件架构（13 包组精确树见 [ledger/pkg-architecture-20261126.md](ledger/pkg-architecture-20261126.md)）、后续规划与文档索引。
**[docs/YYC3-六域资产-实况明细.md](docs/YYC3-六域资产-实况明细.md)** — 六域资产实况（PKG/APP/SKL/HUB/MCP/PLG）+ **[治理战役总账与后续任务规划（T/U/V 三组）](docs/YYC3-六域资产-实况明细.md#-后续任务规划2026-11-29-拟定--全量未执行项收纳--移动端可视)**。

## 一、职责（分离运维决策的落地载体）

1. **台账唯一维护方**：全量包台账（仓×包×发布状态）在本仓 `ledger/` 维护与快照；**项目仓不再自行登记、不再同步包管理**。
2. **版本锚定唯一真值**：`VERSION_ANCHOR.yaml` 是全矩阵依赖版本唯一锚定文件（stable/canary/双 scope 三通道），项目仓只消费锚定版本。
3. **发布流水线治理**：真值源仓发布走「四关（类型/构建/协议/测试+覆盖率 85%）→ 版本锚定更新 → 发布 → 台账登记」；**消费侧复验强制**（干净目录 npm i + 导入冒烟——标规 v1.0.3 §5.3）。
4. **收敛治理**：同名包真值源收敛、副本废弃标记、断链修复计划均在 `plans/` 跟踪。

## 二、目录结构（文档架构）

```
YYC3-Package-Ops/
├── README.md                 # 本章程（顶图+徽章+图标矩阵+架构）
├── VERSION_ANCHOR.yaml       # 版本锚定（唯一真值；YYC-Cube 根目录有符号链接保持兼容）
├── index.html                # 治理台账展示页（ECS 站点 package.yanyucloudcube.cn）
├── public/                   # Pages 静态资产
│   ├── yyc3-family.png       #   家族顶图
│   ├── yyc3-icons/           #   平台图标矩阵（android/ios/macos/tvos/watchos/windows）
│   └── CNAME                 #   package.yyc3.vip
├── docs/                     # 文档区（治理文档统一归档）
│   ├── STATUS-20261126.md            # 治理现状与规划（滚动更新）
│   ├── YYC3-六域资产-实况明细.md/.html # 六域资产台账（+Pages 同源展示页）
│   ├── YYC3-团队通用-标规文档/          # 团队标规（SSOT 镜像·含包资产治理标规 v1.0.3）
│   ├── YYC3-团队通用-社区规范/          # 社区规范
│   ├── YYC3-HTML-设计指导文档.md        # YYC³ HTML 设计系统 v2.1（Pages 风格依据）
│   └── YYC3-HTML-多维组合玩法.md        # HTML 组件组合玩法
├── ledger/                   # 台账快照库（CSV + MD，按日期归档）
│   ├── data/                 # 机读快照数据（JSON，供对比/回归）
│   └── yyc3-package-ledger-<date>.*     # 快照归档
├── plans/                    # 修复/发布计划与裁决报告归档
└── scripts/                  # 工具链（ledger-snapshot.mjs 等）
```

## 三、台账口径（维护规则，不可变）

1. **包实例 ≠ 唯一包**：docs/模板副本、镜像仓副本均按实例计入，重复项全部统计不省略。
2. **发布状态为实测值**：非私有包逐名查询 npm registry；`private:true` 一律标"私有未发布"；非 ASCII 名标"名称非法"。
3. **版本差异显式标注**：`已发布(本地X/npmY)` 格式标注漂移，供收敛排序。
4. **查询失败需重测**：网络/限流失败标记"查询失败"，下次快照重测。
5. **快照只增不改**：历史快照归档不覆盖。

## 四、快照流程

```bash
node scripts/ledger-snapshot.mjs            # 全流程：扫描 → npm 实测 → 生成台账 + 对比上期
node scripts/ledger-snapshot.mjs --no-npm   # 仅重扫本地（npm 数据复用上期）
```

## 五、图标矩阵（yyc3-icons · 平台可视化）

| 平台 | 图标集 | 覆盖 |
| --- | --- | --- |
| 🍎 macOS | [`public/yyc3-icons/macos/`](public/yyc3-icons/macos/) | ✅ |
| 🪟 Windows | [`public/yyc3-icons/windows/`](public/yyc3-icons/windows/) | ✅ |
| 🤖 Android | [`public/yyc3-icons/android/`](public/yyc3-icons/android/) | ✅ |
| 📱 iOS | [`public/yyc3-icons/ios/`](public/yyc3-icons/ios/) | ✅ |
| 📺 tvOS | [`public/yyc3-icons/tvos/`](public/yyc3-icons/tvos/) | ✅ |
| ⌚ watchOS | [`public/yyc3-icons/watchos/`](public/yyc3-icons/watchos/) | ✅ |

交互可视化版本见 ECS 站点：**[package.yanyucloudcube.cn](https://package.yanyucloudcube.cn/)**（图标矩阵卡片 + 悬浮交互）。

## 六、远程与镜像

| 远程 | 用途 | 地址 |
| --- | --- | --- |
| `origin` | 主仓（GitHub） | github.com/YYC-Cube/YYC3-Package-Ops |
| `nas` | NAS GitBucket 同步（家庭内网备份） | 192.168.3.45:8080/git/root/YYC3-Package-Ops |
| — | 站点部署（ECS yyc3-82，docs/ 同步源即本仓） | package.yanyucloudcube.cn |

## 七、关联文档

- 《YYC³ 代码资产台账管理大纲》——上位规范
- 《YYC³ 团队通用-包资产运维治理标规》v1.0.3——[docs/YYC3-团队通用-标规文档/](docs/YYC3-团队通用-标规文档/)
- 基座实测验证报告 / 蓝图资产清单 / 矿区路径注册表——工作区 deep-analysis/ 归档区

---

<div align="center">

**_YYC³_**（YanYuCloudCube™ · 注册商标）｜ 言启象限 | 语枢未来
***Words Initiate Quadrants, Language Serves as Core for the Future***
万象归元于云枢 | 深栈智启新纪元
***All things converge in the cloud pivot; Deep stacks ignite a new era of intelligence***
**Copyright © YanYuCloudCube Team — Since 2026**

</div>
