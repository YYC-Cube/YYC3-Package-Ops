// dedup-triple-scan.mjs — AST 三重去重扫描（L1 字节 hash → L2 结构 hash → L3 相似度评分）
// 规则依据：~/YYC-Cube/deep-analysis/yyc3-asset-extraction-knowledge-base-20261116.md §5-S3
// 安全：扫描目标必须命中 --allow 根白名单（默认仅 KB-UI 卷），拒绝一切越界路径。
// 用法：node scripts/dedup-triple-scan.mjs --target <dir> [--target <dir>…] [--out <dir>] [--ts-dir <dir>] [--ext tsx,ts,js,jsx]
// 输出：<out>/dedup-report.json（簇与统计）、<out>/dedup-l1.csv、<out>/dedup-review-queue.csv（L3 人工/LLM 复核队列）

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';

// ── 白名单（防止路径穿越；新增扫描根须在此登记） ──
const ALLOWLIST = [
  '/Volumes/Development/YYC3-KB-UI',
];
const DEFAULT_OUT = '/tmp/yyc3-audit/out/s1-dedup';
const DEFAULT_TS_DIR = '/Volumes/Development/YYC3-KB-UI/node_modules/typescript';

export function resolveUnder(root, target) {
  const r = path.resolve(root);
  const t = path.resolve(target);
  if (t === r || t.startsWith(r + path.sep)) return t;
  return null;
}

