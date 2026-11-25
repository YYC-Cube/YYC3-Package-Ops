#!/usr/bin/env node
/**
 * 真值源包文件架构扫描器（YYC3-Package-Ops）
 * 用法：node scripts/pkg-arch-scan.mjs
 * 输出：ledger/pkg-architecture-<date>.md（各真值源包源码架构树）
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const DOMAIN = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = path.dirname(DOMAIN);
const DATE = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10).replace(/-/g, '');

// 真值源包清单（本次治理定案）
const PKGS = [
  ['@yyc3/ui 2.1.1（已发布·扁平线）', 'personal/YYC3-Component-Library/packages/ui'],
  ['@yyc3/theme 1.0.0（npm；本地 2.2.0 待发布）', 'personal/YYC3-Component-Library/packages/theme'],
  ['@yyc3/effects 1.1.0（npm 待真值源同步）', 'personal/YYC3-Component-Library/packages/effects'],
  ['@yyc3/i18n-core 3.6.0（已发布）', 'personal/YYC3-i18n-Core'],
  ['@yyc3/shell 1.1.0（已发布·P1 首包）', 'personal/YYC3-CloudPivot-Intelli-Matrix-Dev/packages/shell'],
  ['@yyc3/plugin-ai-family 1.1.0（已发布）', 'personal/YYC3-CloudPivot-Intelli-Matrix-Dev/packages/plugin-ai-family'],
  ['@yyc3/core 1.5.0（npm；本地仓待同步）', 'personal/YYC3-Family-PAI-Cube/packages/core'],
  ['@yyc3/plugins 1.4.2（已发布）', 'personal/YYC3-Family-PAI-Cube/packages/plugins'],
  ['@yyc3/mcp-servers 3.0.0（已发布）', 'personal/YYC3-Family-PAI-Cube/packages/mcp-servers'],
  ['运行时族（AI-Agent-Archive packages/）', 'personal/YYC3-AI-Agent-Archive/packages'],
  ['yyc3-cli（npm 2.0.0 待真值源同步）', 'personal/YYC3-CLI'],
  ['@yyc3/core-engine 1.0.0（LP·元数据就绪）', 'personal/YYC3-Learning-Platform/packages/core-engine'],
  ['@yyc3/widget-ui 1.0.0（LP·元数据就绪）', 'personal/YYC3-Learning-Platform/packages/widget-ui'],
];

const SKIP = new Set(['node_modules', '.git', 'dist', 'coverage', '__pycache__', '.next', '.turbo', '.DS_Store', 'build', '.mimosa', '.v2c']);
const EXTS = new Set(['.ts', '.tsx', '.js', '.mjs', '.cjs', '.json', '.yaml', '.yml', '.md', '.css']);

function tree(dir, prefix, depth, maxDepth, lines, stats) {
  if (depth > maxDepth) return;
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  entries = entries.filter(e => !SKIP.has(e.name)).sort((a, b) => (a.isDirectory() === b.isDirectory() ? a.name.localeCompare(b.name) : a.isDirectory() ? -1 : 1));
  entries.forEach((e, i) => {
    const last = i === entries.length - 1;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      lines.push(`${prefix}${last ? '└── ' : '├── '}${e.name}/`);
      tree(full, prefix + (last ? '    ' : '│   '), depth + 1, maxDepth, lines, stats);
    } else {
      const ext = path.extname(e.name);
      const size = (() => { try { return fs.statSync(full).size; } catch { return 0; } })();
      stats.files++; stats.bytes += size;
      if (EXTS.has(ext) || !ext) {
        lines.push(`${prefix}${last ? '└── ' : '├── '}${e.name}`);
      }
    }
  });
}

let md = `# YYC³ 真值源包文件架构（${DATE.slice(0, 4)}-${DATE.slice(4, 6)}-${DATE.slice(6, 8)} 扫描）

> 维护方：YYC3-Package-Ops ｜ 工具：scripts/pkg-arch-scan.mjs ｜ 深度 4 层（src 全展开）  
> 排除：node_modules / dist / coverage；版本为当前 npm 锚定态

`;
const index = [];

for (const [label, rel] of PKGS) {
  const abs = path.join(BASE, rel);
  if (!fs.existsSync(abs)) { md += `## ${label}\n\n> ⚠️ 路径不存在：${rel}\n\n`; continue; }
  const lines = [];
  const stats = { files: 0, bytes: 0 };
  // manifest 摘要
  let pkg = {};
  try { pkg = JSON.parse(fs.readFileSync(path.join(abs, 'package.json'), 'utf8')); } catch {}
  lines.push('```');
  tree(abs, '', 0, 4, lines, stats);
  lines.push('```');
  md += `## ${label}\n\n**路径**：\`${rel}/\`｜**manifest 版本**：${pkg.version || '?'}｜**入口**：${typeof pkg.main === 'string' ? pkg.main : '(exports)'}｜**文件数**：${stats.files}（约 ${(stats.bytes / 1024).toFixed(0)} KB 源码及配置）\n\n`;
  md += lines.join('\n') + '\n\n';
  index.push(`- [${label}](#${label.replace(/[^\w\u4e00-\u9fa5-]/g, '').toLowerCase()})`);
}

md = md.replace('排除：node_modules / dist / coverage；版本为当前 npm 锚定态\n', '排除：node_modules / dist / coverage；版本为当前 npm 锚定态\n\n## 目录\n\n' + index.join('\n') + '\n\n---\n');

fs.mkdirSync(path.join(DOMAIN, 'ledger'), { recursive: true });
fs.writeFileSync(path.join(DOMAIN, 'ledger', `pkg-architecture-${DATE}.md`), md);
console.log(`[out] ledger/pkg-architecture-${DATE}.md（${PKGS.length} 包组）`);
