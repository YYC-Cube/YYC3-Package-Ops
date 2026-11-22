#!/usr/bin/env node
/**
 * YYC3-Package-Ops · 依赖引用检查工具
 * 用法：node scripts/deps-check.mjs [--date YYYYMMDD]
 * 扫描全区 package.json 对 @yyc3/* / yyc3* 的依赖引用，判定可解析性 + 无损失处理动作，
 * npm 状态复用 ledger/data 最新快照（不查网）。产物：ledger/yyc3-deps-check-<date>.csv + .md
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const DOMAIN = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = path.dirname(DOMAIN);
const LEDGER = path.join(DOMAIN, 'ledger');
const dateFlagIdx = process.argv.indexOf('--date');
const DATE = dateFlagIdx > -1 && process.argv[dateFlagIdx + 1] ? process.argv[dateFlagIdx + 1] : new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10).replace(/-/g, '');

const ROOTS = ['personal', 'org', 'projects', 'nas', 'YYC3-Component-Library', 'YYC3-Baby-MoChen', 'YYC3-MiniMax-H3', 'YYC3-Template-Electron', 'YYC3-Template-Package'];
const SKIP_DIRS = new Set(['node_modules', '.git', '.next', '.tmp', '.upstream-cache', 'dist', 'build', '.vite', '.cache', 'coverage', '.worktrees']);
const SELF_RE = /^@yyc3\//i;
const SELF_UNSCOPED = /^yyc3/i;

// 上期快照 npm 数据
const dataDir = path.join(LEDGER, 'data');
const dataFiles = fs.readdirSync(dataDir).filter(f => /^snapshot-\d{8}\.json$/.test(f)).sort();
const npm = dataFiles.length ? (JSON.parse(fs.readFileSync(path.join(dataDir, dataFiles[dataFiles.length - 1]), 'utf8')).npm || {}) : {};
console.log(`[deps] npm 状态来源: ${dataFiles[dataFiles.length - 1] || '(无)'}`);

// 锚定（剥离注释，仅 stable）
const anchor = {};
try {
  const yaml = fs.readFileSync(path.join(DOMAIN, 'VERSION_ANCHOR.yaml'), 'utf8');
  for (const line of yaml.split(/^canary:/m)[0].split('\n')) {
    if (line.trim().startsWith('#')) continue;
    const m = line.match(/"(@yyc3\/[^"]+|yyc3-[^"]+)"\s*:\s*"([^"]+)"/);
    if (m) anchor[m[1]] = m[2];
  }
} catch {}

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

// 同仓内定义的包名（workspace 可解析判定）
const namesInRepo = new Map();
function collectNames(dir, depth) {
  if (depth > 8) return;
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) collectNames(full, depth + 1); }
    else if (e.name === 'package.json') {
      let p; try { p = JSON.parse(fs.readFileSync(full, 'utf8')); } catch { continue; }
      const n = p.name || '';
      if (!SELF_RE.test(n) && !SELF_UNSCOPED.test(n)) continue;
      const repo = gitRoots.find(g => full.startsWith(g + path.sep));
      if (repo) {
        const k = path.basename(repo);
        if (!namesInRepo.has(k)) namesInRepo.set(k, new Set());
        namesInRepo.get(k).add(n);
      }
    }
  }
}
for (const r of ROOTS) collectNames(path.join(BASE, r), 0);

// 扫描依赖引用
const refs = [];
function walk(dir, depth) {
  if (depth > 8) return;
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) walk(full, depth + 1); }
    else if (e.name === 'package.json') {
      let p; try { p = JSON.parse(fs.readFileSync(full, 'utf8')); } catch { continue; }
      const repo = gitRoots.find(g => full.startsWith(g + path.sep));
      const rel = full.replace(BASE + '/', '');
      const repoName = repo ? path.basename(repo) : rel.split('/').slice(0, 2).join('/');
      for (const [section, deps] of [['dependencies', p.dependencies], ['devDependencies', p.devDependencies], ['peerDependencies', p.peerDependencies], ['optionalDependencies', p.optionalDependencies]]) {
        if (!deps) continue;
        for (const [name, spec] of Object.entries(deps)) {
          if (!SELF_RE.test(name) && !SELF_UNSCOPED.test(name)) continue;
          const refType = spec.startsWith('workspace:') ? 'workspace' : spec.startsWith('file:') ? 'file' : spec.startsWith('link:') ? 'link' : spec.startsWith('portal:') ? 'portal' : 'version';
          refs.push({ zone: repo ? repo.replace(BASE + '/', '').split('/')[0] : '?', repoName, consumerFile: rel, section, name, spec, refType });
        }
      }
    }
  }
}
for (const r of ROOTS) walk(path.join(BASE, r), 0);
console.log(`[deps] 引用总数 ${refs.length}`);

// 判定
function semver(v) { const m = String(v).match(/(\d+)\.(\d+)\.(\d+)/); return m ? [+m[1], +m[2], +m[3]] : null; }
function cmp(a, b) { for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; }
for (const r of refs) {
  const nr = npm[r.name] || {};
  r.npmExists = !!nr.exists; r.npmLatest = nr.latest || ''; r.target = anchor[r.name] || r.npmLatest;
  if (r.refType === 'workspace') r.resolvable = namesInRepo.get(r.repoName)?.has(r.name) ? 'internal' : 'CROSS-REPO-BROKEN';
  else if (r.refType === 'file' || r.refType === 'link' || r.refType === 'portal') {
    try { const t = r.spec.slice(r.spec.indexOf(':') + 1); r.resolvable = fs.existsSync(path.resolve(path.dirname(path.join(BASE, r.consumerFile)), t)) ? 'local-ok' : 'PATH-BROKEN'; }
    catch { r.resolvable = 'PATH-BROKEN'; }
  } else r.resolvable = 'n/a';
  // 无损失动作分类
  const t = semver(r.target), s = (String(r.spec).match(/(\d+\.\d+\.\d+)/) || [])[1];
  const sv = s ? semver(s) : null;
  if (r.refType === 'version') {
    if (!r.npmExists) r.action = r.npmLatest === undefined && npm[r.name]?.invalidName ? '名称非法' : 'P0断链·npm无包';
    else if (!t || !sv) r.action = r.target && String(r.spec).includes(r.target) ? '✓版本一致' : '版本漂移';
    else if (cmp(t, sv) < 0) r.action = '跳过·npm落后(防降级)';
    else if (t[0] !== sv[0]) r.action = '跨主版本·待评估';
    else if (cmp(t, sv) === 0 && r.spec.replace(/[\^~>=<\s]/g, '') === r.target) r.action = '✓版本一致';
    else r.action = '✓版本一致(同主版本可平移)';
  } else if (r.resolvable === 'internal') r.action = '内部接线·保留';
  else if (r.resolvable === 'CROSS-REPO-BROKEN') r.action = r.npmExists ? `P0断链·跨仓workspace→改"^${r.target}"` : 'P0断链·跨仓workspace且npm无包';
  else if (r.resolvable === 'PATH-BROKEN') r.action = 'P0断链·路径断裂';
  else r.action = r.npmExists ? `本地引用→"^${r.target}"` : '本地引用·npm无包';
}

// 统计
const stat = {};
for (const r of refs) {
  const k = r.action.startsWith('P0') ? 'P0断链' : r.action.startsWith('跨主版本') ? '跨主版本待评估' : r.action.startsWith('跳过') ? '防降级跳过' : r.action.startsWith('内部') ? '内部接线保留' : r.action.startsWith('✓') ? '版本一致' : '其他需处理';
  stat[k] = (stat[k] || 0) + 1;
}
console.log('[deps] 分类:', JSON.stringify(stat));

// 产物
const csvEsc = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
const csv = ['区域,仓名,消费文件,依赖段,包名,当前spec,引用类型,可解析性,npm有,目标,动作']
  .concat(refs.map(r => [r.zone, r.repoName, r.consumerFile, r.section, r.name, r.spec, r.refType, r.resolvable, r.npmExists ? 'Y' : 'N', r.target, r.action].map(csvEsc).join(','))).join('\n');
fs.writeFileSync(path.join(LEDGER, `yyc3-deps-check-${DATE}.csv`), '\uFEFF' + csv);
const byRepoP0 = {};
for (const r of refs.filter(r => r.action.startsWith('P0'))) { const k = `${r.zone}/${r.repoName}`; byRepoP0[k] = (byRepoP0[k] || 0) + 1; }
const md = `# 依赖引用检查 ${DATE}

> 工具：scripts/deps-check.mjs ｜ npm 状态复用 ${dataFiles[dataFiles.length - 1] || '无'} ｜ 明细：[yyc3-deps-check-${DATE}.csv](./yyc3-deps-check-${DATE}.csv)

## 分类统计

| 分类 | 数量 |
|---|---|
${Object.entries(stat).sort((a, b) => b[1] - a[1]).map(([k, v]) => `| ${k} | ${v} |`).join('\n')}

## P0 断链分布（${refs.filter(r => r.action.startsWith('P0')).length} 条）

| 仓 | P0 数 |
|---|---|
${Object.entries(byRepoP0).sort((a, b) => b[1] - a[1]).map(([k, v]) => `| ${k} | ${v} |`).join('\n') || '| (无) | 0 |'}

---
生成：\`node scripts/deps-check.mjs\`
`;
fs.writeFileSync(path.join(LEDGER, `yyc3-deps-check-${DATE}.md`), md);
console.log(`[out] ledger/yyc3-deps-check-${DATE}.{csv,md}`);
