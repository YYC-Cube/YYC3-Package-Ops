#!/usr/bin/env node
/**
 * YYC3-Package-Ops · 台账快照工具
 * 用法：node scripts/ledger-snapshot.mjs [--no-npm] [--date YYYYMMDD]
 * 流程：扫描全区 package.json（自有命名空间）→ npm registry 实测（--no-npm 可跳）→ 生成 CSV/MD/机读 JSON → 与上期对比
 */
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const DOMAIN = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = path.dirname(DOMAIN); // YYC-Cube 工作区根
const LEDGER = path.join(DOMAIN, 'ledger');
const ARGS = new Set(process.argv.slice(2));
const DO_NPM = !ARGS.has('--no-npm');
const dateFlagIdx = process.argv.indexOf('--date');
const DATE = dateFlagIdx > -1 && process.argv[dateFlagIdx + 1] ? process.argv[dateFlagIdx + 1] : new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10).replace(/-/g, '');

const ROOTS = ['personal', 'org', 'projects', 'nas', 'YYC3-Component-Library', 'YYC3-Baby-MoChen', 'YYC3-MiniMax-H3', 'YYC3-Template-Electron', 'YYC3-Template-Package'];
const SKIP_DIRS = new Set(['node_modules', '.git', '.next', '.tmp', '.upstream-cache', 'dist', 'build', '.vite', '.cache', 'coverage', '.worktrees']);
const isSelfOwned = n => /^@yyc3\//i.test(n) || /^yyc3/i.test(n);
function classify(name, rel) {
  const n = name.toLowerCase(), p = rel.toLowerCase();
  if (n.includes('mcp')) return 'MCP';
  if (n.includes('skill')) return 'SKL';
  if (n.includes('plugin')) return 'PLG';
  if (n.includes('hub')) return 'HUB';
  if (n.includes('cli')) return 'CLI工具';
  if (p.includes('/apps/') || n.startsWith('@yyc3/app-') || n.includes('starter')) return 'APP';
  if (n.includes('ui') || n.includes('theme') || n.includes('component') || n.includes('effect') || n.includes('icon')) return '组件';
  return 'PKG';
}

// ---------- 1. 扫描 ----------
const gitRoots = [];
function findGitRoots(dir, depth) {
  if (depth > 6) return;
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    if (!e.isDirectory() || SKIP_DIRS.has(e.name)) continue;
    const full = path.join(dir, e.name);
    try { if (fs.existsSync(path.join(full, '.git'))) gitRoots.push(full); } catch {}
    findGitRoots(full, depth + 1);
  }
}
for (const r of ROOTS) findGitRoots(path.join(BASE, r), 0);
for (const r of ROOTS) { try { if (fs.existsSync(path.join(BASE, r, '.git'))) gitRoots.push(path.join(BASE, r)); } catch {} }
gitRoots.sort((a, b) => b.length - a.length);

const remoteCache = new Map();
function getRemote(p) {
  if (!remoteCache.has(p)) {
    try { remoteCache.set(p, execSync(`git -C "${p}" config --get remote.origin.url`, { encoding: 'utf8', timeout: 8000 }).trim() || '__no_remote__'); }
    catch { remoteCache.set(p, '__no_remote__'); }
  }
  return remoteCache.get(p);
}

const packages = [];
function walk(dir, depth) {
  if (depth > 8) return;
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) walk(full, depth + 1); }
    else if (e.name === 'package.json') {
      let p;
      try { p = JSON.parse(fs.readFileSync(full, 'utf8')); } catch { continue; }
      const name = p.name || '';
      if (!isSelfOwned(name)) continue;
      const repo = gitRoots.find(g => full.startsWith(g + path.sep));
      const rel = full.replace(BASE + '/', '');
      packages.push({
        name, version: p.version || 'NO_VER', private: !!p.private,
        type: classify(name, rel),
        repoName: repo ? path.basename(repo) : rel.split('/').slice(0, 2).join('/'),
        zone: repo ? repo.replace(BASE + '/', '').split('/')[0] : '?',
        remote: repo ? getRemote(repo) : '__no_remote__',
        path: rel,
      });
    }
  }
}
for (const r of ROOTS) walk(path.join(BASE, r), 0);

