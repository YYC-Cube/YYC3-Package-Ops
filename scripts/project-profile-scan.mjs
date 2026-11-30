// project-profile-scan.mjs — 项目质量画像扫描（S1 分级表的采集器）
// 规则依据：抽取管线 §5-S2（评分 = 质量 × 通用性 ÷ 业务耦合）+ 待决项 #13（scan-assets 改道域仓 scripts/）
// 安全：目标目录必须命中 --allow 根白名单。
// 用法：node scripts/project-profile-scan.mjs --target <dir>… [--allow <root>] [--out <file.json>]
// 输出：JSON 数组，每个含一个 target 目录下各"项目目录"的画像与规则版建议分级（suggest-grade）。

import fs from 'node:fs';
import path from 'node:path';

const ALLOWLIST = ['/Volumes/Development/YYC3-KB-UI'];
const TEST_RE = /\.(test|spec)\.(ts|tsx|js|jsx)$|__tests__/;
const COUPLED_RE = /(crm|erp|oa|merchant|admin|medical|financ|club|catering|wedding|logistics|forum|drama|payment|order|invoice|patient|hospital)/i;

export function resolveUnder(root, target) {
  const r = path.resolve(root);
  const t = path.resolve(target);
  if (t === r || t.startsWith(r + path.sep)) return t;
  return null;
}

export function walkFiles(root, out = [], depth = 0) {
  if (depth > 14) return out;
  let ents;
  try { ents = fs.readdirSync(root, { withFileTypes: true }); } catch { return out; }
  for (const e of ents) {
    if (e.name === 'node_modules' || e.name === '.git' || e.name === '.next' || e.name === 'dist' || e.name === '.turbo' || e.name === '.mimosa') continue;
    const p = resolveUnder(root, path.join(root, e.name));
    if (!p) continue;
    if (e.isDirectory()) walkFiles(p, out, depth + 1);
    else if (!e.name.startsWith('.')) out.push(p);
  }
  return out;
}

export function ruleGrade({ codeFiles, tsxCount, testCount, loc, anchored, coupled }) {
  // 规则版建议分级（S2 公式的可计算近似）：质量(测试/规模) × 通用性(锚定栈/组件形态) ÷ 业务耦合
  let quality = 0;
  if (testCount > 0) quality += 2;
  if (testCount >= 20) quality += 2;
  if (loc >= 50000) quality += 2; else if (loc >= 10000) quality += 1;
  let generic = 0;
  if (anchored) generic += 2;
  if (tsxCount >= 30) generic += 2; else if (tsxCount >= 10) generic += 1;
  if (codeFiles >= 50) generic += 1;
  const score = quality * generic + (coupled ? -2 : 0);
  if (score >= 10) return 'A';
  if (score >= 5) return 'B';
  if (score >= 2) return 'C';
  if (codeFiles === 0) return 'D';
  return 'C';
}

export function profileProject(dir, name) {
  const files = walkFiles(dir);
  const code = files.filter(f => /\.(ts|tsx|js|jsx|mjs|cjs)$/.test(f));
  const tests = code.filter(f => TEST_RE.test(f));
  let loc = 0;
  for (const f of code) { try { loc += fs.readFileSync(f, 'utf8').split('\n').length; } catch { /* skip unreadable */ } }
  const tsxCount = code.filter(f => f.endsWith('.tsx')).length;
  const pkgPath = resolveUnder(dir, path.join(dir, 'package.json'));
  let pkg = null;
  try { pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8')); } catch { pkg = null; }
  const deps = { ...(pkg && pkg.dependencies), ...(pkg && pkg.devDependencies) };
  const anchored = Boolean(deps && (deps.tailwindcss || '').match(/^[\^~]?4\./) && ((deps.react || '').includes('19') || (deps.next || '').match(/1[56]/)));
  const coupled = COUPLED_RE.test(name || path.basename(dir));
  const base = {
    name: name || path.basename(dir),
    dir,
    files: files.length,
    codeFiles: code.length,
    tsxCount,
    testFiles: tests.length,
    loc,
    hasPkgJson: Boolean(pkg),
    framework: deps && deps.next ? 'next ' + deps.next : (deps && deps.vite ? 'vite ' + deps.vite : 'none'),
    license: (pkg && pkg.license) || '',
    hasTestScript: Boolean(pkg && pkg.scripts && Object.keys(pkg.scripts).some(s => /test/.test(s))),
  };
  return { ...base, anchoredStack: anchored, businessCoupled: coupled, suggestGrade: ruleGrade({ ...base, testCount: tests.length, anchored, coupled }) };
}

export function scanTargets(targets) {
  const profiles = [];
  for (const dir of targets) {
    let ents;
    try { ents = fs.readdirSync(dir, { withFileTypes: true }); } catch { continue; }
    for (const e of ents) {
      if (!e.isDirectory() || e.name.startsWith('.') || e.name === 'node_modules') continue;
      const p = resolveUnder(dir, path.join(dir, e.name));
      if (!p) continue;
      profiles.push(profileProject(p, e.name));
    }
  }
  return profiles;
}

function parseArgs(argv) {
  const args = { targets: [], allow: ALLOWLIST.slice(), out: '' };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--target') args.targets.push(argv[++i]);
    else if (argv[i] === '--out') args.out = argv[++i];
    else if (argv[i] === '--allow') { const r = path.resolve(argv[++i]); if (!args.allow.includes(r)) args.allow.push(r); }
  }
  return args;
}

export function main(argv) {
  const args = parseArgs(argv);
  if (!args.targets.length) {
    console.error('用法: node project-profile-scan.mjs --target <dir> [--target …] [--out <file.json>]');
    return 1;
  }
  const allowRoots = args.allow.map(r => path.resolve(r));
  for (const t of args.targets) {
    if (!allowRoots.some(r => resolveUnder(r, t))) throw new Error('target outside allowlist: ' + t);
  }
  const profiles = scanTargets(args.targets);
  const json = JSON.stringify({ generated: new Date().toISOString(), count: profiles.length, profiles }, null, 1);
  if (args.out) {
    fs.mkdirSync(path.dirname(args.out), { recursive: true });
    fs.writeFileSync(args.out, json);
    console.log(`profiles=${profiles.length} -> ${args.out}`);
  } else {
    console.log(json);
  }
  return 0;
}

if (process.argv[1] && import.meta.url === (await import('node:url')).pathToFileURL(path.resolve(process.argv[1])).href) {
  process.exit(main(process.argv.slice(2)));
}
