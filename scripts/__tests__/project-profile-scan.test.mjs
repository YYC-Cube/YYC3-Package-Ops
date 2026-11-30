// project-profile-scan.mjs 的测试套件（node:test，零外部依赖）
import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { resolveUnder, ruleGrade, profileProject, scanTargets, main } from '../project-profile-scan.mjs';

const FIX = fs.mkdtempSync(path.join(os.tmpdir(), 'profile-fix-'));
const ROOT = path.join(FIX, 'fleet');
const PROJ = path.join(ROOT, 'proj-good');
const COUPLED = path.join(ROOT, 'yyc3-merchant-admin');
fs.mkdirSync(path.join(PROJ, 'components'), { recursive: true });
fs.mkdirSync(path.join(PROJ, '__tests__'), { recursive: true });
fs.mkdirSync(COUPLED, { recursive: true });

before(() => {
  fs.writeFileSync(path.join(PROJ, 'package.json'), JSON.stringify({
    name: 'proj-good', license: 'MIT',
    dependencies: { next: '15.3.0', react: '19.0.0', tailwindcss: '4.1.0' },
    scripts: { test: 'vitest run' },
  }));
  for (let i = 0; i < 40; i++) fs.writeFileSync(path.join(PROJ, 'components', `widget-${i}.tsx`), `export const W${i} = ${i};\n`);
  fs.writeFileSync(path.join(PROJ, '__tests__', 'widget-0.test.tsx'), 'it("works", () => {});\n');
  fs.writeFileSync(path.join(COUPLED, 'index.ts'), 'export {};\n');
});

after(() => { fs.rmSync(FIX, { recursive: true, force: true }); });

describe('resolveUnder', () => {
  test('根内放行 / 穿越拒绝', () => {
    assert.equal(resolveUnder('/r', '/r/x'), '/r/x');
    assert.equal(resolveUnder('/r', '/r/../x'), null);
  });
});

describe('ruleGrade 分级规则', () => {
  test('高质量+通用 → A', () => {
    const g = ruleGrade({ codeFiles: 60, tsxCount: 40, testCount: 25, loc: 60000, anchored: true, coupled: false });
    assert.equal(g, 'A');
  });
  test('业务耦合+无测试降级', () => {
    const g = ruleGrade({ codeFiles: 20, tsxCount: 5, testCount: 0, loc: 8000, anchored: false, coupled: true });
    assert.equal(g, 'C');
  });
  test('零代码 → D', () => {
    assert.equal(ruleGrade({ codeFiles: 0, tsxCount: 0, testCount: 0, loc: 0, anchored: false, coupled: false }), 'D');
  });
});

describe('profileProject 画像', () => {
  test('计数、锚定栈、许可证、测试脚本', () => {
    const p = profileProject(PROJ, 'proj-good');
    assert.equal(p.codeFiles, 41);
    assert.equal(p.tsxCount, 41); // 40 个组件 + 1 个 .test.tsx
    assert.equal(p.testFiles, 1);
    assert.equal(p.framework, 'next 15.3.0');
    assert.equal(p.license, 'MIT');
    assert.equal(p.hasTestScript, true);
    assert.equal(p.anchoredStack, true);
    assert.equal(p.businessCoupled, false);
    assert.ok(['A', 'B'].includes(p.suggestGrade), '优质项目建议 A/B，实际 ' + p.suggestGrade);
  });
  test('业务耦合项目标记 coupled 且分级受限', () => {
    const p = profileProject(COUPLED, 'yyc3-merchant-admin');
    assert.equal(p.businessCoupled, true);
    assert.equal(p.suggestGrade, 'C'); // 零测试 + 强耦合：规则分 -2 → C
  });
});

describe('scanTargets / main', () => {
  test('scanTargets 遍历舰队目录下的各项目', () => {
    const profiles = scanTargets([ROOT]);
    assert.equal(profiles.length, 2);
    assert.ok(profiles.some(p => p.name === 'proj-good'));
    assert.ok(profiles.some(p => p.name === 'yyc3-merchant-admin'));
  });
  test('main 无 --out 时打印 JSON（else 分支）', () => {
    const log = console.log; let captured = '';
    console.log = (m) => { captured += String(m); };
    try { assert.equal(main(['--target', ROOT, '--allow', FIX]), 0); } finally { console.log = log; }
    const json = JSON.parse(captured);
    assert.equal(json.count, 2);
  });
  test('main 白名单外目标抛错', () => {
    assert.throws(() => main(['--target', FIX]), /outside allowlist/);
  });
  test('main 写出 JSON（--allow 授权临时根）', () => {
    const out = path.join(FIX, 'profiles.json');
    const code = main(['--target', ROOT, '--allow', FIX, '--out', out]);
    assert.equal(code, 0);
    const json = JSON.parse(fs.readFileSync(out, 'utf8'));
    assert.equal(json.count, 2);
  });
});