const nameRepo = new Map();
for (const p of packages) {
  if (!nameRepo.has(p.name)) nameRepo.set(p.name, new Set());
  nameRepo.get(p.name).add(p.repoName);
}
for (const p of packages) p.repoSpread = nameRepo.get(p.name).size;
console.log(`[scan] 实例 ${packages.length} | 唯一名 ${nameRepo.size} | 仓 ${new Set(packages.map(p => p.repoName)).size}`);

// ---------- 2. npm 实测 ----------
const dataDir = path.join(LEDGER, 'data');
fs.mkdirSync(dataDir, { recursive: true });
let npm = {};
const prevDataFiles = fs.readdirSync(dataDir).filter(f => /^snapshot-\d{8}\.json$/.test(f)).sort();
if (DO_NPM) {
  const names = [...new Set(packages.filter(p => !p.private).map(p => p.name))];
  console.log(`[npm] 实测 ${names.length} 个非私有包名...`);
  const CONC = 15; let idx = 0;
  async function check(name) {
    try {
      const res = await fetch('https://registry.npmjs.org/' + encodeURIComponent(name), { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(15000) });
      if (res.status === 200) {
        const d = await res.json();
        const unpub = d.time ? !!d.time.unpublished : false;
        npm[name] = { exists: !unpub, latest: d['dist-tags']?.latest || null };
      } else if (res.status === 404) npm[name] = { exists: false, latest: null };
      else if (res.status === 405) npm[name] = { exists: false, latest: null, invalidName: true };
      else npm[name] = { exists: null, error: 'HTTP ' + res.status, latest: null };
    } catch (e) { npm[name] = { exists: null, error: String(e.message || e).slice(0, 60), latest: null }; }
  }
  await Promise.all(Array.from({ length: CONC }, async () => { while (idx < names.length) await check(names[idx++]); }));
  console.log(`[npm] 完成: 已发布 ${Object.values(npm).filter(r => r.exists).length} / 未发布 ${Object.values(npm).filter(r => r.exists === false).length} / 失败 ${Object.values(npm).filter(r => r.exists === null).length}`);
} else if (prevDataFiles.length) {
  npm = JSON.parse(fs.readFileSync(path.join(dataDir, prevDataFiles[prevDataFiles.length - 1]), 'utf8')).npm || {};
  console.log('[npm] --no-npm：复用上期数据', prevDataFiles[prevDataFiles.length - 1]);
}

// ---------- 3. 状态判定 ----------
for (const p of packages) {
  const r = npm[p.name];
  p.npmLatest = r?.latest || '';
  if (p.private) p.status = '私有未发布(private)';
  else if (r?.invalidName) p.status = '名称非法(不可发布)';
  else if (!r || r.exists === null) p.status = '查询失败';
  else if (r.exists && r.latest === p.version) p.status = '已发布(版本一致)';
  else if (r.exists) p.status = `已发布(本地${p.version}/npm${r.latest})`;
  else p.status = '未发布';
}

// ---------- 4. 产物 ----------
const csvEsc = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
const csv = ['区域,仓名,远程,包名,类型,本地版本,发布状态,npm_latest,跨仓重复度,路径']
  .concat(packages.map(p => [p.zone, p.repoName, p.remote, p.name, p.type, p.version, p.status, p.npmLatest, p.repoSpread, p.path].map(csvEsc).join(','))).join('\n');
fs.writeFileSync(path.join(LEDGER, `yyc3-package-ledger-${DATE}.csv`), '\uFEFF' + csv);
fs.writeFileSync(path.join(dataDir, `snapshot-${DATE}.json`), JSON.stringify({ date: DATE, packages, npm }, null, 1));

