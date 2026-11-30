// dedup-triple-scan.mjs 的测试套件（node:test，零外部依赖）
import { test, describe, before, after, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import {
  resolveUnder, sha256Buf, canonicalAst, structHash, fallbackCanonical,
  tokenMultiset, jaccardMultiset, jaccardText, tripleScan, toCsvL1, toCsvReview,
} from '../dedup-triple-scan.mjs';

// 条件跳过辅助（置于使用点之前）
const testSkipIf = (skip) => (skip ? it.skip : it);

// TypeScript 引擎（可用则测 ts 路径；不可用则跳过 ts 用例，fallback 用例不受影响）
const TS_DIR = '/Volumes/Development/YYC3-KB-UI/node_modules/typescript';
const tsAvailable = fs.existsSync(path.join(TS_DIR, 'package.json'));
const ts = tsAvailable ? createRequire(path.join(TS_DIR, 'package.json'))('typescript') : null;

const FIX = fs.mkdtempSync(path.join(os.tmpdir(), 'dedup-fix-'));
const T1 = path.join(FIX, 'proj-a', 'src');
const T2 = path.join(FIX, 'proj-b', 'components');
fs.mkdirSync(T1, { recursive: true });
fs.mkdirSync(T2, { recursive: true });

const COMPONENT_A = `import React from "react";
export function Card({ title, body }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <p>{body}</p>
    </div>
  );
}
`;
// 改名副本：标识符/字符串不同 → L1 不同、L2 应相同
const COMPONENT_B = COMPONENT_A
  .replaceAll('Card', 'Panel')
  .replaceAll('card', 'panel')
  .replaceAll('title', 'heading')
  .replaceAll('body', 'content');
const UNRELATED = `export const meaning = 42;\nexport function answer() { return meaning; }\n`;

before(() => {
  fs.writeFileSync(path.join(T1, 'card.tsx'), COMPONENT_A);
  fs.writeFileSync(path.join(T2, 'panel.tsx'), COMPONENT_B);
  fs.writeFileSync(path.join(T1, 'answer.ts'), UNRELATED);
  fs.writeFileSync(path.join(T2, 'answer.ts'), UNRELATED); // 跨目录逐字节相同
});

after(() => { fs.rmSync(FIX, { recursive: true, force: true }); });

describe('resolveUnder 白名单边界', () => {
  test('根内路径放行', () => {
    assert.equal(resolveUnder('/allow/root', '/allow/root/sub/file.ts'), '/allow/root/sub/file.ts');
  });
  test('穿越路径（../）拒绝', () => {
    assert.equal(resolveUnder('/allow/root', '/allow/root/../escape.ts'), null);
  });
  test('无关绝对路径拒绝', () => {
    assert.equal(resolveUnder('/allow/root', '/other/file.ts'), null);
  });
});

describe('L1 字节哈希', () => {
  test('同内容同哈希', () => {
    assert.equal(sha256Buf(Buffer.from('abc')), sha256Buf(Buffer.from('abc')));
  });
  test('异内容异哈希', () => {
    assert.notEqual(sha256Buf(Buffer.from('abc')), sha256Buf(Buffer.from('abd')));
  });
});

describe('L2 结构哈希（fallback 引擎）', () => {
  test('改名副本归一后哈希相同', () => {
    assert.equal(structHash(fallbackCanonical(COMPONENT_A)), structHash(fallbackCanonical(COMPONENT_B)));
  });
  test('不同代码哈希不同', () => {
    assert.notEqual(structHash(fallbackCanonical(COMPONENT_A)), structHash(fallbackCanonical(UNRELATED)));
  });
});

describe('L3 Jaccard 相似度', () => {
  test('相同文本=1', () => {
    assert.equal(jaccardMultiset(tokenMultiset('a b c'), tokenMultiset('a b c')), 1);
  });
  test('完全不同=0', () => {
    assert.equal(jaccardMultiset(tokenMultiset('aaa'), tokenMultiset('bbb')), 0);
  });
  test('jaccardText 返回 score 与 threshold', () => {
    const r = jaccardText('const a = 1;', 'const a = 1;');
    assert.equal(r.score, 1);
    assert.ok('threshold' in r);
  });
});

describe('tripleScan 三层扫描', () => {
  test('L1 抓跨目录逐字节副本，L2 抓改名副本，L3 队列含高分对', async () => {
    const r = await tripleScan(
      [{ dir: T1, allowRoot: FIX }, { dir: T2, allowRoot: FIX }],
      { engine: 'fallback', tsDir: FIX, reviewThreshold: 0.5 }, // 固定 fallback，不依赖 TypeScript 安装
    );
    assert.equal(r.engine, 'fallback');
    const l1Hit = r.l1Groups.find(g => g.paths.some(p => p.endsWith('answer.ts')));
    assert.ok(l1Hit, '应有 L1 逐字节簇');
    assert.equal(l1Hit.count, 2);
    const l2Hit = r.l2Groups.find(g => g.paths.some(p => p.endsWith('card.tsx')));
    assert.ok(l2Hit, '应有 L2 改名副本簇');
    assert.equal(l2Hit.count, 2);
    const pair = r.reviewQueue.find(p =>
      (p.a.endsWith('card.tsx') && p.b.endsWith('panel.tsx')) ||
      (p.a.endsWith('panel.tsx') && p.b.endsWith('card.tsx')));
    assert.ok(pair, '复核队列应含 card/panel 对');
    assert.ok(pair.score >= 0.5, '改名副本相似度应 ≥0.5，实际 ' + pair.score);
  });
  test('目标越出 allowRoot 抛错', async () => {
    await assert.rejects(
      () => tripleScan([{ dir: FIX, allowRoot: path.join(FIX, 'proj-a') }], { engine: 'fallback' }),
      /outside allowlist/,
    );
  });
});

describe('CSV 输出', () => {
  test('toCsvL1 / toCsvReview 表头与转义', () => {
    const csv = toCsvL1([{ hash: 'h1', count: 2, paths: ['/a/x.ts', '/b/x.ts'] }]);
    assert.ok(csv.startsWith('group_hash,copy_count,paths'));
    assert.ok(csv.includes('h1,2,"/a/x.ts | /b/x.ts"'));
    const rv = toCsvReview([{ score: 0.9, a: '/a', b: '/b' }]);
    assert.ok(rv.startsWith('score,path_a,path_b'));
    assert.ok(rv.includes('0.9,"/a","/b"'));
  });
});

describe('CLI main 与引擎回退', () => {
  test('无 target 返回 1 并打印用法', async () => {
    const { main } = await import('../dedup-triple-scan.mjs');
    const err = console.error; let captured = '';
    console.error = (m) => { captured = String(m); };
    try { assert.equal(await main([]), 1); } finally { console.error = err; }
    assert.ok(captured.includes('用法'));
  });
  test('engine=auto + 非法 ts-dir → 回退 fallback 并写出三件产物', async () => {
    const { main } = await import('../dedup-triple-scan.mjs');
    const out = path.join(FIX, 'dedup-out');
    const code = await main(['--target', T1, '--target', T2, '--allow', FIX, '--out', out, '--ts-dir', path.join(FIX, 'no-such-ts'), '--engine', 'auto']);
    assert.equal(code, 0);
    const report = JSON.parse(fs.readFileSync(path.join(out, 'dedup-report.json'), 'utf8'));
    assert.equal(report.engine, 'fallback');
    assert.ok(fs.existsSync(path.join(out, 'dedup-l1.csv')));
    assert.ok(fs.existsSync(path.join(out, 'dedup-review-queue.csv')));
    assert.ok(report.fileCount >= 4);
    assert.ok(report.l1GroupCount >= 1);
  });
  test('loadTs 对不存在目录抛错', async () => {
    const { loadTs } = await import('../dedup-triple-scan.mjs');
    assert.throws(() => loadTs(path.join(FIX, 'no-such-ts')));
  });
  test('walkFiles 跳过 node_modules 等目录且对不可读目录不抛错', async () => {
    const { walkFiles } = await import('../dedup-triple-scan.mjs');
    const skipFix = fs.mkdtempSync(path.join(os.tmpdir(), 'skip-fix-'));
    fs.mkdirSync(path.join(skipFix, 'node_modules', 'pkg'), { recursive: true });
    fs.writeFileSync(path.join(skipFix, 'node_modules', 'pkg', 'hidden.ts'), 'export const h = 1;\n');
    fs.writeFileSync(path.join(skipFix, 'real.ts'), 'export const r = 2;\n');
    try {
      const files = walkFiles(skipFix, ['ts']);
      assert.equal(files.length, 1, 'node_modules 内文件应被跳过，实际 ' + JSON.stringify(files));
      assert.ok(files[0].endsWith('real.ts'));
      // 不可读目录的 catch 分支
      const locked = path.join(skipFix, 'locked');
      fs.mkdirSync(locked, { recursive: true });
      fs.chmodSync(locked, 0o000);
      try { assert.ok(Array.isArray(walkFiles(locked, ['ts']))); } finally { fs.chmodSync(locked, 0o755); }
    } finally { fs.rmSync(skipFix, { recursive: true, force: true }); }
  });
});

describe('canonicalAst（TypeScript 引擎）', () => {
  testSkipIf(!tsAvailable)('改名副本结构哈希相同', () => {
    assert.equal(
      structHash(canonicalAst(ts, COMPONENT_A, 'tsx')),
      structHash(canonicalAst(ts, COMPONENT_B, 'tsx')),
    );
  });
  testSkipIf(!tsAvailable)('不同代码结构哈希不同', () => {
    assert.notEqual(
      structHash(canonicalAst(ts, COMPONENT_A, 'tsx')),
      structHash(canonicalAst(ts, UNRELATED, 'ts')),
    );
  });
  testSkipIf(!tsAvailable)('字符串字面量差异不改变结构哈希', () => {
    const withDiffStr = COMPONENT_A.replaceAll('card', 'tile'); // className 值不同
    assert.equal(
      structHash(canonicalAst(ts, COMPONENT_A, 'tsx')),
      structHash(canonicalAst(ts, withDiffStr, 'tsx')),
    );
  });
});
