---
file: "CONTRIBUTING.md"
title: "YYC³ 贡献指南（社区规范权威框架）"
description: "全家族统一贡献框架——PDCA+ 工作流 / Conventional Commits / 分支与 PR 铁律 / 质量门禁通则；各项目根目录 CONTRIBUTING.md 复用本框架并填充项目专属段"
author: "YanYuCloudCube Team <admin@0379.email>"
version: "v1.0.0"
created: "2026-10-29"
updated: "2026-10-29"
status: "active"
license: "MIT"
---

# 贡献指南（CONTRIBUTING · 团队权威框架）

> ***YanYuCloudCube*** · *言启象限 | 语枢未来*
> 感谢你为 YYC³ 家族项目贡献力量！请先阅读 [行为准则](CODE_OF_CONDUCT.md)；安全问题按 [安全政策](SECURITY.md) 私下报告。

> **派生说明**：本文件是全家族统一框架。各项目根目录 `CONTRIBUTING.md` 复用以下章节结构，并在「项目专属段」填充各自的命令、端口、目录约定与 CI 任务名。

---

## 🌿 分支与 PR（团队铁律）

| 类型 | 格式 | 示例 |
| ---- | ---- | ---- |
| 功能 | `feat/<scope>-<简述>` | `feat/observability-exemplars` |
| 修复 | `fix/<scope>-<简述>` | `fix/hub-budget-reset` |
| 文档 | `docs/<简述>` | `docs/community-standards` |

- **`main` 分支受保护：禁止直接 push，一律走 PR**（CI 检查即保护策略要求；用 `--auto` 合规挂自动合并，不使用 `--admin` 绕过）
- 一个 PR 聚焦一个主题；避免混入无关格式化改动
- 合并方式：**Squash Merge**（保持线性历史）
- 未经仓库所有者指示，不执行 `git push --force`

### PR 自检清单

- [ ] 动机与影响面写清楚（Why > What）
- [ ] 项目质量门禁全绿（CI 必过，失败不合并）
- [ ] 无「空断言」或「恒真断言」；未实现能力显式跳过并写明原因
- [ ] 文档相对链接可达，无死链
- [ ] 无密钥、Token、真实生产数据

---

## 🔄 开发工作流（PDCA+）

1. **Plan**：明确目标与验收标准；结构性变更先在 `docs/` 立项
2. **Do**：小步提交，一个 commit 聚焦一件事
3. **Check**：跑通项目质量门禁
4. **Act**：不通过则修复；通过则更新执行记录
5. **Archive**：总结变更并留下衔接上下文

### 提交信息（Conventional Commits）

```text
<type>(<scope>): <subject>

[body: 为什么改，而非改了什么]
```

- type：`feat` / `fix` / `docs` / `refactor` / `test` / `chore` / `perf` / `ci`
- scope：由各项目专属段定义（如 `kernel` / `hub` / `agents` / `docs` / `deploy`）

---

## ✅ 质量门禁通则

| 检查项 | 标准 |
| ---- | ---- |
| CI 全量门禁 | 全绿；任一用例失败即不合并 |
| 显式跳过 | 必须带原因，禁止静默跳过掩盖缺陷 |
| 文档链接 | 相对链接检查，无死链 |
| 敏感信息 | 无 `.env`、密钥、Token、真实生产数据 |
| 结果如实 | 门禁产物不可手工伪造；失败如实上报，不谎报通过 |

### 文档规范

- YAML Front Matter 必填：`file` / `description` / `version` / `created` / `status`
- 术语以各项目《命名注册表》为准；禁用历史旧称
- 品牌规范：文档顶图 `public/yyc3-family.png`、shields 家族徽章、文末四行署名块
- 敏感信息使用占位符：`${ENV_VAR}` 或 `[REDACTED]`

---

## 🧩 项目专属段（各项目填充）

各项目在此章节下补充：克隆/安装命令、本地运行端口、目录结构约定、CI 任务名与本地门禁命令、安全敏感变更清单。模板见任一已派生仓库（如 `YYC3-Family-AI-Agents`、`YYC3-AI-FAmily-Agent`）。

---

## 🆘 需要帮助

- 问题反馈：各项目 GitHub Issues
- 联系邮箱：<admin@0379.email>

> 「***YanYuCloudCube***」 · **© 2025-2026 YanYuCloudCube™. All Rights Reserved.**
