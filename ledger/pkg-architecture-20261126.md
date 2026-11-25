# YYC³ 真值源包文件架构（2026-11-26 扫描）

> 维护方：YYC3-Package-Ops ｜ 工具：scripts/pkg-arch-scan.mjs ｜ 深度 4 层（src 全展开）  
> 排除：node_modules / dist / coverage；版本为当前 npm 锚定态

## 目录

- [@yyc3/ui 2.1.1（已发布·扁平线）](#yyc3ui211已发布扁平线)
- [@yyc3/theme 1.0.0（npm；本地 2.2.0 待发布）](#yyc3theme100npm本地220待发布)
- [@yyc3/effects 1.1.0（npm 待真值源同步）](#yyc3effects110npm待真值源同步)
- [@yyc3/i18n-core 3.6.0（已发布）](#yyc3i18n-core360已发布)
- [@yyc3/shell 1.1.0（已发布·P1 首包）](#yyc3shell110已发布p1首包)
- [@yyc3/plugin-ai-family 1.1.0（已发布）](#yyc3plugin-ai-family110已发布)
- [@yyc3/core 1.5.0（npm；本地仓待同步）](#yyc3core150npm本地仓待同步)
- [@yyc3/plugins 1.4.2（已发布）](#yyc3plugins142已发布)
- [@yyc3/mcp-servers 3.0.0（已发布）](#yyc3mcp-servers300已发布)
- [运行时族（AI-Agent-Archive packages/）](#运行时族ai-agent-archivepackages)
- [yyc3-cli（npm 2.0.0 待真值源同步）](#yyc3-clinpm200待真值源同步)
- [@yyc3/core-engine 1.0.0（LP·元数据就绪）](#yyc3core-engine100lp元数据就绪)
- [@yyc3/widget-ui 1.0.0（LP·元数据就绪）](#yyc3widget-ui100lp元数据就绪)

---

## @yyc3/ui 2.1.1（已发布·扁平线）

**路径**：`personal/YYC3-Component-Library/packages/ui/`｜**manifest 版本**：2.1.1｜**入口**：./dist/index.js｜**文件数**：103（约 480 KB 源码及配置）

```
├── lib/
│   └── utils.ts
├── src/
│   ├── __tests__/
│   │   ├── claw.test.ts
│   │   └── smoke.test.ts
│   ├── claw/
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── container.tsx
│   │   ├── footer.tsx
│   │   ├── header.tsx
│   │   ├── index.ts
│   │   ├── input.tsx
│   │   ├── layout.tsx
│   │   ├── modal.tsx
│   │   ├── sidebar.tsx
│   │   └── theme-tokens.ts
│   ├── 3d-button.tsx
│   ├── 3d-card.tsx
│   ├── accordion.tsx
│   ├── advanced-search.tsx
│   ├── alert-dialog.tsx
│   ├── alert.tsx
│   ├── aspect-ratio.tsx
│   ├── avatar.tsx
│   ├── badge.tsx
│   ├── breadcrumb.tsx
│   ├── button-group.tsx
│   ├── button.tsx
│   ├── calendar.tsx
│   ├── card.tsx
│   ├── carousel.tsx
│   ├── chart.tsx
│   ├── checkbox.tsx
│   ├── collapsible.tsx
│   ├── command.tsx
│   ├── context-menu.tsx
│   ├── date-picker.tsx
│   ├── dialog.tsx
│   ├── drawer.tsx
│   ├── dropdown-menu.tsx
│   ├── dynamic-loading.tsx
│   ├── empty.tsx
│   ├── enhanced-button.tsx
│   ├── enhanced-card.tsx
│   ├── enhanced-form.tsx
│   ├── enhanced-progress.tsx
│   ├── field.tsx
│   ├── floating-nav-buttons.tsx
│   ├── form.tsx
│   ├── hover-card.tsx
│   ├── index.ts
│   ├── input-group.tsx
│   ├── input-otp.tsx
│   ├── input.tsx
│   ├── interactive-card.tsx
│   ├── interactive-progress.tsx
│   ├── item.tsx
│   ├── kbd.tsx
│   ├── label.tsx
│   ├── lazy-load.tsx
│   ├── loading-fallback.tsx
│   ├── loading-spinner.tsx
│   ├── loading.tsx
│   ├── medical-button.tsx
│   ├── medical-card.tsx
│   ├── menubar.tsx
│   ├── navigation-menu.tsx
│   ├── page-transition.tsx
│   ├── pagination.tsx
│   ├── popover.tsx
│   ├── progress.tsx
│   ├── radio-group.tsx
│   ├── resizable.tsx
│   ├── responsive-medical-card.tsx
│   ├── responsive-table.tsx
│   ├── scroll-area.tsx
│   ├── select.tsx
│   ├── separator.tsx
│   ├── shadcn.tsx
│   ├── sheet.tsx
│   ├── sidebar.tsx
│   ├── skeleton.tsx
│   ├── slider.tsx
│   ├── sonner.tsx
│   ├── spinner.tsx
│   ├── status-badge.tsx
│   ├── switch.tsx
│   ├── table.tsx
│   ├── tabs.tsx
│   ├── textarea.tsx
│   ├── toast.tsx
│   ├── toaster.tsx
│   ├── toggle-group.tsx
│   ├── toggle.tsx
│   ├── tooltip.tsx
│   ├── tree.tsx
│   ├── use-mobile.tsx
│   ├── use-toast.ts
│   └── yy-card.tsx
├── CHANGELOG.md
├── package.json
├── POSITIONING.md
├── README.md
├── tsconfig.json
└── tsup.config.ts
```

## @yyc3/theme 1.0.0（npm；本地 2.2.0 待发布）

**路径**：`personal/YYC3-Component-Library/packages/theme/`｜**manifest 版本**：2.2.0｜**入口**：./dist/index.js｜**文件数**：11（约 23 KB 源码及配置）

```
├── src/
│   ├── __tests__/
│   │   └── smoke.test.ts
│   ├── claw-tokens.ts
│   ├── index.css
│   ├── index.ts
│   ├── progress.ts
│   └── theme-provider.tsx
├── package.json
├── POSITIONING.md
├── README.md
├── tsconfig.json
└── tsup.config.ts
```

## @yyc3/effects 1.1.0（npm 待真值源同步）

**路径**：`personal/YYC3-Component-Library/packages/effects/`｜**manifest 版本**：1.0.1｜**入口**：./dist/index.js｜**文件数**：9（约 72 KB 源码及配置）

```
├── src/
│   ├── __tests__/
│   │   └── smoke.test.ts
│   └── index.ts
├── CHANGELOG.md
├── package.json
├── POSITIONING.md
├── README.md
├── tsconfig.json
└── tsup.config.ts
```

## @yyc3/i18n-core 3.6.0（已发布）

**路径**：`personal/YYC3-i18n-Core/`｜**manifest 版本**：3.6.0｜**入口**：./dist/index.js｜**文件数**：339（约 5206 KB 源码及配置）

```
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   └── workflows/
│       ├── ci.yml
│       ├── deploy-docs.yml
│       ├── oidc-inspect.yml
│       └── publish.yml
├── .trae/
│   └── skills/
│       └── diagnostic-driven-closure/
│           └── SKILL.md
├── .video_agent/
│   └── plugin_root
├── .vscode/
│   └── settings.json
├── docs/
│   ├── .i18n/
│   │   └── glossary.zh-CN.json
│   ├── .vitepress/
│   │   └── config.ts
│   ├── 04-YYC3-项目测试-审核阶段/
│   │   ├── 401-YYC3-i18n-core-生产闭环审查报告.md
│   │   ├── 402-YYC3-i18n-react-生产闭环审查报告.md
│   │   ├── 403-YYC3-cli-integration-生产闭环审查报告.md
│   │   ├── 404-YYC3-全仓标头标尾统一性审查报告.md
│   │   └── README.md
│   ├── 05-YYC3-智能演进-优化阶段/
│   │   ├── 501-YYC3-i18n-演进加强方案.md
│   │   └── 502-YYC3-i18n-SSO翻译工作流方案.md
│   ├── api/
│   │   ├── ai.md
│   │   ├── cache.md
│   │   ├── index.md
│   │   ├── infrastructure.md
│   │   ├── mcp.md
│   │   ├── plugins.md
│   │   ├── security.md
│   │   └── types.md
│   ├── ar/
│   │   ├── guide/
│   │   │   └── getting-started.md
│   │   └── index.md
│   ├── de/
│   │   ├── guide/
│   │   │   └── getting-started.md
│   │   └── index.md
│   ├── en/
│   │   ├── guide/
│   │   │   └── getting-started.md
│   │   └── index.md
│   ├── es/
│   │   ├── guide/
│   │   │   └── getting-started.md
│   │   └── index.md
│   ├── fr/
│   │   ├── guide/
│   │   │   └── getting-started.md
│   │   └── index.md
│   ├── guide/
│   │   ├── ai-translation.md
│   │   ├── angular-integration.md
│   │   ├── basic-usage.md
│   │   ├── best-practices.md
│   │   ├── examples.md
│   │   ├── getting-started.md
│   │   ├── icu-messageformat.md
│   │   ├── installation.md
│   │   ├── mcp-deploy.md
│   │   ├── mcp-integration.md
│   │   ├── namespaces.md
│   │   ├── nodejs-backend.md
│   │   ├── ota-updates.md
│   │   ├── performance.md
│   │   ├── plugins.md
│   │   ├── react-integration.md
│   │   ├── rtl-support.md
│   │   ├── security.md
│   │   ├── skills-matrix.md
│   │   ├── translation-workflow.md
│   │   └── vue-integration.md
│   ├── ja/
│   │   ├── guide/
│   │   │   └── getting-started.md
│   │   └── index.md
│   ├── ko/
│   │   ├── guide/
│   │   │   └── getting-started.md
│   │   └── index.md
│   ├── pt/
│   │   ├── guide/
│   │   │   └── getting-started.md
│   │   └── index.md
│   ├── public/
│   ├── ru/
│   │   ├── guide/
│   │   │   └── getting-started.md
│   │   └── index.md
│   ├── YYC3-团队通用-开发指南/
│   │   ├── README.md
│   │   ├── YYC3-开发者-多端适配.md
│   │   ├── YYC3-开发者-安全合规.md
│   │   ├── YYC3-开发者-快速入门.md
│   │   ├── YYC3-开发者-插件开发.md
│   │   ├── YYC3-开发者-架构总纲.md
│   │   ├── YYC3-开发者-测试策略.md
│   │   ├── YYC3-开发者-编码规范.md
│   │   └── YYC3-开发者-部署运维.md
│   ├── YYC3-团队通用-标规文档/
│   │   ├── README.md
│   │   ├── YYC3-团队通用-五维驱动.md
│   │   ├── YYC3-团队通用-命名规范.md
│   │   ├── YYC3-团队通用-开发文档.md
│   │   ├── YYC3-团队通用-开发标准.md
│   │   ├── YYC3-团队通用-文档闭环.md
│   │   └── YYC3-团队通用-标头标尾.md
│   ├── index.md
│   ├── INDUSTRY_TREND_ANALYSIS.md
│   ├── package.json
│   ├── pnpm-lock.yaml
│   ├── pnpm-workspace.yaml
│   ├── PROJECT_STRUCTURE.md
│   ├── TECH_STACK.md
│   └── YYC3-AI-FAmily.md
├── examples/
│   ├── vite-react-zh-cn/
│   │   ├── src/
│   │   │   ├── App.tsx
│   │   │   ├── i18n.ts
│   │   │   ├── index.css
│   │   │   └── main.tsx
│   │   ├── package.json
│   │   ├── pnpm-lock.yaml
│   │   ├── pnpm-workspace.yaml
│   │   ├── README.md
│   │   ├── tsconfig.json
│   │   ├── tsconfig.node.json
│   │   └── vite.config.ts
│   └── basic-usage.ts
├── packages/
│   ├── cli-integration/
│   │   ├── i18n-commands.cjs
│   │   ├── package.json
│   │   └── README.md
│   ├── i18n-dashboard/
│   │   ├── src/
│   │   │   ├── dashboard.test.tsx
│   │   │   ├── I18nHealthDashboard.tsx
│   │   │   ├── index.ts
│   │   │   ├── panels.tsx
│   │   │   ├── use-i18n-health.ts
│   │   │   ├── workflow-panel.test.tsx
│   │   │   └── workflow-panel.tsx
│   │   ├── package.json
│   │   ├── README.md
│   │   ├── tsconfig.json
│   │   ├── tsup.config.ts
│   │   └── vitest.config.ts
│   └── i18n-react/
│       ├── src/
│       │   ├── I18nProvider.test.tsx
│       │   ├── I18nProvider.tsx
│       │   ├── index.ts
│       │   ├── next.test.ts
│       │   ├── next.ts
│       │   ├── Trans.test.tsx
│       │   ├── Trans.tsx
│       │   ├── useTranslation.test.tsx
│       │   └── useTranslation.ts
│       ├── package.json
│       ├── README.md
│       ├── tsconfig.json
│       ├── tsup.config.ts
│       └── vitest.config.ts
├── Public/
│   ├── yyc3-yy/
│   │   ├── Android/
│   │   ├── iOS/
│   │   ├── macOS/
│   │   ├── watchOS/
│   │   └── Web App/
│   ├── CNAME
├── scripts/
│   ├── apply-brand-headers.cjs
│   ├── exports-contract-check.mjs
│   ├── extract-skills-keys.cjs
│   ├── header-footer-check.mjs
│   ├── i18n-coverage-report.ts
│   ├── i18n-key-extractor.ts
│   ├── registry-smoke.mjs
│   └── rtl-validation.ts
├── skills/
│   ├── i18n-audit/
│   │   ├── scripts/
│   │   │   └── audit.mjs
│   │   └── SKILL.md
│   ├── i18n-extract/
│   │   ├── scripts/
│   │   │   └── extract.mjs
│   │   └── SKILL.md
│   ├── i18n-icu/
│   │   ├── scripts/
│   │   │   └── icu-fix.mjs
│   │   └── SKILL.md
│   ├── i18n-quality/
│   │   ├── scripts/
│   │   │   └── quality.mjs
│   │   └── SKILL.md
│   ├── i18n-setup/
│   │   ├── scripts/
│   │   │   └── setup.mjs
│   │   └── SKILL.md
│   ├── i18n-translate/
│   │   ├── scripts/
│   │   │   └── translate.mjs
│   │   └── SKILL.md
│   └── README.md
├── src/
│   ├── lib/
│   │   ├── ai/
│   │   │   ├── ollama-provider.ts
│   │   │   ├── openai-provider.ts
│   │   │   ├── provider.ts
│   │   │   └── quality-estimator.ts
│   │   ├── cli/
│   │   │   └── chinese-detector.ts
│   │   ├── icu/
│   │   │   ├── compiler.ts
│   │   │   ├── parser.ts
│   │   │   └── types.ts
│   │   ├── infra/
│   │   │   ├── backoff.ts
│   │   │   ├── logger.ts
│   │   │   ├── rate-limit.ts
│   │   │   └── secure-random.ts
│   │   ├── mcp/
│   │   │   ├── tools/
│   │   │   │   ├── add-translation-key.ts
│   │   │   │   ├── auto-fix-icu.ts
│   │   │   │   ├── check-missing-keys.ts
│   │   │   │   ├── compare-locales.ts
│   │   │   │   ├── export-formats.ts
│   │   │   │   ├── extract-keys.ts
│   │   │   │   ├── glossary-lookup.ts
│   │   │   │   ├── locale-stats.ts
│   │   │   │   ├── quality-report.ts
│   │   │   │   ├── quality-score.ts
│   │   │   │   ├── search-translations.ts
│   │   │   │   ├── set-locale.ts
│   │   │   │   ├── shared.ts
│   │   │   │   └── translate-key.ts
│   │   │   ├── i18n-tools.ts
│   │   │   ├── resource-provider.ts
│   │   │   ├── server.ts
│   │   │   ├── stdio-transport.ts
│   │   │   ├── streamable-http-transport.ts
│   │   │   ├── toolkit.ts
│   │   │   ├── types.ts
│   │   │   └── workflow-tools.ts
│   │   ├── ota/
│   │   │   ├── index.ts
│   │   │   └── remote-locale.ts
│   │   ├── plugins/
│   │   │   ├── audit-logger.ts
│   │   │   ├── console-logger.ts
│   │   │   ├── index.ts
│   │   │   ├── missing-key-reporter.ts
│   │   │   └── performance-tracker.ts
│   │   ├── security/
│   │   │   ├── dangerous-operations.ts
│   │   │   ├── safe-regex.ts
│   │   │   └── secret-equal.ts
│   │   ├── utils/
│   │   │   ├── format-time.ts
│   │   │   ├── json-file.ts
│   │   │   └── path-guards.ts
│   │   ├── workflow/
│   │   │   ├── identity.ts
│   │   │   ├── index.ts
│   │   │   ├── json-file-store.ts
│   │   │   ├── state-machine.ts
│   │   │   ├── store.ts
│   │   │   └── workflow.ts
│   │   ├── cache.ts
│   │   ├── detector.ts
│   │   ├── engine.ts
│   │   ├── formatter.ts
│   │   ├── glossary.ts
│   │   ├── i18n-audit.ts
│   │   ├── lit-controller.ts
│   │   ├── local-storage.ts
│   │   ├── plugins.ts
│   │   ├── registry.ts
│   │   ├── rtl-utils.ts
│   │   ├── translate.ts
│   │   └── types.ts
│   ├── locales/
│   │   ├── ar.ts
│   │   ├── de.ts
│   │   ├── en.ts
│   │   ├── es.ts
│   │   ├── fr.ts
│   │   ├── ja.ts
│   │   ├── ko.ts
│   │   ├── pt-BR.ts
│   │   ├── zh-CN.ts
│   │   └── zh-TW.ts
│   ├── test/
│   │   ├── ai/
│   │   │   ├── providers.test.ts
│   │   │   └── quality-estimator.test.ts
│   │   ├── cli/
│   │   │   └── chinese-detector.test.ts
│   │   ├── icu/
│   │   │   ├── branch-closure.test.ts
│   │   │   └── parser-compiler.test.ts
│   │   ├── infra/
│   │   │   ├── backoff.test.ts
│   │   │   ├── logger.test.ts
│   │   │   ├── rate-limit.test.ts
│   │   │   └── secure-random.test.ts
│   │   ├── mcp/
│   │   │   ├── i18n-tools.test.ts
│   │   │   ├── new-tools.test.ts
│   │   │   ├── resources.test.ts
│   │   │   ├── server.test.ts
│   │   │   ├── stdio-transport.test.ts
│   │   │   ├── streamable-http-branches.test.ts
│   │   │   ├── streamable-http.test.ts
│   │   │   ├── toolkit.test.ts
│   │   │   └── workflow-tools.test.ts
│   │   ├── ota/
│   │   │   └── remote-locale.test.ts
│   │   ├── security/
│   │   │   ├── dangerous-operations.test.ts
│   │   │   ├── safe-regex.test.ts
│   │   │   └── secret-equal.test.ts
│   │   ├── utils/
│   │   │   ├── format-time.test.ts
│   │   │   ├── json-file.test.ts
│   │   │   └── path-guards.test.ts
│   │   ├── workflow/
│   │   │   ├── identity.test.ts
│   │   │   ├── store.test.ts
│   │   │   └── workflow.test.ts
│   │   ├── audit-logger.test.ts
│   │   ├── branch-closure-wave2.test.ts
│   │   ├── cache.test.ts
│   │   ├── detector.test.ts
│   │   ├── engine-branch-closure.test.ts
│   │   ├── engine-v2.test.ts
│   │   ├── formatter.test.ts
│   │   ├── glossary.test.ts
│   │   ├── i18n-audit.test.ts
│   │   ├── infra-branch-closure.test.ts
│   │   ├── lit-controller.test.ts
│   │   ├── local-storage.test.ts
│   │   ├── performance-tracker.test.ts
│   │   ├── plugins-v2.test.ts
│   │   ├── plugins.test.ts
│   │   ├── registry.test.ts
│   │   ├── rtl-utils.test.ts
│   │   ├── skills.test.ts
│   │   ├── translate-full.test.ts
│   │   └── translate.test.ts
│   ├── types/
│   │   └── lit.d.ts
│   ├── browser.ts
│   ├── index.ts
│   └── node.ts
├── test-helpers/
│   └── storage.ts
├── .gitignore
├── .npmrc
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── COMPLIANCE.md
├── CONTRIBUTING.md
├── eslint.config.js
├── LICENSE
├── MAINTENANCE.md
├── MIGRATION_GUIDE.md
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── README.md
├── SECURITY.md
├── tsconfig.build.json
├── tsconfig.json
├── tsup.config.ts
└── vitest.config.ts
```

## @yyc3/shell 1.1.0（已发布·P1 首包）

**路径**：`personal/YYC3-CloudPivot-Intelli-Matrix-Dev/packages/shell/`｜**manifest 版本**：1.1.0｜**入口**：./dist/index.js｜**文件数**：21（约 92 KB 源码及配置）

```
├── src/
│   ├── __tests__/
│   │   ├── AIAssistantHub.test.tsx
│   │   ├── ErrorBoundary.test.tsx
│   │   ├── event-bus-cross-plugin.test.ts
│   │   ├── event-bus.test.ts
│   │   ├── hub-commands.test.ts
│   │   ├── jest-dom.d.ts
│   │   ├── llm-bridge.test.ts
│   │   ├── storage.test.ts
│   │   └── WelcomePage.test.tsx
│   ├── AIAssistantHub.tsx
│   ├── ErrorBoundary.tsx
│   ├── event-bus.ts
│   ├── index.ts
│   ├── llm-bridge.ts
│   ├── storage.ts
│   ├── theme.ts
│   ├── types.ts
│   └── WelcomePage.tsx
├── package.json
├── README.md
└── tsup.config.ts
```

## @yyc3/plugin-ai-family 1.1.0（已发布）

**路径**：`personal/YYC3-CloudPivot-Intelli-Matrix-Dev/packages/plugin-ai-family/`｜**manifest 版本**：1.1.0｜**入口**：./dist/index.js｜**文件数**：11（约 23 KB 源码及配置）

```
├── src/
│   ├── pages/
│   │   ├── FamilyCenterPage.tsx
│   │   ├── FamilyChatPage.tsx
│   │   ├── FamilyHomePage.tsx
│   │   └── FamilySettingsPage.tsx
│   ├── data.ts
│   ├── index.ts
│   └── register.ts
├── package.json
├── README.md
├── register.test.tsx
└── tsup.config.ts
```

## @yyc3/core 1.5.0（npm；本地仓待同步）

**路径**：`personal/YYC3-Family-PAI-Cube/packages/core/`｜**manifest 版本**：1.4.0｜**入口**：./dist/index.js｜**文件数**：66（约 434 KB 源码及配置）

```
├── docs/
├── src/
│   ├── __tests__/
│   │   ├── agent-architecture.test.ts
│   │   ├── ai-family.test.ts
│   │   ├── auth-system.test.ts
│   │   ├── auth.test.ts
│   │   ├── core.test.ts
│   │   ├── mcp.test.ts
│   │   ├── multimodal.test.ts
│   │   ├── setup-system.test.ts
│   │   ├── skill-system.test.ts
│   │   └── skills.test.ts
│   ├── ai-family/
│   │   ├── agent-collaboration.ts
│   │   ├── agent-layers.ts
│   │   ├── agent-quality-gates.ts
│   │   ├── agent-router.ts
│   │   ├── agents.ts
│   │   ├── base-agent.ts
│   │   ├── definitions.ts
│   │   ├── extended-definitions.ts
│   │   ├── index.ts
│   │   ├── manager.ts
│   │   └── types.ts
│   ├── auth/
│   │   ├── anthropic-provider.ts
│   │   ├── auth-monitor.ts
│   │   ├── auth-switcher.ts
│   │   ├── index.ts
│   │   ├── ollama-provider.ts
│   │   ├── openai-provider.ts
│   │   ├── types.ts
│   │   └── unified-auth.ts
│   ├── mcp/
│   │   ├── client.ts
│   │   ├── index.ts
│   │   ├── transport.ts
│   │   └── types.ts
│   ├── multimodal/
│   │   ├── audio-processor.ts
│   │   ├── document-processor.ts
│   │   ├── image-processor.ts
│   │   ├── index.ts
│   │   ├── manager.ts
│   │   └── types.ts
│   ├── setup/
│   │   ├── auto-detector.ts
│   │   ├── index.ts
│   │   ├── quick-starter.ts
│   │   └── smart-selector.ts
│   ├── skills/
│   │   ├── builtin.ts
│   │   ├── index.ts
│   │   ├── industry-skills.ts
│   │   ├── manager.ts
│   │   ├── skill-composer.ts
│   │   ├── skill-learner.ts
│   │   ├── skill-quality-gates.ts
│   │   ├── skill-recommender.ts
│   │   └── types.ts
│   ├── index.ts
│   └── types.ts
├── CHANGELOG.md
├── COMPLIANCE.md
├── eslint.config.js
├── LICENSE
├── MAINTENANCE.md
├── package.json
├── README.md
├── tsconfig.eslint.json
├── tsconfig.json
├── tsup.config.ts
├── typedoc.json
└── vitest.config.ts
```

## @yyc3/plugins 1.4.2（已发布）

**路径**：`personal/YYC3-Family-PAI-Cube/packages/plugins/`｜**manifest 版本**：1.4.2｜**入口**：./dist/index.js｜**文件数**：18（约 85 KB 源码及配置）

```
├── ai-hooks/
├── effects/
├── src/
│   ├── __tests__/
│   │   ├── content.test.ts
│   │   ├── index.test.ts
│   │   ├── lsp.test.ts
│   │   └── plugin-engine.test.ts
│   ├── ai-hooks/
│   ├── content/
│   │   └── index.ts
│   ├── effects/
│   ├── lsp/
│   │   └── index.ts
│   ├── zero-deps/
│   ├── index.ts
│   └── plugin-engine.ts
├── zero-deps/
├── CHANGELOG.md
├── COMPLIANCE.md
├── eslint.config.js
├── LICENSE
├── MAINTENANCE.md
├── package.json
├── README.md
├── tsconfig.json
├── tsup.config.ts
└── vitest.config.ts
```

## @yyc3/mcp-servers 3.0.0（已发布）

**路径**：`personal/YYC3-Family-PAI-Cube/packages/mcp-servers/`｜**manifest 版本**：3.0.0｜**入口**：./dist/index.js｜**文件数**：35（约 115 KB 源码及配置）

```
├── src/
│   ├── __tests__/
│   │   ├── adapter-ide.test.ts
│   │   ├── brave-search.test.ts
│   │   ├── cli.test.ts
│   │   ├── filesystem.test.ts
│   │   ├── prompt-registry.test.ts
│   │   ├── registry.test.ts
│   │   ├── server-v2.test.ts
│   │   └── server.test.ts
│   ├── adapter/
│   │   └── ide.ts
│   ├── cli/
│   │   └── index.ts
│   ├── implementations/
│   │   ├── brave-search.ts
│   │   └── filesystem.ts
│   ├── registry/
│   │   ├── servers/
│   │   │   ├── brave-search.ts
│   │   │   ├── claude-prompts.ts
│   │   │   ├── docker.ts
│   │   │   ├── filesystem.ts
│   │   │   ├── github.ts
│   │   │   ├── postgresql.ts
│   │   │   └── yyc3cn.ts
│   │   ├── index.ts
│   │   └── prompt-registry.ts
│   ├── server/
│   │   └── index.ts
│   ├── transport/
│   │   └── http.ts
│   ├── types/
│   │   └── index.ts
│   └── index.ts
├── CHANGELOG.md
├── COMPLIANCE.md
├── eslint.config.js
├── LICENSE
├── MAINTENANCE.md
├── package.json
├── README.md
├── tsconfig.json
├── tsup.config.ts
└── vitest.config.ts
```

## 运行时族（AI-Agent-Archive packages/）

**路径**：`personal/YYC3-AI-Agent-Archive/packages/`｜**manifest 版本**：?｜**入口**：(exports)｜**文件数**：4224（约 15128 KB 源码及配置）

```
├── @yyc3/
│   └── icons/
│       ├── icons/
│       │   ├── a-arrow-down.json
│       │   ├── a-arrow-up.json
│       │   ├── a-large-small.json
│       │   ├── accessibility.json
│       │   ├── activity.json
│       │   ├── ad.json
│       │   ├── air-vent.json
│       │   ├── airplay.json
│       │   ├── alarm-clock-check.json
│       │   ├── alarm-clock-minus.json
│       │   ├── alarm-clock-off.json
│       │   ├── alarm-clock-plus.json
│       │   ├── alarm-clock.json
│       │   ├── alarm-smoke.json
│       │   ├── album.json
│       │   ├── align-center-horizontal.json
│       │   ├── align-center-vertical.json
│       │   ├── align-end-horizontal.json
│       │   ├── align-end-vertical.json
│       │   ├── align-horizontal-distribute-center.json
│       │   ├── align-horizontal-distribute-end.json
│       │   ├── align-horizontal-distribute-start.json
│       │   ├── align-horizontal-justify-center.json
│       │   ├── align-horizontal-justify-end.json
│       │   ├── align-horizontal-justify-start.json
│       │   ├── align-horizontal-space-around.json
│       │   ├── align-horizontal-space-between.json
│       │   ├── align-start-horizontal.json
│       │   ├── align-start-vertical.json
│       │   ├── align-vertical-distribute-center.json
│       │   ├── align-vertical-distribute-end.json
│       │   ├── align-vertical-distribute-start.json
│       │   ├── align-vertical-justify-center.json
│       │   ├── align-vertical-justify-end.json
│       │   ├── align-vertical-justify-start.json
│       │   ├── align-vertical-space-around.json
│       │   ├── align-vertical-space-between.json
│       │   ├── ambulance.json
│       │   ├── ampersand.json
│       │   ├── ampersands.json
│       │   ├── amphora.json
│       │   ├── anchor.json
│       │   ├── angry.json
│       │   ├── annoyed.json
│       │   ├── antenna.json
│       │   ├── anvil.json
│       │   ├── aperture.json
│       │   ├── app-window-mac.json
│       │   ├── app-window.json
│       │   ├── apple.json
│       │   ├── archive-restore.json
│       │   ├── archive-x.json
│       │   ├── archive.json
│       │   ├── armchair.json
│       │   ├── arrow-big-down-dash.json
│       │   ├── arrow-big-down.json
│       │   ├── arrow-big-left-dash.json
│       │   ├── arrow-big-left.json
│       │   ├── arrow-big-right-dash.json
│       │   ├── arrow-big-right.json
│       │   ├── arrow-big-up-dash.json
│       │   ├── arrow-big-up.json
│       │   ├── arrow-down-0-1.json
│       │   ├── arrow-down-1-0.json
│       │   ├── arrow-down-a-z.json
│       │   ├── arrow-down-from-line.json
│       │   ├── arrow-down-left.json
│       │   ├── arrow-down-narrow-wide.json
│       │   ├── arrow-down-right.json
│       │   ├── arrow-down-to-dot.json
│       │   ├── arrow-down-to-line.json
│       │   ├── arrow-down-up.json
│       │   ├── arrow-down-wide-narrow.json
│       │   ├── arrow-down-z-a.json
│       │   ├── arrow-down.json
│       │   ├── arrow-left-from-line.json
│       │   ├── arrow-left-right.json
│       │   ├── arrow-left-to-line.json
│       │   ├── arrow-left.json
│       │   ├── arrow-right-from-line.json
│       │   ├── arrow-right-left.json
│       │   ├── arrow-right-to-line.json
│       │   ├── arrow-right.json
│       │   ├── arrow-up-0-1.json
│       │   ├── arrow-up-1-0.json
│       │   ├── arrow-up-a-z.json
│       │   ├── arrow-up-down.json
│       │   ├── arrow-up-from-dot.json
│       │   ├── arrow-up-from-line.json
│       │   ├── arrow-up-left.json
│       │   ├── arrow-up-narrow-wide.json
│       │   ├── arrow-up-right.json
│       │   ├── arrow-up-to-line.json
│       │   ├── arrow-up-wide-narrow.json
│       │   ├── arrow-up-z-a.json
│       │   ├── arrow-up.json
│       │   ├── arrows-up-from-line.json
│       │   ├── asterisk.json
│       │   ├── astroid.json
│       │   ├── at-sign.json
│       │   ├── atom.json
│       │   ├── audio-lines.json
│       │   ├── audio-waveform.json
│       │   ├── award.json
│       │   ├── axe.json
│       │   ├── axis-3d.json
│       │   ├── baby.json
│       │   ├── backpack.json
│       │   ├── badge-alert.json
│       │   ├── badge-cent.json
│       │   ├── badge-check.json
│       │   ├── badge-dollar-sign.json
│       │   ├── badge-euro.json
│       │   ├── badge-indian-rupee.json
│       │   ├── badge-info.json
│       │   ├── badge-japanese-yen.json
│       │   ├── badge-minus.json
│       │   ├── badge-percent.json
│       │   ├── badge-plus.json
│       │   ├── badge-pound-sterling.json
│       │   ├── badge-question-mark.json
│       │   ├── badge-russian-ruble.json
│       │   ├── badge-swiss-franc.json
│       │   ├── badge-turkish-lira.json
│       │   ├── badge-x.json
│       │   ├── badge.json
│       │   ├── baggage-claim.json
│       │   ├── balloon.json
│       │   ├── ban.json
│       │   ├── banana.json
│       │   ├── bandage.json
│       │   ├── banknote-arrow-down.json
│       │   ├── banknote-arrow-up.json
│       │   ├── banknote-check.json
│       │   ├── banknote-x.json
│       │   ├── banknote.json
│       │   ├── barcode.json
│       │   ├── barrel.json
│       │   ├── baseline.json
│       │   ├── bath.json
│       │   ├── battery-charging.json
│       │   ├── battery-full.json
│       │   ├── battery-low.json
│       │   ├── battery-medium.json
│       │   ├── battery-plus.json
│       │   ├── battery-warning.json
│       │   ├── battery.json
│       │   ├── beaker.json
│       │   ├── bean-off.json
│       │   ├── bean.json
│       │   ├── bed-double.json
│       │   ├── bed-single.json
│       │   ├── bed.json
│       │   ├── beef-off.json
│       │   ├── beef.json
│       │   ├── beer-off.json
│       │   ├── beer.json
│       │   ├── bell-check.json
│       │   ├── bell-dot.json
│       │   ├── bell-electric.json
│       │   ├── bell-minus.json
│       │   ├── bell-off.json
│       │   ├── bell-plus.json
│       │   ├── bell-ring.json
│       │   ├── bell.json
│       │   ├── between-horizontal-end.json
│       │   ├── between-horizontal-start.json
│       │   ├── between-vertical-end.json
│       │   ├── between-vertical-start.json
│       │   ├── biceps-flexed.json
│       │   ├── bike.json
│       │   ├── binary.json
│       │   ├── binoculars.json
│       │   ├── biohazard.json
│       │   ├── bird.json
│       │   ├── birdhouse.json
│       │   ├── bitcoin.json
│       │   ├── blend.json
│       │   ├── blender.json
│       │   ├── blinds.json
│       │   ├── blocks.json
│       │   ├── bluetooth-connected.json
│       │   ├── bluetooth-off.json
│       │   ├── bluetooth-searching.json
│       │   ├── bluetooth.json
│       │   ├── bold.json
│       │   ├── bolt.json
│       │   ├── bomb.json
│       │   ├── bone-fracture.json
│       │   ├── bone.json
│       │   ├── book-a.json
│       │   ├── book-alert.json
│       │   ├── book-audio.json
│       │   ├── book-check.json
│       │   ├── book-copy.json
│       │   ├── book-dashed.json
│       │   ├── book-down.json
│       │   ├── book-headphones.json
│       │   ├── book-heart.json
│       │   ├── book-image.json
│       │   ├── book-key.json
│       │   ├── book-lock.json
│       │   ├── book-marked.json
│       │   ├── book-minus.json
│       │   ├── book-open-check.json
│       │   ├── book-open-text.json
│       │   ├── book-open.json
│       │   ├── book-plus.json
│       │   ├── book-search.json
│       │   ├── book-text.json
│       │   ├── book-type.json
│       │   ├── book-up-2.json
│       │   ├── book-up.json
│       │   ├── book-user.json
│       │   ├── book-x.json
│       │   ├── book.json
│       │   ├── bookmark-check.json
│       │   ├── bookmark-minus.json
│       │   ├── bookmark-off.json
│       │   ├── bookmark-plus.json
│       │   ├── bookmark-x.json
│       │   ├── bookmark.json
│       │   ├── boom-box.json
│       │   ├── bot-message-square.json
│       │   ├── bot-off.json
│       │   ├── bot.json
│       │   ├── bottle-wine.json
│       │   ├── bow-arrow.json
│       │   ├── box.json
│       │   ├── boxes.json
│       │   ├── braces.json
│       │   ├── brackets.json
│       │   ├── brain-circuit.json
│       │   ├── brain-cog.json
│       │   ├── brain.json
│       │   ├── brick-wall-fire.json
│       │   ├── brick-wall-shield.json
│       │   ├── brick-wall.json
│       │   ├── briefcase-business.json
│       │   ├── briefcase-conveyor-belt.json
│       │   ├── briefcase-medical.json
│       │   ├── briefcase.json
│       │   ├── bring-to-front.json
│       │   ├── broccoli.json
│       │   ├── brush-cleaning.json
│       │   ├── brush.json
│       │   ├── bubbles.json
│       │   ├── bug-off.json
│       │   ├── bug-play.json
│       │   ├── bug.json
│       │   ├── building-2.json
│       │   ├── building.json
│       │   ├── bus-front.json
│       │   ├── bus.json
│       │   ├── cable-car.json
│       │   ├── cable.json
│       │   ├── cake-slice.json
│       │   ├── cake.json
│       │   ├── calculator.json
│       │   ├── calendar-1.json
│       │   ├── calendar-arrow-down.json
│       │   ├── calendar-arrow-up.json
│       │   ├── calendar-check-2.json
│       │   ├── calendar-check.json
│       │   ├── calendar-clock.json
│       │   ├── calendar-cog.json
│       │   ├── calendar-days.json
│       │   ├── calendar-fold.json
│       │   ├── calendar-heart.json
│       │   ├── calendar-minus-2.json
│       │   ├── calendar-minus.json
│       │   ├── calendar-off.json
│       │   ├── calendar-plus-2.json
│       │   ├── calendar-plus.json
│       │   ├── calendar-range.json
│       │   ├── calendar-search.json
│       │   ├── calendar-sync.json
│       │   ├── calendar-x-2.json
│       │   ├── calendar-x.json
│       │   ├── calendar.json
│       │   ├── calendars.json
│       │   ├── camera-off.json
│       │   ├── camera.json
│       │   ├── candy-cane.json
│       │   ├── candy-off.json
│       │   ├── candy.json
│       │   ├── cannabis-off.json
│       │   ├── cannabis.json
│       │   ├── captions-off.json
│       │   ├── captions.json
│       │   ├── car-front.json
│       │   ├── car-taxi-front.json
│       │   ├── car.json
│       │   ├── caravan.json
│       │   ├── card-sim.json
│       │   ├── carrot.json
│       │   ├── case-lower.json
│       │   ├── case-sensitive.json
│       │   ├── case-upper.json
│       │   ├── cassette-tape.json
│       │   ├── cast.json
│       │   ├── castle.json
│       │   ├── cat.json
│       │   ├── cctv-off.json
│       │   ├── cctv.json
│       │   ├── chart-area.json
│       │   ├── chart-bar-big.json
│       │   ├── chart-bar-decreasing.json
│       │   ├── chart-bar-increasing.json
│       │   ├── chart-bar-stacked.json
│       │   ├── chart-bar.json
│       │   ├── chart-candlestick.json
│       │   ├── chart-column-big.json
│       │   ├── chart-column-decreasing.json
│       │   ├── chart-column-increasing.json
│       │   ├── chart-column-stacked.json
│       │   ├── chart-column.json
│       │   ├── chart-gantt.json
│       │   ├── chart-line.json
│       │   ├── chart-network.json
│       │   ├── chart-no-axes-column-decreasing.json
│       │   ├── chart-no-axes-column-increasing.json
│       │   ├── chart-no-axes-column.json
│       │   ├── chart-no-axes-combined.json
│       │   ├── chart-no-axes-gantt.json
│       │   ├── chart-pie.json
│       │   ├── chart-scatter.json
│       │   ├── chart-spline.json
│       │   ├── check-check.json
│       │   ├── check-line.json
│       │   ├── check.json
│       │   ├── chef-hat.json
│       │   ├── cherry.json
│       │   ├── chess-bishop.json
│       │   ├── chess-king.json
│       │   ├── chess-knight.json
│       │   ├── chess-pawn.json
│       │   ├── chess-queen.json
│       │   ├── chess-rook.json
│       │   ├── chevron-down.json
│       │   ├── chevron-first.json
│       │   ├── chevron-last.json
│       │   ├── chevron-left.json
│       │   ├── chevron-right.json
│       │   ├── chevron-up.json
│       │   ├── chevrons-down-up.json
│       │   ├── chevrons-down.json
│       │   ├── chevrons-left-right-ellipsis.json
│       │   ├── chevrons-left-right.json
│       │   ├── chevrons-left.json
│       │   ├── chevrons-right-left.json
│       │   ├── chevrons-right.json
│       │   ├── chevrons-up-down.json
│       │   ├── chevrons-up.json
│       │   ├── church.json
│       │   ├── cigarette-off.json
│       │   ├── cigarette.json
│       │   ├── circle-alert.json
│       │   ├── circle-arrow-down.json
│       │   ├── circle-arrow-left.json
│       │   ├── circle-arrow-out-down-left.json
│       │   ├── circle-arrow-out-down-right.json
│       │   ├── circle-arrow-out-up-left.json
│       │   ├── circle-arrow-out-up-right.json
│       │   ├── circle-arrow-right.json
│       │   ├── circle-arrow-up.json
│       │   ├── circle-check-big.json
│       │   ├── circle-check.json
│       │   ├── circle-chevron-down.json
│       │   ├── circle-chevron-left.json
│       │   ├── circle-chevron-right.json
│       │   ├── circle-chevron-up.json
│       │   ├── circle-dashed.json
│       │   ├── circle-divide.json
│       │   ├── circle-dollar-sign.json
│       │   ├── circle-dot-dashed.json
│       │   ├── circle-dot.json
│       │   ├── circle-ellipsis.json
│       │   ├── circle-equal.json
│       │   ├── circle-euro.json
│       │   ├── circle-fading-arrow-up.json
│       │   ├── circle-fading-plus.json
│       │   ├── circle-gauge.json
│       │   ├── circle-minus.json
│       │   ├── circle-off.json
│       │   ├── circle-parking-off.json
│       │   ├── circle-parking.json
│       │   ├── circle-pause.json
│       │   ├── circle-percent.json
│       │   ├── circle-pile.json
│       │   ├── circle-play.json
│       │   ├── circle-plus.json
│       │   ├── circle-pound-sterling.json
│       │   ├── circle-power.json
│       │   ├── circle-question-mark.json
│       │   ├── circle-slash-2.json
│       │   ├── circle-slash.json
│       │   ├── circle-small.json
│       │   ├── circle-star.json
│       │   ├── circle-stop.json
│       │   ├── circle-user-round.json
│       │   ├── circle-user.json
│       │   ├── circle-x.json
│       │   ├── circle.json
│       │   ├── circuit-board.json
│       │   ├── citrus.json
│       │   ├── clapperboard.json
│       │   ├── clipboard-check.json
│       │   ├── clipboard-clock.json
│       │   ├── clipboard-copy.json
│       │   ├── clipboard-list.json
│       │   ├── clipboard-minus.json
│       │   ├── clipboard-paste.json
│       │   ├── clipboard-pen-line.json
│       │   ├── clipboard-pen.json
│       │   ├── clipboard-plus.json
│       │   ├── clipboard-type.json
│       │   ├── clipboard-x.json
│       │   ├── clipboard.json
│       │   ├── clock-1.json
│       │   ├── clock-10.json
│       │   ├── clock-11.json
│       │   ├── clock-12.json
│       │   ├── clock-2.json
│       │   ├── clock-3.json
│       │   ├── clock-4.json
│       │   ├── clock-5.json
│       │   ├── clock-6.json
│       │   ├── clock-7.json
│       │   ├── clock-8.json
│       │   ├── clock-9.json
│       │   ├── clock-alert.json
│       │   ├── clock-arrow-down.json
│       │   ├── clock-arrow-left.json
│       │   ├── clock-arrow-right.json
│       │   ├── clock-arrow-up.json
│       │   ├── clock-check.json
│       │   ├── clock-fading.json
│       │   ├── clock-plus.json
│       │   ├── clock.json
│       │   ├── closed-caption.json
│       │   ├── cloud-alert.json
│       │   ├── cloud-backup.json
│       │   ├── cloud-check.json
│       │   ├── cloud-cog.json
│       │   ├── cloud-download.json
│       │   ├── cloud-drizzle.json
│       │   ├── cloud-fog.json
│       │   ├── cloud-hail.json
│       │   ├── cloud-lightning.json
│       │   ├── cloud-moon-rain.json
│       │   ├── cloud-moon.json
│       │   ├── cloud-off.json
│       │   ├── cloud-rain-wind.json
│       │   ├── cloud-rain.json
│       │   ├── cloud-snow.json
│       │   ├── cloud-sun-rain.json
│       │   ├── cloud-sun.json
│       │   ├── cloud-sync.json
│       │   ├── cloud-upload.json
│       │   ├── cloud.json
│       │   ├── cloudy.json
│       │   ├── clover.json
│       │   ├── club.json
│       │   ├── code-xml.json
│       │   ├── code.json
│       │   ├── coffee.json
│       │   ├── cog.json
│       │   ├── coins.json
│       │   ├── columns-2.json
│       │   ├── columns-3-cog.json
│       │   ├── columns-3.json
│       │   ├── columns-4.json
│       │   ├── combine.json
│       │   ├── command.json
│       │   ├── compass.json
│       │   ├── component.json
│       │   ├── computer.json
│       │   ├── concierge-bell.json
│       │   ├── cone.json
│       │   ├── construction.json
│       │   ├── contact-round.json
│       │   ├── contact.json
│       │   ├── container.json
│       │   ├── contrast.json
│       │   ├── cookie.json
│       │   ├── cooking-pot.json
│       │   ├── copy-check.json
│       │   ├── copy-minus.json
│       │   ├── copy-plus.json
│       │   ├── copy-slash.json
│       │   ├── copy-x.json
│       │   ├── copy.json
│       │   ├── copyleft.json
│       │   ├── copyright.json
│       │   ├── corner-down-left.json
│       │   ├── corner-down-right.json
│       │   ├── corner-left-down.json
│       │   ├── corner-left-up.json
│       │   ├── corner-right-down.json
│       │   ├── corner-right-up.json
│       │   ├── corner-up-left.json
│       │   ├── corner-up-right.json
│       │   ├── cpu.json
│       │   ├── creative-commons.json
│       │   ├── credit-card.json
│       │   ├── croissant.json
│       │   ├── crop.json
│       │   ├── cross.json
│       │   ├── crosshair.json
│       │   ├── crown.json
│       │   ├── cuboid.json
│       │   ├── cup-soda.json
│       │   ├── currency.json
│       │   ├── cylinder.json
│       │   ├── dam.json
│       │   ├── database-arrow-down.json
│       │   ├── database-arrow-up.json
│       │   ├── database-backup.json
│       │   ├── database-check.json
│       │   ├── database-minus.json
│       │   ├── database-plus.json
│       │   ├── database-search.json
│       │   ├── database-x.json
│       │   ├── database-zap.json
│       │   ├── database.json
│       │   ├── decimals-arrow-left.json
│       │   ├── decimals-arrow-right.json
│       │   ├── delete.json
│       │   ├── dessert.json
│       │   ├── diameter.json
│       │   ├── diamond-minus.json
│       │   ├── diamond-percent.json
│       │   ├── diamond-plus.json
│       │   ├── diamond.json
│       │   ├── dice-1.json
│       │   ├── dice-2.json
│       │   ├── dice-3.json
│       │   ├── dice-4.json
│       │   ├── dice-5.json
│       │   ├── dice-6.json
│       │   ├── dices.json
│       │   ├── diff.json
│       │   ├── disc-2.json
│       │   ├── disc-3.json
│       │   ├── disc-album.json
│       │   ├── disc.json
│       │   ├── divide.json
│       │   ├── dna-off.json
│       │   ├── dna.json
│       │   ├── dock.json
│       │   ├── dog.json
│       │   ├── dollar-sign.json
│       │   ├── donut.json
│       │   ├── door-closed-locked.json
│       │   ├── door-closed.json
│       │   ├── door-open.json
│       │   ├── dot.json
│       │   ├── download.json
│       │   ├── drafting-compass.json
│       │   ├── drama.json
│       │   ├── drill.json
│       │   ├── drone.json
│       │   ├── droplet-off.json
│       │   ├── droplet.json
│       │   ├── droplets.json
│       │   ├── drum.json
│       │   ├── drumstick.json
│       │   ├── dumbbell.json
│       │   ├── ear-off.json
│       │   ├── ear.json
│       │   ├── earth-lock.json
│       │   ├── earth.json
│       │   ├── eclipse.json
│       │   ├── egg-fried.json
│       │   ├── egg-off.json
│       │   ├── egg.json
│       │   ├── ellipse.json
│       │   ├── ellipsis-vertical.json
│       │   ├── ellipsis.json
│       │   ├── equal-approximately.json
│       │   ├── equal-not.json
│       │   ├── equal.json
│       │   ├── eraser.json
│       │   ├── ethernet-port.json
│       │   ├── euro.json
│       │   ├── ev-charger.json
│       │   ├── expand.json
│       │   ├── external-link.json
│       │   ├── eye-closed.json
│       │   ├── eye-dashed.json
│       │   ├── eye-off.json
│       │   ├── eye.json
│       │   ├── factory.json
│       │   ├── fan.json
│       │   ├── fast-forward.json
│       │   ├── feather.json
│       │   ├── fence.json
│       │   ├── ferris-wheel.json
│       │   ├── file-archive.json
│       │   ├── file-axis-3d.json
│       │   ├── file-badge.json
│       │   ├── file-box.json
│       │   ├── file-braces-corner.json
│       │   ├── file-braces.json
│       │   ├── file-chart-column-increasing.json
│       │   ├── file-chart-column.json
│       │   ├── file-chart-line.json
│       │   ├── file-chart-pie.json
│       │   ├── file-check-corner.json
│       │   ├── file-check.json
│       │   ├── file-clock.json
│       │   ├── file-code-corner.json
│       │   ├── file-code.json
│       │   ├── file-cog.json
│       │   ├── file-diff.json
│       │   ├── file-digit.json
│       │   ├── file-down.json
│       │   ├── file-exclamation-point.json
│       │   ├── file-headphone.json
│       │   ├── file-heart.json
│       │   ├── file-image.json
│       │   ├── file-input.json
│       │   ├── file-key.json
│       │   ├── file-lock.json
│       │   ├── file-minus-corner.json
│       │   ├── file-minus.json
│       │   ├── file-music.json
│       │   ├── file-output.json
│       │   ├── file-pen-line.json
│       │   ├── file-pen.json
│       │   ├── file-play.json
│       │   ├── file-plus-corner.json
│       │   ├── file-plus.json
│       │   ├── file-question-mark.json
│       │   ├── file-scan.json
│       │   ├── file-search-corner.json
│       │   ├── file-search.json
│       │   ├── file-signal.json
│       │   ├── file-sliders.json
│       │   ├── file-spreadsheet.json
│       │   ├── file-stack.json
│       │   ├── file-symlink.json
│       │   ├── file-terminal.json
│       │   ├── file-text.json
│       │   ├── file-type-corner.json
│       │   ├── file-type.json
│       │   ├── file-up.json
│       │   ├── file-user.json
│       │   ├── file-video-camera.json
│       │   ├── file-volume.json
│       │   ├── file-x-corner.json
│       │   ├── file-x.json
│       │   ├── file.json
│       │   ├── files.json
│       │   ├── film.json
│       │   ├── fingerprint-pattern.json
│       │   ├── fire-extinguisher.json
│       │   ├── fish-off.json
│       │   ├── fish-symbol.json
│       │   ├── fish.json
│       │   ├── fishing-hook.json
│       │   ├── fishing-rod.json
│       │   ├── flag-off.json
│       │   ├── flag-triangle-left.json
│       │   ├── flag-triangle-right.json
│       │   ├── flag.json
│       │   ├── flame-kindling.json
│       │   ├── flame.json
│       │   ├── flashlight-off.json
│       │   ├── flashlight.json
│       │   ├── flask-conical-off.json
│       │   ├── flask-conical.json
│       │   ├── flask-round.json
│       │   ├── flip-horizontal-2.json
│       │   ├── flip-vertical-2.json
│       │   ├── flower-2.json
│       │   ├── flower.json
│       │   ├── focus.json
│       │   ├── fold-horizontal.json
│       │   ├── fold-vertical.json
│       │   ├── folder-archive.json
│       │   ├── folder-bookmark.json
│       │   ├── folder-check.json
│       │   ├── folder-clock.json
│       │   ├── folder-closed.json
│       │   ├── folder-code.json
│       │   ├── folder-cog.json
│       │   ├── folder-dot.json
│       │   ├── folder-down.json
│       │   ├── folder-git-2.json
│       │   ├── folder-git.json
│       │   ├── folder-heart.json
│       │   ├── folder-input.json
│       │   ├── folder-kanban.json
│       │   ├── folder-key.json
│       │   ├── folder-lock.json
│       │   ├── folder-minus.json
│       │   ├── folder-open-dot.json
│       │   ├── folder-open.json
│       │   ├── folder-output.json
│       │   ├── folder-pen.json
│       │   ├── folder-plus.json
│       │   ├── folder-root.json
│       │   ├── folder-search-2.json
│       │   ├── folder-search.json
│       │   ├── folder-symlink.json
│       │   ├── folder-sync.json
│       │   ├── folder-tree.json
│       │   ├── folder-up.json
│       │   ├── folder-x.json
│       │   ├── folder.json
│       │   ├── folders.json
│       │   ├── footprints.json
│       │   ├── forklift.json
│       │   ├── form.json
│       │   ├── forward.json
│       │   ├── frame.json
│       │   ├── frown.json
│       │   ├── fuel.json
│       │   ├── fullscreen.json
│       │   ├── funnel-plus.json
│       │   ├── funnel-x.json
│       │   ├── funnel.json
│       │   ├── gallery-horizontal-end.json
│       │   ├── gallery-horizontal.json
│       │   ├── gallery-thumbnails.json
│       │   ├── gallery-vertical-end.json
│       │   ├── gallery-vertical.json
│       │   ├── gamepad-2.json
│       │   ├── gamepad-directional.json
│       │   ├── gamepad.json
│       │   ├── gauge.json
│       │   ├── gavel.json
│       │   ├── gem.json
│       │   ├── georgian-lari.json
│       │   ├── ghost.json
│       │   ├── gift.json
│       │   ├── git-branch-minus.json
│       │   ├── git-branch-plus.json
│       │   ├── git-branch.json
│       │   ├── git-commit-horizontal.json
│       │   ├── git-commit-vertical.json
│       │   ├── git-compare-arrows.json
│       │   ├── git-compare.json
│       │   ├── git-fork.json
│       │   ├── git-graph.json
│       │   ├── git-merge-conflict.json
│       │   ├── git-merge.json
│       │   ├── git-pull-request-arrow.json
│       │   ├── git-pull-request-closed.json
│       │   ├── git-pull-request-create-arrow.json
│       │   ├── git-pull-request-create.json
│       │   ├── git-pull-request-draft.json
│       │   ├── git-pull-request.json
│       │   ├── glass-water.json
│       │   ├── glasses.json
│       │   ├── globe-check.json
│       │   ├── globe-lock.json
│       │   ├── globe-off.json
│       │   ├── globe-x.json
│       │   ├── globe.json
│       │   ├── goal.json
│       │   ├── gpu.json
│       │   ├── graduation-cap.json
│       │   ├── grape.json
│       │   ├── grid-2x2-check.json
│       │   ├── grid-2x2-plus.json
│       │   ├── grid-2x2-x.json
│       │   ├── grid-2x2.json
│       │   ├── grid-3x2.json
│       │   ├── grid-3x3.json
│       │   ├── grip-horizontal.json
│       │   ├── grip-vertical.json
│       │   ├── grip.json
│       │   ├── group.json
│       │   ├── guitar.json
│       │   ├── ham.json
│       │   ├── hamburger.json
│       │   ├── hammer.json
│       │   ├── hand-coins.json
│       │   ├── hand-fist.json
│       │   ├── hand-grab.json
│       │   ├── hand-heart.json
│       │   ├── hand-helping.json
│       │   ├── hand-metal.json
│       │   ├── hand-platter.json
│       │   ├── hand.json
│       │   ├── handbag.json
│       │   ├── handshake.json
│       │   ├── hard-drive-download.json
│       │   ├── hard-drive-upload.json
│       │   ├── hard-drive.json
│       │   ├── hard-hat.json
│       │   ├── hash.json
│       │   ├── hat-glasses.json
│       │   ├── haze.json
│       │   ├── hd.json
│       │   ├── hdmi-port.json
│       │   ├── heading-1.json
│       │   ├── heading-2.json
│       │   ├── heading-3.json
│       │   ├── heading-4.json
│       │   ├── heading-5.json
│       │   ├── heading-6.json
│       │   ├── heading.json
│       │   ├── headphone-off.json
│       │   ├── headphones.json
│       │   ├── headset.json
│       │   ├── heart-crack.json
│       │   ├── heart-handshake.json
│       │   ├── heart-minus.json
│       │   ├── heart-off.json
│       │   ├── heart-plus.json
│       │   ├── heart-pulse.json
│       │   ├── heart-x.json
│       │   ├── heart.json
│       │   ├── heater.json
│       │   ├── helicopter.json
│       │   ├── hexagon.json
│       │   ├── highlighter.json
│       │   ├── hop-off.json
│       │   ├── hop.json
│       │   ├── hospital.json
│       │   ├── hotel.json
│       │   ├── hourglass.json
│       │   ├── house-heart.json
│       │   ├── house-plug.json
│       │   ├── house-plus.json
│       │   ├── house-wifi.json
│       │   ├── house.json
│       │   ├── ice-cream-bowl.json
│       │   ├── ice-cream-cone.json
│       │   ├── id-card-lanyard.json
│       │   ├── id-card.json
│       │   ├── image-down.json
│       │   ├── image-minus.json
│       │   ├── image-off.json
│       │   ├── image-play.json
│       │   ├── image-plus.json
│       │   ├── image-up.json
│       │   ├── image-upscale.json
│       │   ├── image.json
│       │   ├── images.json
│       │   ├── import.json
│       │   ├── inbox.json
│       │   ├── indian-rupee.json
│       │   ├── infinity.json
│       │   ├── info.json
│       │   ├── inspection-panel.json
│       │   ├── italic.json
│       │   ├── iteration-ccw.json
│       │   ├── iteration-cw.json
│       │   ├── japanese-yen.json
│       │   ├── joystick.json
│       │   ├── kanban.json
│       │   ├── kayak.json
│       │   ├── key-round.json
│       │   ├── key-square.json
│       │   ├── key.json
│       │   ├── keyboard-music.json
│       │   ├── keyboard-off.json
│       │   ├── keyboard.json
│       │   ├── lamp-ceiling.json
│       │   ├── lamp-desk.json
│       │   ├── lamp-floor.json
│       │   ├── lamp-wall-down.json
│       │   ├── lamp-wall-up.json
│       │   ├── lamp.json
│       │   ├── land-plot.json
│       │   ├── landmark.json
│       │   ├── languages.json
│       │   ├── laptop-minimal-check.json
│       │   ├── laptop-minimal.json
│       │   ├── laptop.json
│       │   ├── lasso-select.json
│       │   ├── lasso.json
│       │   ├── laugh.json
│       │   ├── layers-2.json
│       │   ├── layers-minus.json
│       │   ├── layers-plus.json
│       │   ├── layers.json
│       │   ├── layout-dashboard.json
│       │   ├── layout-grid.json
│       │   ├── layout-list.json
│       │   ├── layout-panel-left.json
│       │   ├── layout-panel-top.json
│       │   ├── layout-template.json
│       │   ├── leaf.json
│       │   ├── leafy-green.json
│       │   ├── lectern.json
│       │   ├── lens-concave.json
│       │   ├── lens-convex.json
│       │   ├── library-big.json
│       │   ├── library.json
│       │   ├── life-buoy.json
│       │   ├── ligature.json
│       │   ├── lightbulb-off.json
│       │   ├── lightbulb.json
│       │   ├── line-dot-right-horizontal.json
│       │   ├── line-squiggle.json
│       │   ├── line-style.json
│       │   ├── link-2-off.json
│       │   ├── link-2.json
│       │   ├── link.json
│       │   ├── list-check.json
│       │   ├── list-checks.json
│       │   ├── list-chevrons-down-up.json
│       │   ├── list-chevrons-up-down.json
│       │   ├── list-collapse.json
│       │   ├── list-end.json
│       │   ├── list-filter-plus.json
│       │   ├── list-filter.json
│       │   ├── list-indent-decrease.json
│       │   ├── list-indent-increase.json
│       │   ├── list-minus.json
│       │   ├── list-music.json
│       │   ├── list-ordered.json
│       │   ├── list-plus.json
│       │   ├── list-restart.json
│       │   ├── list-sort-ascending.json
│       │   ├── list-sort-descending.json
│       │   ├── list-start.json
│       │   ├── list-todo.json
│       │   ├── list-tree.json
│       │   ├── list-video.json
│       │   ├── list-x.json
│       │   ├── list.json
│       │   ├── loader-circle.json
│       │   ├── loader-pinwheel.json
│       │   ├── loader.json
│       │   ├── locate-fixed.json
│       │   ├── locate-off.json
│       │   ├── locate.json
│       │   ├── lock-keyhole-open.json
│       │   ├── lock-keyhole.json
│       │   ├── lock-open.json
│       │   ├── lock.json
│       │   ├── log-in.json
│       │   ├── log-out.json
│       │   ├── logs.json
│       │   ├── lollipop.json
│       │   ├── luggage.json
│       │   ├── magnet.json
│       │   ├── mail-check.json
│       │   ├── mail-minus.json
│       │   ├── mail-open.json
│       │   ├── mail-plus.json
│       │   ├── mail-question-mark.json
│       │   ├── mail-search.json
│       │   ├── mail-warning.json
│       │   ├── mail-x.json
│       │   ├── mail.json
│       │   ├── mailbox.json
│       │   ├── mails.json
│       │   ├── map-minus.json
│       │   ├── map-pin-check-inside.json
│       │   ├── map-pin-check.json
│       │   ├── map-pin-house.json
│       │   ├── map-pin-minus-inside.json
│       │   ├── map-pin-minus.json
│       │   ├── map-pin-off.json
│       │   ├── map-pin-pen.json
│       │   ├── map-pin-plus-inside.json
│       │   ├── map-pin-plus.json
│       │   ├── map-pin-search.json
│       │   ├── map-pin-x-inside.json
│       │   ├── map-pin-x.json
│       │   ├── map-pin.json
│       │   ├── map-pinned.json
│       │   ├── map-plus.json
│       │   ├── map.json
│       │   ├── mars-stroke.json
│       │   ├── mars.json
│       │   ├── martini.json
│       │   ├── maximize-2.json
│       │   ├── maximize.json
│       │   ├── medal.json
│       │   ├── megaphone-off.json
│       │   ├── megaphone.json
│       │   ├── meh.json
│       │   ├── memory-stick.json
│       │   ├── menu.json
│       │   ├── merge.json
│       │   ├── message-circle-check.json
│       │   ├── message-circle-code.json
│       │   ├── message-circle-dashed.json
│       │   ├── message-circle-heart.json
│       │   ├── message-circle-more.json
│       │   ├── message-circle-off.json
│       │   ├── message-circle-plus.json
│       │   ├── message-circle-question-mark.json
│       │   ├── message-circle-reply.json
│       │   ├── message-circle-warning.json
│       │   ├── message-circle-x.json
│       │   ├── message-circle.json
│       │   ├── message-square-check.json
│       │   ├── message-square-code.json
│       │   ├── message-square-dashed.json
│       │   ├── message-square-diff.json
│       │   ├── message-square-dot.json
│       │   ├── message-square-heart.json
│       │   ├── message-square-lock.json
│       │   ├── message-square-more.json
│       │   ├── message-square-off.json
│       │   ├── message-square-plus.json
│       │   ├── message-square-quote.json
│       │   ├── message-square-reply.json
│       │   ├── message-square-share.json
│       │   ├── message-square-text.json
│       │   ├── message-square-warning.json
│       │   ├── message-square-x.json
│       │   ├── message-square.json
│       │   ├── messages-square.json
│       │   ├── metronome.json
│       │   ├── mic-off.json
│       │   ├── mic-vocal.json
│       │   ├── mic.json
│       │   ├── microchip.json
│       │   ├── microscope.json
│       │   ├── microwave.json
│       │   ├── milestone.json
│       │   ├── milk-off.json
│       │   ├── milk.json
│       │   ├── minimize-2.json
│       │   ├── minimize.json
│       │   ├── minus.json
│       │   ├── mirror-rectangular.json
│       │   ├── mirror-round.json
│       │   ├── monitor-check.json
│       │   ├── monitor-cloud.json
│       │   ├── monitor-cog.json
│       │   ├── monitor-dot.json
│       │   ├── monitor-down.json
│       │   ├── monitor-off.json
│       │   ├── monitor-pause.json
│       │   ├── monitor-play.json
│       │   ├── monitor-smartphone.json
│       │   ├── monitor-speaker.json
│       │   ├── monitor-stop.json
│       │   ├── monitor-up.json
│       │   ├── monitor-x.json
│       │   ├── monitor.json
│       │   ├── moon-star.json
│       │   ├── moon.json
│       │   ├── mosque.json
│       │   ├── motorbike.json
│       │   ├── mountain-snow.json
│       │   ├── mountain.json
│       │   ├── mouse-left.json
│       │   ├── mouse-off.json
│       │   ├── mouse-pointer-2-off.json
│       │   ├── mouse-pointer-2.json
│       │   ├── mouse-pointer-ban.json
│       │   ├── mouse-pointer-click.json
│       │   ├── mouse-pointer.json
│       │   ├── mouse-right.json
│       │   ├── mouse.json
│       │   ├── move-3d.json
│       │   ├── move-diagonal-2.json
│       │   ├── move-diagonal.json
│       │   ├── move-down-left.json
│       │   ├── move-down-right.json
│       │   ├── move-down.json
│       │   ├── move-horizontal.json
│       │   ├── move-left.json
│       │   ├── move-right.json
│       │   ├── move-up-left.json
│       │   ├── move-up-right.json
│       │   ├── move-up.json
│       │   ├── move-vertical.json
│       │   ├── move.json
│       │   ├── music-2.json
│       │   ├── music-3.json
│       │   ├── music-4.json
│       │   ├── music.json
│       │   ├── navigation-2-off.json
│       │   ├── navigation-2.json
│       │   ├── navigation-off.json
│       │   ├── navigation.json
│       │   ├── network.json
│       │   ├── newspaper.json
│       │   ├── nfc.json
│       │   ├── non-binary.json
│       │   ├── notebook-pen.json
│       │   ├── notebook-tabs.json
│       │   ├── notebook-text.json
│       │   ├── notebook.json
│       │   ├── notepad-text-dashed.json
│       │   ├── notepad-text.json
│       │   ├── nut-off.json
│       │   ├── nut.json
│       │   ├── octagon-alert.json
│       │   ├── octagon-minus.json
│       │   ├── octagon-pause.json
│       │   ├── octagon-x.json
│       │   ├── octagon.json
│       │   ├── omega.json
│       │   ├── option.json
│       │   ├── orbit.json
│       │   ├── origami.json
│       │   ├── package-2.json
│       │   ├── package-check.json
│       │   ├── package-minus.json
│       │   ├── package-open.json
│       │   ├── package-plus.json
│       │   ├── package-search.json
│       │   ├── package-x.json
│       │   ├── package.json
│       │   ├── paint-bucket.json
│       │   ├── paint-roller.json
│       │   ├── paintbrush-vertical.json
│       │   ├── paintbrush.json
│       │   ├── palette.json
│       │   ├── panda.json
│       │   ├── panel-bottom-close.json
│       │   ├── panel-bottom-dashed.json
│       │   ├── panel-bottom-open.json
│       │   ├── panel-bottom.json
│       │   ├── panel-left-close.json
│       │   ├── panel-left-dashed.json
│       │   ├── panel-left-open.json
│       │   ├── panel-left-right-dashed.json
│       │   ├── panel-left.json
│       │   ├── panel-right-close.json
│       │   ├── panel-right-dashed.json
│       │   ├── panel-right-open.json
│       │   ├── panel-right.json
│       │   ├── panel-top-bottom-dashed.json
│       │   ├── panel-top-close.json
│       │   ├── panel-top-dashed.json
│       │   ├── panel-top-open.json
│       │   ├── panel-top.json
│       │   ├── panels-left-bottom.json
│       │   ├── panels-right-bottom.json
│       │   ├── panels-top-left.json
│       │   ├── paper-bag.json
│       │   ├── paperclip.json
│       │   ├── parasol.json
│       │   ├── parentheses.json
│       │   ├── parking-meter.json
│       │   ├── party-popper.json
│       │   ├── pause.json
│       │   ├── paw-print.json
│       │   ├── pc-case.json
│       │   ├── pen-line.json
│       │   ├── pen-off.json
│       │   ├── pen-tool.json
│       │   ├── pen.json
│       │   ├── pencil-line.json
│       │   ├── pencil-off.json
│       │   ├── pencil-ruler.json
│       │   ├── pencil-sparkles.json
│       │   ├── pencil.json
│       │   ├── pentagon.json
│       │   ├── percent.json
│       │   ├── person-standing.json
│       │   ├── phi.json
│       │   ├── philippine-peso.json
│       │   ├── phone-call.json
│       │   ├── phone-forwarded.json
│       │   ├── phone-incoming.json
│       │   ├── phone-missed.json
│       │   ├── phone-off.json
│       │   ├── phone-outgoing.json
│       │   ├── phone.json
│       │   ├── pi.json
│       │   ├── piano.json
│       │   ├── pickaxe.json
│       │   ├── picture-in-picture-2.json
│       │   ├── picture-in-picture.json
│       │   ├── piggy-bank.json
│       │   ├── pilcrow-left.json
│       │   ├── pilcrow-right.json
│       │   ├── pilcrow.json
│       │   ├── pill-bottle.json
│       │   ├── pill.json
│       │   ├── pin-off.json
│       │   ├── pin.json
│       │   ├── pipette.json
│       │   ├── pizza.json
│       │   ├── plane-landing.json
│       │   ├── plane-takeoff.json
│       │   ├── plane.json
│       │   ├── play-off.json
│       │   ├── play.json
│       │   ├── plug-2.json
│       │   ├── plug-zap.json
│       │   ├── plug.json
│       │   ├── plus.json
│       │   ├── pocket-knife.json
│       │   ├── podcast.json
│       │   ├── podium.json
│       │   ├── pointer-off.json
│       │   ├── pointer.json
│       │   ├── popcorn.json
│       │   ├── popsicle.json
│       │   ├── pound-sterling.json
│       │   ├── power-off.json
│       │   ├── power.json
│       │   ├── presentation.json
│       │   ├── printer-check.json
│       │   ├── printer-x.json
│       │   ├── printer.json
│       │   ├── projector.json
│       │   ├── proportions.json
│       │   ├── puzzle.json
│       │   ├── pyramid.json
│       │   ├── qr-code.json
│       │   ├── quote.json
│       │   ├── rabbit.json
│       │   ├── radar.json
│       │   ├── radiation.json
│       │   ├── radical.json
│       │   ├── radio-off.json
│       │   ├── radio-receiver.json
│       │   ├── radio-tower.json
│       │   ├── radio.json
│       │   ├── radius.json
│       │   ├── rainbow.json
│       │   ├── rat.json
│       │   ├── ratio.json
│       │   ├── receipt-cent.json
│       │   ├── receipt-euro.json
│       │   ├── receipt-indian-rupee.json
│       │   ├── receipt-japanese-yen.json
│       │   ├── receipt-pound-sterling.json
│       │   ├── receipt-russian-ruble.json
│       │   ├── receipt-swiss-franc.json
│       │   ├── receipt-text.json
│       │   ├── receipt-turkish-lira.json
│       │   ├── receipt.json
│       │   ├── rectangle-circle.json
│       │   ├── rectangle-ellipsis.json
│       │   ├── rectangle-goggles.json
│       │   ├── rectangle-horizontal.json
│       │   ├── rectangle-vertical.json
│       │   ├── recycle.json
│       │   ├── redo-2.json
│       │   ├── redo-dot.json
│       │   ├── redo.json
│       │   ├── refresh-ccw-dot.json
│       │   ├── refresh-ccw.json
│       │   ├── refresh-cw-off.json
│       │   ├── refresh-cw.json
│       │   ├── refrigerator.json
│       │   ├── regex.json
│       │   ├── remove-formatting.json
│       │   ├── repeat-1.json
│       │   ├── repeat-2.json
│       │   ├── repeat-off.json
│       │   ├── repeat.json
│       │   ├── replace-all.json
│       │   ├── replace.json
│       │   ├── reply-all.json
│       │   ├── reply.json
│       │   ├── rewind.json
│       │   ├── ribbon.json
│       │   ├── road.json
│       │   ├── rocket.json
│       │   ├── rocking-chair.json
│       │   ├── roller-coaster.json
│       │   ├── rose.json
│       │   ├── rotate-3d.json
│       │   ├── rotate-ccw-clock.json
│       │   ├── rotate-ccw-key.json
│       │   ├── rotate-ccw-square.json
│       │   ├── rotate-ccw.json
│       │   ├── rotate-cw-fading-clock.json
│       │   ├── rotate-cw-square.json
│       │   ├── rotate-cw.json
│       │   ├── route-off.json
│       │   ├── route.json
│       │   ├── router.json
│       │   ├── rows-2.json
│       │   ├── rows-3.json
│       │   ├── rows-4.json
│       │   ├── rss.json
│       │   ├── ruler-dimension-line.json
│       │   ├── ruler.json
│       │   ├── russian-ruble.json
│       │   ├── sailboat.json
│       │   ├── salad.json
│       │   ├── sandwich.json
│       │   ├── satellite-dish.json
│       │   ├── satellite.json
│       │   ├── saudi-riyal.json
│       │   ├── save-all.json
│       │   ├── save-check.json
│       │   ├── save-off.json
│       │   ├── save-pen.json
│       │   ├── save-plus.json
│       │   ├── save.json
│       │   ├── scale-3d.json
│       │   ├── scale.json
│       │   ├── scaling.json
│       │   ├── scan-barcode.json
│       │   ├── scan-box.json
│       │   ├── scan-eye.json
│       │   ├── scan-face.json
│       │   ├── scan-heart.json
│       │   ├── scan-line.json
│       │   ├── scan-qr-code.json
│       │   ├── scan-search.json
│       │   ├── scan-square.json
│       │   ├── scan-text.json
│       │   ├── scan.json
│       │   ├── school.json
│       │   ├── scissors-line-dashed.json
│       │   ├── scissors.json
│       │   ├── scooter.json
│       │   ├── screen-share-off.json
│       │   ├── screen-share.json
│       │   ├── scroll-text.json
│       │   ├── scroll.json
│       │   ├── search-alert.json
│       │   ├── search-check.json
│       │   ├── search-code.json
│       │   ├── search-slash.json
│       │   ├── search-x.json
│       │   ├── search.json
│       │   ├── section.json
│       │   ├── send-horizontal.json
│       │   ├── send-to-back.json
│       │   ├── send.json
│       │   ├── separator-horizontal.json
│       │   ├── separator-vertical.json
│       │   ├── server-cog.json
│       │   ├── server-crash.json
│       │   ├── server-off.json
│       │   ├── server-plus.json
│       │   ├── server.json
│       │   ├── settings-2.json
│       │   ├── settings.json
│       │   ├── shapes.json
│       │   ├── share-2.json
│       │   ├── share.json
│       │   ├── sheet.json
│       │   ├── shell.json
│       │   ├── shelving-unit.json
│       │   ├── shield-alert.json
│       │   ├── shield-ban.json
│       │   ├── shield-check.json
│       │   ├── shield-cog-corner.json
│       │   ├── shield-cog.json
│       │   ├── shield-ellipsis.json
│       │   ├── shield-half.json
│       │   ├── shield-keyhole.json
│       │   ├── shield-minus.json
│       │   ├── shield-off.json
│       │   ├── shield-plus.json
│       │   ├── shield-question-mark.json
│       │   ├── shield-user.json
│       │   ├── shield-x.json
│       │   ├── shield.json
│       │   ├── ship-wheel.json
│       │   ├── ship.json
│       │   ├── shirt.json
│       │   ├── shopping-bag.json
│       │   ├── shopping-basket.json
│       │   ├── shopping-cart.json
│       │   ├── shovel.json
│       │   ├── shower-head.json
│       │   ├── shredder.json
│       │   ├── shrimp.json
│       │   ├── shrink.json
│       │   ├── shrub.json
│       │   ├── shuffle.json
│       │   ├── sigma.json
│       │   ├── signal-high.json
│       │   ├── signal-low.json
│       │   ├── signal-medium.json
│       │   ├── signal-zero.json
│       │   ├── signal.json
│       │   ├── signature.json
│       │   ├── signpost-big.json
│       │   ├── signpost.json
│       │   ├── siren.json
│       │   ├── skip-back.json
│       │   ├── skip-forward.json
│       │   ├── skull.json
│       │   ├── slash.json
│       │   ├── slice.json
│       │   ├── sliders-horizontal.json
│       │   ├── sliders-vertical.json
│       │   ├── smartphone-charging.json
│       │   ├── smartphone-nfc.json
│       │   ├── smartphone.json
│       │   ├── smile-plus.json
│       │   ├── smile.json
│       │   ├── snail.json
│       │   ├── snowflake.json
│       │   ├── soap-dispenser-droplet.json
│       │   ├── sofa.json
│       │   ├── solar-panel.json
│       │   ├── soup.json
│       │   ├── space.json
│       │   ├── spade.json
│       │   ├── sparkle.json
│       │   ├── sparkles.json
│       │   ├── speaker.json
│       │   ├── speech.json
│       │   ├── spell-check-2.json
│       │   ├── spell-check.json
│       │   ├── spline-pointer.json
│       │   ├── spline.json
│       │   ├── split.json
│       │   ├── spool.json
│       │   ├── sport-shoe.json
│       │   ├── spotlight.json
│       │   ├── spray-can.json
│       │   ├── sprout.json
│       │   ├── square-activity.json
│       │   ├── square-arrow-down-left.json
│       │   ├── square-arrow-down-right.json
│       │   ├── square-arrow-down.json
│       │   ├── square-arrow-left.json
│       │   ├── square-arrow-out-down-left.json
│       │   ├── square-arrow-out-down-right.json
│       │   ├── square-arrow-out-up-left.json
│       │   ├── square-arrow-out-up-right.json
│       │   ├── square-arrow-right-enter.json
│       │   ├── square-arrow-right-exit.json
│       │   ├── square-arrow-right.json
│       │   ├── square-arrow-up-left.json
│       │   ├── square-arrow-up-right.json
│       │   ├── square-arrow-up.json
│       │   ├── square-asterisk.json
│       │   ├── square-bottom-dashed-scissors.json
│       │   ├── square-centerline-dashed-horizontal.json
│       │   ├── square-centerline-dashed-vertical.json
│       │   ├── square-chart-gantt.json
│       │   ├── square-check-big.json
│       │   ├── square-check.json
│       │   ├── square-chevron-down.json
│       │   ├── square-chevron-left.json
│       │   ├── square-chevron-right.json
│       │   ├── square-chevron-up.json
│       │   ├── square-code.json
│       │   ├── square-dashed-bottom-code.json
│       │   ├── square-dashed-bottom.json
│       │   ├── square-dashed-kanban.json
│       │   ├── square-dashed-mouse-pointer.json
│       │   ├── square-dashed-text.json
│       │   ├── square-dashed-top-solid.json
│       │   ├── square-dashed.json
│       │   ├── square-divide.json
│       │   ├── square-dot.json
│       │   ├── square-equal.json
│       │   ├── square-function.json
│       │   ├── square-kanban.json
│       │   ├── square-library.json
│       │   ├── square-m.json
│       │   ├── square-menu.json
│       │   ├── square-minus.json
│       │   ├── square-mouse-pointer.json
│       │   ├── square-off.json
│       │   ├── square-parking-off.json
│       │   ├── square-parking.json
│       │   ├── square-pause.json
│       │   ├── square-pen.json
│       │   ├── square-percent.json
│       │   ├── square-pi.json
│       │   ├── square-pilcrow.json
│       │   ├── square-play.json
│       │   ├── square-plus.json
│       │   ├── square-power.json
│       │   ├── square-radical.json
│       │   ├── square-round-corner.json
│       │   ├── square-scissors.json
│       │   ├── square-sigma.json
│       │   ├── square-slash.json
│       │   ├── square-split-horizontal.json
│       │   ├── square-split-vertical.json
│       │   ├── square-square.json
│       │   ├── square-stack.json
│       │   ├── square-star.json
│       │   ├── square-stop.json
│       │   ├── square-terminal.json
│       │   ├── square-user-round.json
│       │   ├── square-user.json
│       │   ├── square-x.json
│       │   ├── square.json
│       │   ├── squares-exclude.json
│       │   ├── squares-intersect.json
│       │   ├── squares-subtract.json
│       │   ├── squares-unite.json
│       │   ├── squircle-dashed.json
│       │   ├── squircle.json
│       │   ├── squirrel.json
│       │   ├── stamp.json
│       │   ├── star-check.json
│       │   ├── star-half.json
│       │   ├── star-minus.json
│       │   ├── star-off.json
│       │   ├── star-plus.json
│       │   ├── star-x.json
│       │   ├── star.json
│       │   ├── step-back.json
│       │   ├── step-forward.json
│       │   ├── stethoscope.json
│       │   ├── sticker.json
│       │   ├── sticky-note-check.json
│       │   ├── sticky-note-minus.json
│       │   ├── sticky-note-off.json
│       │   ├── sticky-note-plus.json
│       │   ├── sticky-note-x.json
│       │   ├── sticky-note.json
│       │   ├── sticky-notes.json
│       │   ├── stone.json
│       │   ├── store.json
│       │   ├── stretch-horizontal.json
│       │   ├── stretch-vertical.json
│       │   ├── strikethrough.json
│       │   ├── subscript.json
│       │   ├── summary.json
│       │   ├── sun-dim.json
│       │   ├── sun-medium.json
│       │   ├── sun-moon.json
│       │   ├── sun-snow.json
│       │   ├── sun.json
│       │   ├── sunrise.json
│       │   ├── sunset.json
│       │   ├── superscript.json
│       │   ├── swatch-book.json
│       │   ├── swiss-franc.json
│       │   ├── switch-camera.json
│       │   ├── sword.json
│       │   ├── swords.json
│       │   ├── syringe.json
│       │   ├── table-2.json
│       │   ├── table-cells-merge.json
│       │   ├── table-cells-split.json
│       │   ├── table-columns-split.json
│       │   ├── table-of-contents.json
│       │   ├── table-properties.json
│       │   ├── table-rows-split.json
│       │   ├── table.json
│       │   ├── tablet-smartphone.json
│       │   ├── tablet.json
│       │   ├── tablets.json
│       │   ├── tag-plus.json
│       │   ├── tag-x.json
│       │   ├── tag.json
│       │   ├── tags.json
│       │   ├── tally-1.json
│       │   ├── tally-2.json
│       │   ├── tally-3.json
│       │   ├── tally-4.json
│       │   ├── tally-5.json
│       │   ├── tangent.json
│       │   ├── target.json
│       │   ├── telescope.json
│       │   ├── tent-tree.json
│       │   ├── tent.json
│       │   ├── terminal.json
│       │   ├── test-tube-diagonal.json
│       │   ├── test-tube.json
│       │   ├── test-tubes.json
│       │   ├── text-align-center.json
│       │   ├── text-align-end.json
│       │   ├── text-align-justify.json
│       │   ├── text-align-start.json
│       │   ├── text-cursor-input.json
│       │   ├── text-cursor.json
│       │   ├── text-initial.json
│       │   ├── text-quote.json
│       │   ├── text-search.json
│       │   ├── text-wrap.json
│       │   ├── theater.json
│       │   ├── thermometer-snowflake.json
│       │   ├── thermometer-sun.json
│       │   ├── thermometer.json
│       │   ├── thumbs-down.json
│       │   ├── thumbs-up.json
│       │   ├── ticket-check.json
│       │   ├── ticket-minus.json
│       │   ├── ticket-percent.json
│       │   ├── ticket-plus.json
│       │   ├── ticket-slash.json
│       │   ├── ticket-x.json
│       │   ├── ticket.json
│       │   ├── tickets-plane.json
│       │   ├── tickets.json
│       │   ├── timeline.json
│       │   ├── timer-off.json
│       │   ├── timer-reset.json
│       │   ├── timer.json
│       │   ├── toggle-left.json
│       │   ├── toggle-right.json
│       │   ├── toilet.json
│       │   ├── tool-case.json
│       │   ├── toolbox.json
│       │   ├── tornado.json
│       │   ├── torus.json
│       │   ├── touchpad-off.json
│       │   ├── touchpad.json
│       │   ├── towel-rack.json
│       │   ├── tower-control.json
│       │   ├── toy-brick.json
│       │   ├── tractor.json
│       │   ├── traffic-cone.json
│       │   ├── train-front-tunnel.json
│       │   ├── train-front.json
│       │   ├── train-track.json
│       │   ├── tram-front.json
│       │   ├── transgender.json
│       │   ├── trash-2.json
│       │   ├── trash.json
│       │   ├── tree-deciduous.json
│       │   ├── tree-palm.json
│       │   ├── tree-pine.json
│       │   ├── trees.json
│       │   ├── trending-down.json
│       │   ├── trending-up-down.json
│       │   ├── trending-up.json
│       │   ├── triangle-alert.json
│       │   ├── triangle-dashed.json
│       │   ├── triangle-right.json
│       │   ├── triangle.json
│       │   ├── trophy.json
│       │   ├── truck-electric.json
│       │   ├── truck.json
│       │   ├── turkish-lira.json
│       │   ├── turntable.json
│       │   ├── turtle.json
│       │   ├── tv-minimal-play.json
│       │   ├── tv-minimal.json
│       │   ├── tv.json
│       │   ├── type-outline.json
│       │   ├── type.json
│       │   ├── umbrella-off.json
│       │   ├── umbrella.json
│       │   ├── underline.json
│       │   ├── undo-2.json
│       │   ├── undo-dot.json
│       │   ├── undo.json
│       │   ├── unfold-horizontal.json
│       │   ├── unfold-vertical.json
│       │   ├── ungroup.json
│       │   ├── university.json
│       │   ├── unlink-2.json
│       │   ├── unlink.json
│       │   ├── unplug.json
│       │   ├── upload.json
│       │   ├── usb.json
│       │   ├── user-check.json
│       │   ├── user-cog.json
│       │   ├── user-key.json
│       │   ├── user-lock.json
│       │   ├── user-minus.json
│       │   ├── user-pen.json
│       │   ├── user-plus.json
│       │   ├── user-round-arrow-left.json
│       │   ├── user-round-check.json
│       │   ├── user-round-cog.json
│       │   ├── user-round-key.json
│       │   ├── user-round-minus.json
│       │   ├── user-round-pen.json
│       │   ├── user-round-plus.json
│       │   ├── user-round-search.json
│       │   ├── user-round-x.json
│       │   ├── user-round.json
│       │   ├── user-search.json
│       │   ├── user-shield.json
│       │   ├── user-star.json
│       │   ├── user-x.json
│       │   ├── user.json
│       │   ├── users-round.json
│       │   ├── users.json
│       │   ├── utensils-crossed.json
│       │   ├── utensils.json
│       │   ├── utility-pole.json
│       │   ├── van.json
│       │   ├── variable.json
│       │   ├── vault.json
│       │   ├── vector-square.json
│       │   ├── vegan.json
│       │   ├── venetian-mask.json
│       │   ├── venus-and-mars.json
│       │   ├── venus.json
│       │   ├── vibrate-off.json
│       │   ├── vibrate.json
│       │   ├── video-off.json
│       │   ├── video.json
│       │   ├── videotape.json
│       │   ├── view.json
│       │   ├── voicemail.json
│       │   ├── volleyball.json
│       │   ├── volume-1.json
│       │   ├── volume-2.json
│       │   ├── volume-off.json
│       │   ├── volume-x.json
│       │   ├── volume.json
│       │   ├── vote.json
│       │   ├── wallet-cards.json
│       │   ├── wallet-minimal.json
│       │   ├── wallet.json
│       │   ├── wallpaper.json
│       │   ├── wand-sparkles.json
│       │   ├── wand.json
│       │   ├── warehouse.json
│       │   ├── washing-machine.json
│       │   ├── watch.json
│       │   ├── waves-arrow-down.json
│       │   ├── waves-arrow-up.json
│       │   ├── waves-horizontal.json
│       │   ├── waves-ladder.json
│       │   ├── waves-vertical.json
│       │   ├── waypoints.json
│       │   ├── webcam-off.json
│       │   ├── webcam.json
│       │   ├── webhook-off.json
│       │   ├── webhook.json
│       │   ├── weight-tilde.json
│       │   ├── weight.json
│       │   ├── wheat-off.json
│       │   ├── wheat.json
│       │   ├── whole-word.json
│       │   ├── wifi-cog.json
│       │   ├── wifi-high.json
│       │   ├── wifi-low.json
│       │   ├── wifi-off.json
│       │   ├── wifi-pen.json
│       │   ├── wifi-sync.json
│       │   ├── wifi-zero.json
│       │   ├── wifi.json
│       │   ├── wind-arrow-down.json
│       │   ├── wind.json
│       │   ├── wine-off.json
│       │   ├── wine.json
│       │   ├── workflow.json
│       │   ├── worm.json
│       │   ├── wrench-off.json
│       │   ├── wrench.json
│       │   ├── x-line-top.json
│       │   ├── x.json
│       │   ├── zap-off.json
│       │   ├── zap.json
│       │   ├── zodiac-aquarius.json
│       │   ├── zodiac-aries.json
│       │   ├── zodiac-cancer.json
│       │   ├── zodiac-capricorn.json
│       │   ├── zodiac-gemini.json
│       │   ├── zodiac-leo.json
│       │   ├── zodiac-libra.json
│       │   ├── zodiac-ophiuchus.json
│       │   ├── zodiac-pisces.json
│       │   ├── zodiac-sagittarius.json
│       │   ├── zodiac-scorpio.json
│       │   ├── zodiac-taurus.json
│       │   ├── zodiac-virgo.json
│       │   ├── zoom-in.json
│       │   ├── zoom-out.json
│       ├── LICENSE
│       └── README.md
├── agent-registry/
│   ├── LICENSE
│   ├── registry.json
│   └── schema.json
├── agent-runtime/
│   ├── src/
│   │   ├── family-registry.ts
│   │   ├── index.ts
│   │   ├── runtime.ts
│   │   ├── server-app.ts
│   │   ├── server-security.ts
│   │   ├── server.ts
│   │   └── types.ts
│   ├── tests/
│   │   ├── runtime.test.ts
│   │   └── server-app.test.ts
│   ├── eslint.config.mjs
│   ├── LICENSE
│   ├── package.json
│   ├── README.md
│   ├── tsconfig.build.json
│   ├── tsconfig.json
│   ├── tsup.config.ts
│   └── vitest.config.ts
├── conductor/
│   ├── src/
│   │   ├── conductor.ts
│   │   ├── index.ts
│   │   ├── pipeline.ts
│   │   └── types.ts
│   ├── tests/
│   │   └── conductor.test.ts
│   ├── eslint.config.mjs
│   ├── LICENSE
│   ├── package.json
│   ├── README.md
│   ├── tsconfig.json
│   ├── tsup.config.ts
│   └── vitest.config.ts
├── icons/
│   └── LICENSE
├── mcp-runtime/
│   ├── src/
│   │   ├── bridge.ts
│   │   ├── cowagent-bridge.ts
│   │   ├── index.ts
│   │   ├── runtime.ts
│   │   ├── server-app.ts
│   │   ├── server-security.ts
│   │   ├── server.ts
│   │   └── types.ts
│   ├── tests/
│   │   ├── bridge.test.ts
│   │   ├── coverage-gap.test.ts
│   │   ├── cowagent-bridge.test.ts
│   │   ├── runtime.test.ts
│   │   └── server-app.test.ts
│   ├── eslint.config.mjs
│   ├── LICENSE
│   ├── package.json
│   ├── README.md
│   ├── tsconfig.build.json
│   ├── tsconfig.json
│   ├── tsup.config.ts
│   └── vitest.config.ts
├── observability/
│   ├── src/
│   │   ├── health.ts
│   │   ├── index.ts
│   │   ├── logger.ts
│   │   ├── metrics.ts
│   │   ├── tracer.ts
│   │   └── types.ts
│   ├── tests/
│   │   └── observability.test.ts
│   ├── eslint.config.mjs
│   ├── LICENSE
│   ├── package.json
│   ├── README.md
│   ├── tsconfig.json
│   ├── tsup.config.ts
│   └── vitest.config.ts
├── orchestrator/
│   ├── src/
│   │   ├── decomposer.ts
│   │   ├── index.ts
│   │   ├── orchestrator.ts
│   │   ├── scheduler.ts
│   │   └── types.ts
│   ├── tests/
│   │   ├── ai-family-integration.test.ts
│   │   └── orchestrator.test.ts
│   ├── eslint.config.mjs
│   ├── LICENSE
│   ├── package.json
│   ├── README.md
│   ├── tsconfig.json
│   ├── tsup.config.ts
│   └── vitest.config.ts
├── plugin-marketplace/
│   ├── src/
│   │   ├── index.ts
│   │   ├── marketplace.ts
│   │   └── types.ts
│   ├── tests/
│   │   └── marketplace.test.ts
│   ├── eslint.config.mjs
│   ├── LICENSE
│   ├── package.json
│   ├── README.md
│   ├── tsconfig.json
│   ├── tsup.config.ts
│   └── vitest.config.ts
├── skill-gateway/
│   ├── src/
│   │   ├── middleware/
│   │   │   ├── auth.ts
│   │   │   ├── error-handler.ts
│   │   │   ├── logger.ts
│   │   │   ├── rate-limit-store.ts
│   │   │   └── security.ts
│   │   ├── routes/
│   │   │   ├── execute.ts
│   │   │   ├── health.ts
│   │   │   ├── registry.ts
│   │   │   └── skills.ts
│   │   ├── types/
│   │   │   └── ioredis.d.ts
│   │   ├── context.ts
│   │   ├── gateway.ts
│   │   ├── index.ts
│   │   ├── schemas.ts
│   │   ├── server.ts
│   │   └── types.ts
│   ├── tests/
│   │   ├── auth.test.ts
│   │   └── gateway.test.ts
│   ├── eslint.config.mjs
│   ├── LICENSE
│   ├── openapi.yaml
│   ├── package.json
│   ├── README.md
│   ├── tsconfig.json
│   ├── tsup.config.ts
│   └── vitest.config.ts
├── skill-registry/
│   ├── src/
│   │   ├── executor.ts
│   │   ├── frontmatter.ts
│   │   ├── index.ts
│   │   ├── loader.ts
│   │   ├── registry.ts
│   │   ├── types.ts
│   │   └── validator.ts
│   ├── tests/
│   │   ├── executor-security.test.ts
│   │   ├── executor.test.ts
│   │   ├── frontmatter.test.ts
│   │   ├── loader.test.ts
│   │   ├── registry.test.ts
│   │   └── validator.test.ts
│   ├── eslint.config.mjs
│   ├── LICENSE
│   ├── package.json
│   ├── README.md
│   ├── tsconfig.build.json
│   ├── tsconfig.json
│   ├── tsup.config.ts
│   └── vitest.config.ts
├── skill-sandbox/
│   ├── src/
│   │   ├── executor.ts
│   │   ├── index.ts
│   │   ├── sandbox.ts
│   │   ├── sanitizer.ts
│   │   ├── security.ts
│   │   └── types.ts
│   ├── tests/
│   │   ├── sandbox.test.ts
│   │   └── security.test.ts
│   ├── eslint.config.mjs
│   ├── LICENSE
│   ├── package.json
│   ├── README.md
│   ├── tsconfig.build.json
│   ├── tsconfig.json
│   ├── tsup.config.ts
│   └── vitest.config.ts
├── store/
│   ├── src/
│   │   ├── file-store.ts
│   │   ├── index.ts
│   │   ├── memory-store.ts
│   │   ├── redis-store.ts
│   │   └── types.ts
│   ├── tests/
│   │   └── store.test.ts
│   ├── eslint.config.mjs
│   ├── package.json
│   ├── README.md
│   ├── tsconfig.build.json
│   ├── tsconfig.json
│   ├── tsup.config.ts
│   └── vitest.config.ts
├── yyc3-cli/
│   ├── __tests__/
│   │   ├── cli.test.js
│   │   ├── doctor.test.js
│   │   ├── integration.test.js
│   │   ├── performance.test.js
│   │   ├── skills-graph.test.js
│   │   ├── skills-mcp-export.test.js
│   │   └── skills-scorer.test.js
│   ├── .clinerules/
│   │   └── YYC3团队脚本标准规范模版.md
│   ├── .git-hooks/
│   │   └── pre-push
│   ├── .github/
│   │   ├── workflows/
│   │   │   ├── ci-cd-pipeline.yml
│   │   │   └── permissions.yml
│   │   └── copilot-instructions.md
│   ├── .husky/
│   │   ├── commit-msg
│   │   └── pre-commit
│   ├── .vscode/
│   │   ├── extensions.json
│   │   ├── launch.json
│   │   ├── settings.json
│   │   ├── tasks.json
│   ├── bin/
│   │   └── yyc3-cli.js
│   ├── claude/
│   │   ├── Claude-Agentic组件选择指南与Researc-Agent示例.md
│   │   ├── Claude-Code实用小技巧.md
│   │   ├── claude-Skill.md
│   │   ├── Claude-Skill从创建到优化的终极指南.md
│   │   ├── claude.md
│   │   ├── 命令.md
│   │   ├── 如何使用CLAUDE将Claude-Code的工作效率发挥到极致.md
│   │   └── 理解Claude-Agentic生态.md
│   ├── config/
│   │   ├── defaults/
│   │   │   ├── .editorconfig
│   │   │   ├── .eslintignore
│   │   │   ├── .eslintrc.js
│   │   │   ├── .prettierrc
│   │   │   ├── commitlint.config.js
│   │   │   ├── husky.config.js
│   │   │   ├── lint-staged.config.js
│   │   │   └── tsconfig.json
│   │   ├── environments/
│   │   ├── security/
│   │   │   ├── access-control.json
│   │   │   ├── mcp-access-rules.json
│   │   │   ├── mcp-audit-log.yml
│   │   │   ├── mcp-roles.json
│   │   │   ├── mcp.config.js
│   │   │   └── rbac.config.js
│   │   └── services/
│   │       ├── .docker-permissions
│   │       ├── .dockerignore
│   │       ├── docker-compose.permissions.yml
│   │       ├── docker-compose.yml
│   │       ├── Dockerfile
│   ├── docs/
│   │   ├── YYC3-CLI-API-文档/
│   │   │   └── YYC3-CLI-API-文档.md
│   │   ├── YYC3-CLI-使用指南/
│   │   │   ├── YYC3-CLI-初始化.md
│   │   │   ├── YYC3-CLI-初始脚本.md
│   │   │   ├── YYC3-CLI-定义解析.md
│   │   │   ├── YYC3-CLI-文字示例.md
│   │   │   ├── YYC3-CLI-本地部署.md
│   │   │   ├── YYC3-CLI-版本分析.md
│   │   │   ├── YYC3-CLI-紧急修复.md
│   │   │   ├── YYC3-CLI-维护指南.md
│   │   │   ├── YYC3-CLI-脚本审核.md
│   │   │   ├── YYC3-CLI-脚本说明.md
│   │   │   ├── YYC3-CLI-跟踪解决.md
│   │   │   ├── YYC3-CLI-运维指南.md
│   │   │   ├── YYC3-CLI-部署指导.md
│   │   │   ├── YYC3-CLI-配置指南.md
│   │   │   ├── YYC3-CLI-首用指南.md
│   │   ├── YYC3-CLI-审核分析/
│   │   │   ├── YYC3-CLI-审核报告.md
│   │   │   └── YYC3-CLI-标准报告.md
│   │   ├── YYC3-CLI-标准规范/
│   │   │   ├── YYC3-CLI-分类体系.md
│   │   │   ├── YYC3-CLI-执行规范.md
│   │   │   └── YYC3-CLI-标准规范.md
│   │   ├── YYC3-CLI-设计架构/
│   │   │   ├── YYC3-CLI-文件结构.md
│   │   │   ├── YYC3-CLI-脚本说明.md
│   │   │   ├── YYC3-CLI-设计实现.md
│   │   │   └── YYC3-CLI-项目定义.md
│   │   ├── YYC3-全栈体系-运维手册/
│   │   │   ├── YYC3-NVIDIA-Model.md
│   │   │   └── YYC3-知识体系-运维手册.md
│   │   ├── YYC3-团队通用-标准规范/
│   │   │   ├── template_config.yaml
│   │   │   ├── YYC3-团队核心-五维驱动.md
│   │   │   ├── YYC3-团队规范-开发标准.md
│   │   │   ├── YYC3-团队规范-文档闭环.md
│   │   │   ├── YYC3-团队通用-开发文档.md
│   │   │   └── YYC3-多端适配-规范文档.md
│   │   ├── YYC3-构建自属-UI知识库/
│   │   │   ├── YYC3-Next+React-项目.md
│   │   │   ├── YYC3-复用框架-体系规划.md
│   │   │   ├── YYC3-智能应用-复用设计.md
│   │   │   ├── YYC3-知识体系-复用技巧.md
│   │   │   ├── YYC3-知识分类-复用技巧.md
│   │   │   ├── YYC3-知识复用-沉淀技巧.md
│   │   │   ├── YYC3-经管运维-复用方案.md
│   │   │   └── YYC3-项目复用-统计报告.md
│   │   ├── YYC3-欢迎信息/
│   │   │   ├── YYC3-AI.md
│   │   │   ├── YYC3-CLI.md
│   │   │   ├── YYC3-CODE.md
│   │   │   ├── YYC3-CONFIG.md
│   │   │   ├── YYC3-DEV.md
│   │   │   ├── YYC3-ENV.md
│   │   │   ├── YYC3-Family.md
│   │   │   ├── YYC3-FINAL.md
│   │   │   ├── YYC3-IDE.md
│   │   │   ├── YYC3-MAIL.md
│   │   │   ├── YYC3-MODEL.md
│   │   │   └── YYC3-QUICK.md
│   │   ├── README.md
│   │   └── YYC3-AI-Family.md
│   ├── grafana/
│   │   └── dashboard.json
│   ├── k8s/
│   │   ├── deployment.yaml
│   │   └── ingress.yaml
│   ├── lib/
│   │   ├── doctor.js
│   │   ├── index.js
│   │   ├── skills-aync-index.js
│   │   ├── skills-deduper.js
│   │   ├── skills-graph-report.js
│   │   ├── skills-graph.js
│   │   ├── skills-indexer.js
│   │   ├── skills-mcp-export.js
│   │   ├── skills-naming.js
│   │   ├── skills-score-report.js
│   │   ├── skills-scorer.js
│   │   ├── skills-stats.js
│   │   └── skills-validator.js
│   ├── Public/
│   │   ├── cloud-icons/
│   │   │   ├── android/
│   │   │   │   ├── mipmap-hdpi/
│   │   │   │   ├── mipmap-mdpi/
│   │   │   │   ├── mipmap-xhdpi/
│   │   │   │   ├── mipmap-xxhdpi/
│   │   │   │   ├── mipmap-xxxhdpi/
│   │   │   ├── favicon/
│   │   │   ├── ios/
│   │   │   ├── pwa/
│   │   │   │   └── manifest.json
│   │   │   ├── webp/
│   │   ├── yyc3/
│   │   │   ├── Android/
│   │   │   ├── iOS/
│   │   │   ├── macOS/
│   │   │   ├── watchOS/
│   │   │   └── Web App/
│   │   ├── yyc3-blue/
│   │   │   ├── Android/
│   │   │   ├── iOS/
│   │   │   ├── macOS/
│   │   │   ├── watchOS/
│   │   │   └── Web App/
│   │   ├── yyc3-dist/
│   │   ├── yyc3-yy/
│   │   │   ├── Android/
│   │   │   ├── iOS/
│   │   │   ├── macOS/
│   │   │   ├── watchOS/
│   │   │   └── Web App/
│   ├── scripts/
│   │   ├── ai/
│   │   ├── ali/
│   │   ├── cleanup/
│   │   ├── config/
│   │   │   └── yyc3-config-validator.md
│   │   ├── deploy/
│   │   ├── dev/
│   │   ├── install/
│   │   ├── network/
│   │   ├── services/
│   │   └── utils/
│   ├── .gitattributes
│   ├── .gitconfig
│   ├── .gitignore
│   ├── editorconfig
│   ├── gitignore
│   ├── LICENSE
│   ├── package.json
│   ├── README.md
│   └── yycc
└── yyc3-i18n/
    ├── .github/
    │   ├── ISSUE_TEMPLATE/
    │   │   ├── bug_report.md
    │   │   └── feature_request.md
    │   └── workflows/
    │       ├── ci.yml
    │       └── deploy-docs.yml
    ├── .vscode/
    │   └── settings.json
    ├── docs/
    │   ├── .i18n/
    │   │   └── glossary.zh-CN.json
    │   ├── .vitepress/
    │   │   └── config.ts
    │   ├── api/
    │   │   └── index.md
    │   ├── en/
    │   │   └── guide/
    │   │       └── getting-started.md
    │   ├── guide/
    │   │   ├── examples.md
    │   │   └── getting-started.md
    │   ├── public/
    │   ├── CNAME
    │   ├── index.md
    │   ├── INDUSTRY_TREND_ANALYSIS.md
    │   ├── package.json
    │   ├── PROJECT_STRUCTURE.md
    │   ├── TECH_STACK.md
    │   └── YYC3-AI-Family.md
    ├── examples/
    │   ├── vite-react-zh-cn/
    │   │   ├── src/
    │   │   │   ├── App.tsx
    │   │   │   ├── i18n.ts
    │   │   │   ├── index.css
    │   │   │   └── main.tsx
    │   │   ├── package.json
    │   │   ├── pnpm-lock.yaml
    │   │   ├── README.md
    │   │   ├── tsconfig.json
    │   │   ├── tsconfig.node.json
    │   │   └── vite.config.ts
    │   └── basic-usage.ts
    ├── packages/
    │   ├── cli-integration/
    │   │   ├── i18n-commands.js
    │   │   └── README.md
    │   └── i18n-react/
    │       ├── src/
    │       │   ├── I18nProvider.tsx
    │       │   ├── index.ts
    │       │   ├── next.ts
    │       │   ├── Trans.tsx
    │       │   └── useTranslation.ts
    │       ├── package.json
    │       ├── README.md
    │       ├── tsconfig.json
    │       └── tsup.config.ts
    ├── Public/
    │   ├── yyc3-yy/
    │   │   ├── Android/
    │   │   ├── iOS/
    │   │   ├── macOS/
    │   │   ├── watchOS/
    │   │   └── Web App/
    ├── scripts/
    │   ├── extract-skills-keys.js
    │   ├── i18n-coverage-report.ts
    │   ├── i18n-key-extractor.ts
    │   └── rtl-validation.ts
    ├── src/
    │   ├── lib/
    │   │   ├── ai/
    │   │   │   ├── ollama-provider.ts
    │   │   │   ├── openai-provider.ts
    │   │   │   ├── provider.ts
    │   │   │   └── quality-estimator.ts
    │   │   ├── cli/
    │   │   │   └── chinese-detector.ts
    │   │   ├── icu/
    │   │   │   ├── compiler.ts
    │   │   │   ├── parser.ts
    │   │   │   └── types.ts
    │   │   ├── infra/
    │   │   │   ├── backoff.ts
    │   │   │   ├── logger.ts
    │   │   │   ├── rate-limit.ts
    │   │   │   └── secure-random.ts
    │   │   ├── mcp/
    │   │   │   ├── i18n-tools.ts
    │   │   │   ├── server.ts
    │   │   │   ├── stdio-transport.ts
    │   │   │   └── types.ts
    │   │   ├── plugins/
    │   │   │   ├── console-logger.ts
    │   │   │   ├── index.ts
    │   │   │   ├── missing-key-reporter.ts
    │   │   │   └── performance-tracker.ts
    │   │   ├── security/
    │   │   │   ├── dangerous-operations.ts
    │   │   │   ├── safe-regex.ts
    │   │   │   └── secret-equal.ts
    │   │   ├── utils/
    │   │   │   ├── format-time.ts
    │   │   │   ├── json-file.ts
    │   │   │   └── path-guards.ts
    │   │   ├── cache.ts
    │   │   ├── detector.ts
    │   │   ├── engine.ts
    │   │   ├── formatter.ts
    │   │   ├── i18n-audit.ts
    │   │   ├── lit-controller.ts
    │   │   ├── local-storage.ts
    │   │   ├── plugins.ts
    │   │   ├── registry.ts
    │   │   ├── rtl-utils.ts
    │   │   ├── translate.ts
    │   │   └── types.ts
    │   ├── locales/
    │   │   ├── ar.ts
    │   │   ├── de.ts
    │   │   ├── en.ts
    │   │   ├── es.ts
    │   │   ├── fr.ts
    │   │   ├── ja.ts
    │   │   ├── ko.ts
    │   │   ├── pt-BR.ts
    │   │   ├── zh-CN.ts
    │   │   └── zh-TW.ts
    │   ├── test/
    │   │   ├── ai/
    │   │   │   ├── providers.test.ts
    │   │   │   └── quality-estimator.test.ts
    │   │   ├── cli/
    │   │   │   └── chinese-detector.test.ts
    │   │   ├── icu/
    │   │   │   └── parser-compiler.test.ts
    │   │   ├── infra/
    │   │   │   ├── backoff.test.ts
    │   │   │   ├── logger.test.ts
    │   │   │   ├── rate-limit.test.ts
    │   │   │   └── secure-random.test.ts
    │   │   ├── mcp/
    │   │   │   ├── i18n-tools.test.ts
    │   │   │   ├── server.test.ts
    │   │   │   └── stdio-transport.test.ts
    │   │   ├── security/
    │   │   │   ├── dangerous-operations.test.ts
    │   │   │   ├── safe-regex.test.ts
    │   │   │   └── secret-equal.test.ts
    │   │   ├── utils/
    │   │   │   ├── format-time.test.ts
    │   │   │   ├── json-file.test.ts
    │   │   │   └── path-guards.test.ts
    │   │   ├── cache.test.ts
    │   │   ├── detector.test.ts
    │   │   ├── engine-v2.test.ts
    │   │   ├── formatter.test.ts
    │   │   ├── i18n-audit.test.ts
    │   │   ├── lit-controller.test.ts
    │   │   ├── local-storage.test.ts
    │   │   ├── performance-tracker.test.ts
    │   │   ├── plugins.test.ts
    │   │   ├── registry.test.ts
    │   │   ├── rtl-utils.test.ts
    │   │   ├── translate-full.test.ts
    │   │   └── translate.test.ts
    │   ├── types/
    │   │   └── lit.d.ts
    │   └── index.ts
    ├── test-helpers/
    │   └── storage.ts
    ├── .gitignore
    ├── .npmrc
    ├── CHANGELOG.md
    ├── COMPLIANCE.md
    ├── CONTRIBUTING.md
    ├── eslint.config.js
    ├── LICENSE
    ├── MAINTENANCE.md
    ├── MIGRATION_GUIDE.md
    ├── package.json
    ├── README.md
    ├── SECURITY.md
    ├── tsconfig.build.json
    ├── tsconfig.json
    ├── tsup.config.ts
    └── vitest.config.ts
```

## yyc3-cli（npm 2.0.0 待真值源同步）

**路径**：`personal/YYC3-CLI/`｜**manifest 版本**：2.0.0｜**入口**：lib/index.js｜**文件数**：400（约 9715 KB 源码及配置）

```
├── .clinerules/
│   └── YYC3团队脚本标准规范模版.md
├── .git-hooks/
│   └── pre-push
├── .github/
│   ├── workflows/
│   │   ├── ci-cd-pipeline.yml
│   │   └── gitleaks.yml
│   └── copilot-instructions.md
├── .husky/
│   ├── commit-msg
│   └── pre-commit
├── .video_agent/
│   └── plugin_root
├── .vscode/
│   ├── extensions.json
│   ├── launch.json
│   ├── settings.json
│   ├── tasks.json
├── bin/
│   └── yyc3-cli.js
├── claude/
│   ├── Claude-Agentic组件选择指南与Researc-Agent示例.md
│   ├── Claude-Code实用小技巧.md
│   ├── claude-Skill.md
│   ├── Claude-Skill从创建到优化的终极指南.md
│   ├── claude.md
│   ├── 命令.md
│   ├── 如何使用CLAUDE将Claude-Code的工作效率发挥到极致.md
│   └── 理解Claude-Agentic生态.md
├── config/
│   ├── defaults/
│   │   ├── .editorconfig
│   │   ├── .eslintignore
│   │   ├── .eslintrc.js
│   │   ├── .prettierrc
│   │   ├── commitlint.config.js
│   │   ├── husky.config.js
│   │   ├── lint-staged.config.js
│   │   └── tsconfig.json
│   ├── environments/
│   │   ├── .env
│   ├── security/
│   │   ├── access-control.json
│   │   ├── mcp-access-rules.json
│   │   ├── mcp-audit-log.yml
│   │   ├── mcp-roles.json
│   │   ├── mcp.config.js
│   │   └── rbac.config.js
│   └── services/
│       ├── .docker-permissions
│       ├── .dockerignore
│       ├── docker-compose.permissions.yml
│       ├── docker-compose.yml
│       ├── Dockerfile
├── docs/
│   ├── YYC3-CLI-API-文档/
│   │   └── YYC3-CLI-API-文档.md
│   ├── YYC3-CLI-使用指南/
│   │   ├── YYC3-CLI-初始化.md
│   │   ├── YYC3-CLI-初始脚本.md
│   │   ├── YYC3-CLI-定义解析.md
│   │   ├── YYC3-CLI-文字示例.md
│   │   ├── YYC3-CLI-本地部署.md
│   │   ├── YYC3-CLI-版本分析.md
│   │   ├── YYC3-CLI-紧急修复.md
│   │   ├── YYC3-CLI-维护指南.md
│   │   ├── YYC3-CLI-脚本审核.md
│   │   ├── YYC3-CLI-脚本说明.md
│   │   ├── YYC3-CLI-跟踪解决.md
│   │   ├── YYC3-CLI-运维指南.md
│   │   ├── YYC3-CLI-部署指导.md
│   │   ├── YYC3-CLI-配置指南.md
│   │   ├── YYC3-CLI-首用指南.md
│   ├── YYC3-CLI-审核分析/
│   │   ├── YYC3-CLI-审核报告.md
│   │   └── YYC3-CLI-标准报告.md
│   ├── YYC3-CLI-标准规范/
│   │   ├── YYC3-CLI-分类体系.md
│   │   ├── YYC3-CLI-执行规范.md
│   │   └── YYC3-CLI-标准规范.md
│   ├── YYC3-CLI-设计架构/
│   │   ├── YYC3-CLI-文件结构.md
│   │   ├── YYC3-CLI-脚本说明.md
│   │   ├── YYC3-CLI-设计实现.md
│   │   └── YYC3-CLI-项目定义.md
│   ├── YYC3-团队通用-开发指南/
│   │   ├── README.md
│   │   ├── YYC3-开发者-多端适配.md
│   │   ├── YYC3-开发者-安全合规.md
│   │   ├── YYC3-开发者-快速入门.md
│   │   ├── YYC3-开发者-插件开发.md
│   │   ├── YYC3-开发者-架构总纲.md
│   │   ├── YYC3-开发者-测试策略.md
│   │   ├── YYC3-开发者-编码规范.md
│   │   └── YYC3-开发者-部署运维.md
│   ├── YYC3-团队通用-标规文档/
│   │   ├── README.md
│   │   ├── YYC3-团队通用-五维驱动.md
│   │   ├── YYC3-团队通用-命名规范.md
│   │   ├── YYC3-团队通用-开发文档.md
│   │   ├── YYC3-团队通用-开发标准.md
│   │   ├── YYC3-团队通用-文档闭环.md
│   │   └── YYC3-团队通用-标头标尾.md
│   ├── YYC3-构建自属-UI知识库/
│   │   ├── YYC3-Next+React-项目.md
│   │   ├── YYC3-复用框架-体系规划.md
│   │   ├── YYC3-智能应用-复用设计.md
│   │   ├── YYC3-知识体系-复用技巧.md
│   │   ├── YYC3-知识分类-复用技巧.md
│   │   ├── YYC3-知识复用-沉淀技巧.md
│   │   ├── YYC3-经管运维-复用方案.md
│   │   └── YYC3-项目复用-统计报告.md
│   ├── YYC3-集成发包-艺术字体/
│   │   ├── README.md
│   │   ├── YYC3-AI.md
│   │   ├── YYC3-API.md
│   │   ├── YYC3-ASCII艺术字-示例.md
│   │   ├── YYC3-ASCII艺术字技术文档.md
│   │   ├── YYC3-CLI.md
│   │   ├── YYC3-CODE.md
│   │   ├── YYC3-CONFIG.md
│   │   ├── YYC3-DEV.md
│   │   ├── YYC3-ECS.md
│   │   ├── YYC3-ENV.md
│   │   ├── YYC3-Family.md
│   │   ├── YYC3-FINAL.md
│   │   ├── YYC3-IDE.md
│   │   ├── YYC3-MAIL.md
│   │   ├── YYC3-MODEL.md
│   │   ├── YYC3-QUICK.md
│   └── README.md
├── grafana/
│   └── dashboard.json
├── k8s/
│   ├── deployment.yaml
│   └── ingress.yaml
├── lib/
│   ├── i18n.js
│   ├── index.js
│   ├── skills-deduper.js
│   ├── skills-indexer.js
│   ├── skills-stats.js
│   ├── skills-sync.js
│   └── skills-validator.js
├── packages/
│   └── yyc3-cli/
│       ├── __tests__/
│       │   ├── cli.test.js
│       │   ├── integration.test.js
│       │   └── performance.test.js
│       ├── bin/
│       │   └── yyc3-cli.js
│       ├── lib/
│       │   └── index.js
│       ├── package-lock.json
│       └── package.json
├── Public/
│   ├── cloud-icons/
│   │   ├── android/
│   │   │   ├── mipmap-hdpi/
│   │   │   ├── mipmap-mdpi/
│   │   │   ├── mipmap-xhdpi/
│   │   │   ├── mipmap-xxhdpi/
│   │   │   ├── mipmap-xxxhdpi/
│   │   ├── favicon/
│   │   ├── ios/
│   │   ├── pwa/
│   │   │   └── manifest.json
│   │   ├── webp/
│   ├── yyc3/
│   │   ├── Android/
│   │   ├── iOS/
│   │   ├── macOS/
│   │   ├── watchOS/
│   │   └── Web App/
│   ├── yyc3-blue/
│   │   ├── Android/
│   │   ├── iOS/
│   │   ├── macOS/
│   │   ├── watchOS/
│   │   └── Web App/
│   ├── yyc3-dist/
│   ├── yyc3-yy/
│   │   ├── Android/
│   │   ├── iOS/
│   │   ├── macOS/
│   │   ├── watchOS/
│   │   └── Web App/
├── scripts/
│   ├── ai/
│   ├── ali/
│   ├── cleanup/
│   ├── config/
│   │   └── yyc3-config-validator.md
│   ├── deploy/
│   ├── dev/
│   ├── install/
│   ├── network/
│   ├── services/
│   ├── undefined/
│   └── utils/
├── skills-hub/
│   ├── i18n-audit/
│   │   ├── scripts/
│   │   │   └── audit.mjs
│   │   └── SKILL.md
│   ├── i18n-extract/
│   │   ├── scripts/
│   │   │   └── extract.mjs
│   │   └── SKILL.md
│   ├── i18n-icu/
│   │   ├── scripts/
│   │   │   └── icu-fix.mjs
│   │   └── SKILL.md
│   ├── i18n-quality/
│   │   ├── scripts/
│   │   │   └── quality.mjs
│   │   └── SKILL.md
│   ├── i18n-setup/
│   │   ├── scripts/
│   │   │   └── setup.mjs
│   │   └── SKILL.md
│   └── i18n-translate/
│       ├── scripts/
│       │   └── translate.mjs
│       └── SKILL.md
├── _categories.json
├── .gitattributes
├── .gitconfig
├── .gitignore
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── editorconfig
├── gitignore
├── LICENSE
├── package-lock.json
├── package.json
├── README.md
├── SECURITY.md
└── yycc
```

## @yyc3/core-engine 1.0.0（LP·元数据就绪）

**路径**：`personal/YYC3-Learning-Platform/packages/core-engine/`｜**manifest 版本**：1.0.0｜**入口**：./dist/index.js｜**文件数**：50（约 934 KB 源码及配置）

```
├── src/
│   ├── cache/
│   │   └── CacheManager.ts
│   ├── security/
│   │   ├── APIGuard.test.ts
│   │   ├── APIGuard.ts
│   │   ├── RateLimiter.test.ts
│   │   └── RateLimiter.ts
│   ├── utils/
│   │   ├── EncryptionUtility.test.ts
│   │   ├── EncryptionUtility.ts
│   │   ├── logger.ts
│   │   ├── ResourceMonitor.ts
│   │   ├── ValidationUtility.test.ts
│   │   └── ValidationUtility.ts
│   ├── AgenticCore.ts
│   ├── AnalyticsTracker.ts
│   ├── BusinessValueFramework.ts
│   ├── ChatInterface.ts
│   ├── ContinuousLearning.ts
│   ├── DataOptimizationLoop.ts
│   ├── DisasterRecoverySystem.ts
│   ├── DragManager.ts
│   ├── EnhancedMessageBus.d.ts
│   ├── EnhancedMessageBus.integration.test.ts
│   ├── EnhancedMessageBus.ts
│   ├── EventDispatcher.ts
│   ├── GoalManagementSystem.ts
│   ├── index.ts
│   ├── InsightsDashboard.ts
│   ├── IntelligentCacheLayer.ts
│   ├── IntelligentLoadBalancer.integration.test.ts
│   ├── IntelligentLoadBalancer.ts
│   ├── MessageBus.ts
│   ├── NotificationCenter.ts
│   ├── OfflineSupport.ts
│   ├── PositionOptimizer.ts
│   ├── ResizeController.ts
│   ├── SecurityManager.ts
│   ├── ServiceDiscovery.integration.test.ts
│   ├── ServiceDiscovery.ts
│   ├── StateManager.ts
│   ├── SubsystemRegistry.ts
│   ├── TaskScheduler.ts
│   ├── TechnicalMaturityModel.ts
│   ├── ThemeManager.ts
│   ├── ToolboxPanel.ts
│   ├── UserFeedbackLoop.ts
│   └── UXOptimizationLoop.ts
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
```

## @yyc3/widget-ui 1.0.0（LP·元数据就绪）

**路径**：`personal/YYC3-Learning-Platform/packages/widget-ui/`｜**manifest 版本**：1.0.0｜**入口**：./dist/index.js｜**文件数**：11（约 48 KB 源码及配置）

```
├── examples/
│   └── index.tsx
├── src/
│   ├── components/
│   │   └── IntelligentAIWidget.tsx
│   ├── contexts/
│   │   └── ThemeContext.tsx
│   ├── lib/
│   │   └── logger.ts
│   ├── systems/
│   │   └── PositionOptimizer.ts
│   └── index.ts
├── package-lock.json
├── package.json
├── tsconfig.json
└── tsconfig.node.json
```