// 对比上期
let diffMd = '';
if (prevDataFiles.length) {
  const prev = JSON.parse(fs.readFileSync(path.join(dataDir, prevDataFiles[prevDataFiles.length - 1]), 'utf8'));
  const prevNames = new Set(prev.packages.map(p => p.name));
  const curNames = new Set(packages.map(p => p.name));
  const added = [...curNames].filter(n => !prevNames.has(n));
  const removed = [...prevNames].filter(n => !curNames.has(n));
  const prevStatus = new Map();
  for (const p of prev.packages) {
    const k = p.status.startsWith('已发布') ? '已发布' : p.status.startsWith('私有') ? '私有' : p.status.startsWith('未发布') ? '未发布' : '其他';
    prevStatus.set(p.name, k);
  }
  const flipped = [];
  for (const p of packages) {
    const k = p.status.startsWith('已发布') ? '已发布' : p.status.startsWith('私有') ? '私有' : p.status.startsWith('未发布') ? '未发布' : '其他';
    if (prevStatus.get(p.name) && prevStatus.get(p.name) !== k) flipped.push(`${p.name}: ${prevStatus.get(p.name)} → ${k}`);
  }
  diffMd = `\n## 与上期（${prev.date}）对比\n\n| 指标 | 上期 | 本期 |\n|---|---|---|\n| 包实例 | ${prev.packages.length} | ${packages.length} |\n| 唯一包名 | ${prevNames.size} | ${curNames.size} |\n\n- 新增包名 (${added.length})：${added.join(', ') || '无'}\n- 消失包名 (${removed.length})：${removed.join(', ') || '无'}\n- 状态变化 (${flipped.length})：${flipped.join('；') || '无'}\n`;
  console.log(`[diff] 新增 ${added.length} | 消失 ${removed.length} | 状态变化 ${flipped.length}`);
}

// MD 汇总
const typeStat = {}, statusStat = {}, zoneStat = {};
for (const p of packages) {
  typeStat[p.type] = (typeStat[p.type] || 0) + 1;
  const k = p.status.startsWith('已发布') ? '已发布' : p.status.startsWith('私有') ? '私有private' : p.status.startsWith('未发布') ? '未发布' : p.status.startsWith('名称非法') ? '名称非法' : '查询失败';
  statusStat[k] = (statusStat[k] || 0) + 1;
  zoneStat[p.zone] = (zoneStat[p.zone] || 0) + 1;
}
const byRepo = new Map();
for (const p of packages) {
  const k = `${p.zone}/${p.repoName}`;
  if (!byRepo.has(k)) byRepo.set(k, { zone: p.zone, repo: p.repoName, remote: p.remote, n: 0, pub: 0, priv: 0, unpub: 0 });
  const r = byRepo.get(k); r.n++;
  if (p.status.startsWith('已发布')) r.pub++; else if (p.status.startsWith('私有')) r.priv++; else if (p.status.startsWith('未发布') || p.status.startsWith('名称非法')) r.unpub++;
}
let md = `# YYC³ 自有资产包台账快照 ${DATE}

> 维护方：YYC3-Package-Ops（包管理域）｜ 口径：见 README 第三节（重复全计、npm 实测、只增不改）  
> 明细：[yyc3-package-ledger-${DATE}.csv](./yyc3-package-ledger-${DATE}.csv) ｜ 机读：ledger/data/snapshot-${DATE}.json

## 总览

| 指标 | 数值 |
|---|---|
| 涉及仓 | ${byRepo.size} |
| 包实例（含重复全计） | ${packages.length} |
| 唯一包名 | ${nameRepo.size} |
| 跨仓重复包名（≥2仓） | ${[...nameRepo.values()].filter(s => s.size > 1).length} |

### 类型 / 发布状态 / 区域

| 类型 | 数 | | 状态 | 数 | | 区域 | 数 |
|---|---|---|---|---|---|---|---|
${Object.entries(typeStat).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`| ${k} | ${v} |`).join('\n')}

${Object.entries(statusStat).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`| ${k} | ${v} |`).join('\n')}

${Object.entries(zoneStat).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`| ${k} | ${v} |`).join('\n')}
${diffMd}
## 逐仓概览

| 仓 | 区 | 远程 | 实例 | ✅已发布 | 🔒私有 | ❌未发布/非法 |
|---|---|---|---|---|---|---|
${[...byRepo.values()].sort((a,b)=>b.n-a.n).map(r=>`| ${r.repo} | ${r.zone} | ${r.remote==='__no_remote__'?'⚠️无':'✓'} | ${r.n} | ${r.pub} | ${r.priv} | ${r.unpub} |`).join('\n')}

---
维护记录见 git log；生成命令：\`node scripts/ledger-snapshot.mjs\`
`;
fs.writeFileSync(path.join(LEDGER, `yyc3-package-ledger-${DATE}.md`), md);
console.log(`[out] ledger/yyc3-package-ledger-${DATE}.{csv,md} + data/snapshot-${DATE}.json`);
