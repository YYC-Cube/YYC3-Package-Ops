// CLI 冒烟测试：以子进程方式真实运行两个工具的主入口（覆盖顶层 main-detection 块）
import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SCRIPTS = path.join(HERE, '..');
const KB_ROOT = '/Volumes/Development/YYC3-KB-UI';
const FIX = fs.mkdtempSync(path.join(os.tmpdir(), 'cli-smoke-'));

before(() => { fs.mkdirSync(FIX, { recursive: true }); });
after(() => { fs.rmSync(FIX, { recursive: true, force: true }); });

describe('dedup-triple-scan CLI', () => {
  test('对 KB-UI 小包跑通并写出三件产物（exit 0）', () => {
    const out = path.join(FIX, 'dedup-out');
    const r = spawnSync(process.execPath, [
      path.join(SCRIPTS, 'dedup-triple-scan.mjs'),
      '--target', path.join(KB_ROOT, 'packages/ui-components/src'),
      '--out', out, '--engine', 'fallback',
    ], { encoding: 'utf8', timeout: 120000 });
    assert.equal(r.status, 0, r.stderr?.slice(0, 300));
    assert.ok(fs.existsSync(path.join(out, 'dedup-report.json')));
    assert.ok(fs.existsSync(path.join(out, 'dedup-l1.csv')));
    assert.ok(fs.existsSync(path.join(out, 'dedup-review-queue.csv')));
    const report = JSON.parse(fs.readFileSync(path.join(out, 'dedup-report.json'), 'utf8'));
    assert.ok(report.fileCount > 0);
    assert.equal(report.engine, 'fallback');
  });
});

describe('project-profile-scan CLI', () => {
  test('对 KB-UI packages 跑通并写出 JSON（exit 0）', () => {
    const out = path.join(FIX, 'profiles.json');
    const r = spawnSync(process.execPath, [
      path.join(SCRIPTS, 'project-profile-scan.mjs'),
      '--target', path.join(KB_ROOT, 'packages'),
      '--out', out,
    ], { encoding: 'utf8', timeout: 300000 });
    assert.equal(r.status, 0, r.stderr?.slice(0, 300));
    const json = JSON.parse(fs.readFileSync(out, 'utf8'));
    assert.ok(json.count >= 30, '应画像全部包目录，实际 ' + json.count);
    const uiComp = json.profiles.find(p => p.name === 'ui-components');
    assert.ok(uiComp, '应含 ui-components');
    assert.ok(uiComp.tsxCount >= 20);
    assert.ok(['A', 'B', 'C'].includes(uiComp.suggestGrade));
  });
});
