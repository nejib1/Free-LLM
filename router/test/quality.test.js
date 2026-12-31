// Ratings of well-known models, and the spellings providers use for one model.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { qualityPrior, codingPrior } from '../src/catalog.js';
import { modelKey } from '../src/util.js';

const q = (id, name = '') => qualityPrior(id, name);

test('quality: recent models rank above the ones they replaced', () => {
  const order = ['moonshotai/Kimi-K3.1-Pro', 'qwen4-max', 'zai-org/GLM-5.3', 'xiaomi/mimo-v2.6-pro:free', 'openai/gpt-oss-120b', 'meta-llama/llama-3.3-70b-instruct'];
  const got = order.map((id) => q(id));
  assert.deepEqual(got, [...got].sort((a, b) => b - a));
  assert.ok(new Set(got).size === got.length, got.join(' '));
  assert.ok(q('deepseek-ai/DeepSeek-V4.1-Flash') > q('deepseek-ai/DeepSeek-V4-Flash'));
  assert.ok(q('MiniMax-M4') > q('MiniMax-M3.1-Flash') && q('MiniMax-M3.1-Flash') > q('MiniMax-M2.7'));
  assert.ok(codingPrior('kimi-k3.1-pro', '') > q('kimi-k3.1-pro'));
});

test('quality: one model gets one rating, however the provider writes it', () => {
  const same = [
    ['qwen3.8:27b', 'qwen-3.8-27b', 'Qwen/Qwen3.8-27B', 'qwen3-8-27b', 'Qwen 3.8 27B'],
    ['gemini-3.5-flash-lite', 'gemini-3-5-flash-lite', 'Gemini 3.5 Flash Lite'],
    ['kimi-k2.5', 'kimi-k2-5', 'Kimi K2.5'],
    ['qwen3.5-122b-a10b', 'accounts/x/models/qwen3p5-122b-a10b'],
    ['upstage/solar-mini-4-5-free', 'Upstage: Solar Mini 4.5 (free)'],
  ];
  for (const names of same) assert.equal(new Set(names.map((n) => q(n))).size, 1, names.join(' | '));
});

test('quality: sizes and small models are still read from the name', () => {
  assert.ok(q('acme/newmodel-70b') > q('acme/newmodel-8b'));
  assert.ok(q('google/gemma-3-27b-it') > q('google/gemma-3-4b-it'));
  assert.ok(q('gpt-5-mini', 'GPT-5 Mini') < q('gpt-5'));
  assert.ok(q('mimo-v2.6:9b') < 45);
  assert.equal(q('llama-guard-4-12b'), 5);
});

test('model key: "Qwen 3.8 27B" and "Qwen3.8 27B" are the same model', () => {
  for (const n of ['qwen3.8:27b', 'qwen-3.8-27b', 'Qwen 3.8 27B (free)', 'Qwen3.8 27B Instruct']) assert.equal(modelKey(n), 'qwen3.8-27b');
  assert.equal(modelKey('Qwen-Sea-Lion v5 27B'), 'qwen-sea-lion-v5-27b');
});
