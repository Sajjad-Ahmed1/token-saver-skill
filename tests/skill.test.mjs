import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {existsSync, readdirSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const skill = await readFile(path.join(root, 'SKILL.md'), 'utf8');

test('has valid basic Agent Skill metadata', () => {
  assert.ok(skill.startsWith('---\n'));
  assert.match(skill, /^name: token-saver$/m);
  assert.match(skill, /^description: .+$/m);
});

test('keeps success and quality as optimization criteria', () => {
  assert.match(skill, /cost per successfully completed task/);
  assert.match(skill, /Do not claim a percentage saved/);
  assert.match(skill, /high-stakes work/);
});

test('covers major token-cost sources without blind caps', () => {
  for (const phrase of ['cache hit/miss', 'tool output', 'retries', 'stable prefixes', 'acceptance criteria']) {
    assert.ok(skill.toLowerCase().includes(phrase.toLowerCase()), 'missing: ' + phrase);
  }
  assert.match(skill, /Do not cap output blindly/);
  assert.match(skill, /Parallelize only independent work/);
});

test('proactively right-sizes relevant work and limits always-on overhead', () => {
  assert.match(skill, /Apply lightweight habits silently/);
  assert.match(skill, /For simple questions, answer directly without tools/);
  assert.match(skill, /routine savings behavior invisible/);
  assert.ok(existsSync(path.join(root, 'references/always-on.md')));
});

test('all routed references exist and package guides are populated', async () => {
  for (const relative of ['references/platform-notes.md', 'references/evaluation.md', 'references/always-on.md']) {
    const file = path.join(root, relative);
    assert.ok(existsSync(file), 'missing: ' + relative);
    assert.ok((await readFile(file, 'utf8')).trim().length > 100);
  }
  assert.ok(readdirSync(path.join(root, 'tests')).length > 0);
});

test('manual smoke cases include unknown-provider and high-stakes guardrails', async () => {
  const evaluation = await readFile(path.join(root, 'references/evaluation.md'), 'utf8');
  assert.match(evaluation, /Unknown provider/);
  assert.match(evaluation, /High-stakes task/);
  assert.match(evaluation, /Repeated context/);
  assert.match(evaluation, /Too many retries/);
});