export function sha256Buf(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

export function walkFiles(root, exts, skip = new Set(['node_modules', '.git', '.next', '.turbo', '.mimosa', 'dist', 'build', 'coverage', '.v2c', '.video_agent']), out = [], depth = 0) {
  if (depth > 16) return out;
  let ents;
  try { ents = fs.readdirSync(root, { withFileTypes: true }); } catch { return out; }
  for (const e of ents) {
    if (e.name.startsWith('.')) continue;
    const p = resolveUnder(root, path.join(root, e.name));
    if (!p) continue;
    if (e.isDirectory()) {
      if (skip.has(e.name)) continue;
      walkFiles(p, exts, skip, out, depth + 1);
    } else if (exts.includes(path.extname(e.name).slice(1).toLowerCase())) {
      out.push(p);
    }
  }
  return out;
}

// ── L2 引擎一：TypeScript AST 结构哈希（标识符/字面量归一，保留结构与arity） ──
export function loadTs(tsDir) {
  const req = createRequire(path.join(tsDir, 'package.json'));
  return req('typescript');
}

export function canonicalAst(ts, sourceText, kind) {
  const sf = ts.createSourceFile('unit.' + (kind || 'ts'), sourceText, ts.ScriptTarget.Latest, true,
    kind === 'tsx' ? ts.ScriptKind.TSX : kind === 'ts' ? ts.ScriptKind.TS : ts.ScriptKind.JS);
  const out = [];
  const walk = (node) => {
    out.push(node.kind);
    if (node.kind === ts.SyntaxKind.Identifier) { out.push('<id>'); return; }
    if (node.kind === ts.SyntaxKind.StringLiteral || node.kind === ts.SyntaxKind.NoSubstitutionTemplateLiteral) { out.push('<str>'); return; }
    if (node.kind === ts.SyntaxKind.NumericLiteral) { out.push('<num>'); return; }
    const kids = node.getChildren ? node.getChildren() : [];
    for (const k of kids) if (k && k.kind !== undefined) walk(k);
  };
  walk(sf);
  return out.join('|');
}

export function structHash(canonical) {
  return crypto.createHash('sha256').update(canonical).digest('hex');
}

// ── L2 引擎二（回退）：正则归一哈希（无 TypeScript 时仍可检测改名副本的近似形态） ──
export function fallbackCanonical(sourceText) {
  return sourceText
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/\/\/[^\n]*/g, ' ')
    .replace(/(["'`])(?:\\.|(?!\1)[^\\])*\1/g, '<str>')
    .replace(/\b\d+(?:\.\d+)?\b/g, '<num>')
    .replace(/\b[A-Za-z_$][\w$]*\b/g, '<id>')
    .replace(/\s+/g, ' ')
    .trim();
}

// ── L3：token 多重集 Jaccard 相似度（近簇评分；≥ threshold 进人工/LLM 复核队列） ──
export function tokenMultiset(text) {
  const m = new Map();
  for (const tok of String(text).match(/[\w$]+|["'`]|[^\s\w$]/g) || []) {
    m.set(tok, (m.get(tok) || 0) + 1);
  }
  return m;
}

export function jaccardMultiset(a, b) {
  if (!a.size || !b.size) return 0;
  let inter = 0, union = 0;
  for (const [k, v] of a) { const w = b.get(k) || 0; inter += Math.min(v, w); union += Math.max(v, w); }
  for (const [k, v] of b) if (!a.has(k)) union += v;
  return union ? inter / union : 0;
}

export function jaccardText(a, b, threshold) {
  return { score: jaccardMultiset(tokenMultiset(a), tokenMultiset(b)), threshold };
}

// ── 主扫描：返回 { engine, fileCount, l1Groups, l2Groups, reviewQueue } ──
export async function tripleScan(targets, opts = {}) {
  const exts = (opts.ext || 'tsx,ts,js,jsx').split(',').map(s => s.trim().toLowerCase());
  const tsDir = opts.tsDir || DEFAULT_TS_DIR;
  const maxBytes = opts.maxBytes || 2 * 1024 * 1024;
  let engine = 'fallback';
  let ts = null;
  if (opts.engine !== 'fallback') {
    try { ts = loadTs(tsDir); engine = 'ts'; } catch { engine = 'fallback'; }
  }
  const files = [];
  for (const t of targets) {
    const resolved = resolveUnder(t.allowRoot, t.dir);
    if (!resolved) throw new Error('target outside allowlist: ' + t.dir);
    for (const f of walkFiles(resolved, exts)) files.push(f);
  }
  const l1 = new Map();   // hash -> [paths]
  const l2 = new Map();   // hash -> [paths]
  const readCache = new Map(); // path -> text（上限缓存，供 L3 按需读取）
  const readCached = (f) => {
    if (readCache.has(f)) return readCache.get(f);
    let text = '';
    try { text = fs.readFileSync(f, 'utf8'); } catch { /* unreadable */ }
    if (readCache.size >= 1500) { const first = readCache.keys().next().value; readCache.delete(first); }
    readCache.set(f, text);
    return text;
  };
  for (const f of files) {
    let buf; try { buf = fs.readFileSync(f); } catch { continue; }
    if (buf.length > maxBytes) continue;
    const h1 = sha256Buf(buf);
    (l1.get(h1) || l1.set(h1, []).get(h1)).push(f);
    const canon = engine === 'ts'
      ? canonicalAst(ts, buf.toString('utf8'), path.extname(f).slice(1).toLowerCase())
      : fallbackCanonical(buf.toString('utf8'));
    const h2 = structHash(canon);
    (l2.get(h2) || l2.set(h2, []).get(h2)).push(f);
  }
  const groupsOf = (m) => [...m.entries()].filter(([, v]) => v.length > 1)
    .map(([hash, paths]) => ({ hash, count: paths.length, paths: paths.sort() }));
  const l1Groups = groupsOf(l1);
  const l2Groups = groupsOf(l2);
  // L3：对 L2 同簇内两两评分 + 同名跨目标文件两两评分（文件按需读取，避免全量驻留内存）
  const reviewQueue = [];
  const seen = new Set();
  const scorePair = (a, b) => {
    const key = a < b ? a + '\u0000' + b : b + '\u0000' + a;
    if (seen.has(key)) return null;
    seen.add(key);
    const { score } = jaccardText(readCached(a), readCached(b));
    return { a, b, score: Math.round(score * 1000) / 1000 };
  };
  for (const g of l2Groups) {
    for (let i = 0; i < g.paths.length; i++)
      for (let j = i + 1; j < g.paths.length; j++) {
        const p = scorePair(g.paths[i], g.paths[j]);
        if (p && p.score >= (opts.reviewThreshold ?? 0.75)) reviewQueue.push(p);
      }
  }
  const byBase = new Map();
  for (const f of files) {
    const base = path.basename(f);
    (byBase.get(base) || byBase.set(base, []).get(base)).push(f);
  }
  for (const [base, ps] of byBase) {
    if (ps.length < 2 || ps.length > 40) continue;
    for (let i = 0; i < ps.length; i++)
      for (let j = i + 1; j < ps.length; j++) {
        const p = scorePair(ps[i], ps[j]);
        if (p && p.score >= (opts.reviewThreshold ?? 0.75)) reviewQueue.push(p);
      }
  }
  reviewQueue.sort((x, y) => y.score - x.score);
  return { engine, fileCount: files.length, l1Groups, l2Groups, reviewQueue };
}

export function toCsvL1(groups) {
  const rows = ['group_hash,copy_count,paths'];
  for (const g of groups) rows.push(`${g.hash},${g.count},"${g.paths.join(' | ')}"`);
  return rows.join('\n') + '\n';
}

export function toCsvReview(queue) {
  const rows = ['score,path_a,path_b'];
  for (const p of queue) rows.push(`${p.score},"${p.a}","${p.b}"`);
  return rows.join('\n') + '\n';
}

// ── CLI ──
function parseArgs(argv) {
  const args = { targets: [], allow: ALLOWLIST.slice(), out: DEFAULT_OUT, tsDir: DEFAULT_TS_DIR, engine: 'auto', reviewThreshold: 0.75 };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--target') args.targets.push(argv[++i]);
    else if (a === '--out') args.out = argv[++i];
    else if (a === '--ts-dir') args.tsDir = argv[++i];
    else if (a === '--engine') args.engine = argv[++i];
    else if (a === '--review-threshold') args.reviewThreshold = parseFloat(argv[++i]);
    else if (a === '--allow') { const r = path.resolve(argv[++i]); if (!args.allow.includes(r)) args.allow.push(r); }
  }
  return args;
}

export async function main(argv) {
  const args = parseArgs(argv);
  if (!args.targets.length) {
    console.error('用法: node dedup-triple-scan.mjs --target <dir> [--target …] [--out <dir>] [--ts-dir <dir>] [--engine auto|ts|fallback]');
    return 1;
  }
  const allowRoots = args.allow.map(r => path.resolve(r));
  const t0 = Date.now();
  const result = await tripleScan(
    args.targets.map(dir => ({ dir, allowRoot: allowRoots.find(r => resolveUnder(r, dir)) })),
    { tsDir: args.tsDir, engine: args.engine, reviewThreshold: args.reviewThreshold },
  );
  fs.mkdirSync(args.out, { recursive: true });
  fs.writeFileSync(path.join(args.out, 'dedup-report.json'), JSON.stringify({
    generated: new Date().toISOString(), engine: result.engine, fileCount: result.fileCount,
    l1GroupCount: result.l1Groups.length, l2GroupCount: result.l2Groups.length,
    reviewQueueCount: result.reviewQueue.length, ms: Date.now() - t0,
    l1Groups: result.l1Groups, l2Groups: result.l2Groups, reviewQueue: result.reviewQueue,
  }, null, 1));
  fs.writeFileSync(path.join(args.out, 'dedup-l1.csv'), toCsvL1(result.l1Groups));
  fs.writeFileSync(path.join(args.out, 'dedup-review-queue.csv'), toCsvReview(result.reviewQueue));
  console.log(`engine=${result.engine} files=${result.fileCount} L1簇=${result.l1Groups.length} L2簇=${result.l2Groups.length} 复核队列=${result.reviewQueue.length} 用时=${Date.now() - t0}ms`);
  console.log('输出: ' + args.out + '/{dedup-report.json,dedup-l1.csv,dedup-review-queue.csv}');
  return 0;
}

if (process.argv[1] && import.meta.url === (await import('node:url')).pathToFileURL(path.resolve(process.argv[1])).href) {
  process.exit(await main(process.argv.slice(2)));
}
