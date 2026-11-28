// Unit tests for router/src/filters.js (think-tag stripper and tool-call rescue).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { thinkStripper, rescueToolCalls, toolRescuer } from '../src/filters.js';

// Feed chunks through a stripper and merge consecutive events of the same type.
function strip(chunks) {
  const s = thinkStripper();
  const evs = [...chunks.flatMap((c) => s.push(c)), ...s.flush()];
  const merged = [];
  for (const e of evs) {
    const last = merged[merged.length - 1];
    if (last && last.t === e.t) last.v += e.v;
    else merged.push({ ...e });
  }
  return merged;
}

test('thinkStripper: text without think tags passes through unchanged', () => {
  assert.deepEqual(strip(['Hello ', 'world', '!']), [{ t: 'text', v: 'Hello world!' }]);
});

test('thinkStripper: a < that does not start a tag is not swallowed', () => {
  assert.deepEqual(strip(['if a <', ' b then <b>bold</b>']), [{ t: 'text', v: 'if a < b then <b>bold</b>' }]);
  assert.deepEqual(strip(['ends with <th']), [{ t: 'text', v: 'ends with <th' }]);
});

test('thinkStripper: a whole <think> block becomes reasoning', () => {
  assert.deepEqual(strip(['<think>plan it</think>\n\nThe answer is 4.']), [
    { t: 'reasoning', v: 'plan it' },
    { t: 'text', v: 'The answer is 4.' },
  ]);
});

test('thinkStripper: tags split across chunks ("<thi" + "nk>…")', () => {
  assert.deepEqual(strip(['Sure. <thi', 'nk>step 1, step 2</th', 'ink>Done.']), [
    { t: 'text', v: 'Sure. ' },
    { t: 'reasoning', v: 'step 1, step 2' },
    { t: 'text', v: 'Done.' },
  ]);
});

test('thinkStripper: one character per chunk', () => {
  const src = '<think>abc</think>xyz';
  assert.deepEqual(strip([...src]), [{ t: 'reasoning', v: 'abc' }, { t: 'text', v: 'xyz' }]);
});

test('thinkStripper: <thinking> variant and upper case', () => {
  assert.deepEqual(strip(['<THINKING>hm</Thinking>ok']), [{ t: 'reasoning', v: 'hm' }, { t: 'text', v: 'ok' }]);
});

test('thinkStripper: unclosed block is flushed as reasoning', () => {
  assert.deepEqual(strip(['<think>still going']), [{ t: 'reasoning', v: 'still going' }]);
});

const TOOLS = ['get_weather', 'read_file'];

test('rescueToolCalls: plain JSON tool call', () => {
  const calls = rescueToolCalls('{"name": "get_weather", "arguments": {"city": "Paris"}}', TOOLS);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].name, 'get_weather');
  assert.deepEqual(JSON.parse(calls[0].arguments), { city: 'Paris' });
  assert.match(calls[0].id, /^call_/);
});

test('rescueToolCalls: JSON inside a code fence', () => {
  const calls = rescueToolCalls('```json\n{"name": "read_file", "arguments": {"path": "a.txt"}}\n```', TOOLS);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].name, 'read_file');
  assert.deepEqual(JSON.parse(calls[0].arguments), { path: 'a.txt' });
});

test('rescueToolCalls: arguments given as a JSON string', () => {
  const calls = rescueToolCalls('{"name": "get_weather", "arguments": "{\\"city\\": \\"Rome\\"}"}', TOOLS);
  assert.deepEqual(JSON.parse(calls[0].arguments), { city: 'Rome' });
});

test('rescueToolCalls: <tool_call> tags, several calls', () => {
  const text = '<tool_call>{"name": "get_weather", "arguments": {"city": "Oslo"}}</tool_call>\n<tool_call>{"name": "read_file", "arguments": {"path": "b"}}</tool_call>';
  const calls = rescueToolCalls(text, TOOLS);
  assert.deepEqual(calls.map((c) => c.name), ['get_weather', 'read_file']);
});

test('rescueToolCalls: <function=name> syntax', () => {
  const calls = rescueToolCalls('<function=read_file>{"path": "c.md"}</function>', TOOLS);
  assert.equal(calls.length, 1);
  assert.deepEqual(JSON.parse(calls[0].arguments), { path: 'c.md' });
});

test('rescueToolCalls: unknown tool names are left alone', () => {
  assert.deepEqual(rescueToolCalls('{"name": "rm_rf", "arguments": {}}', TOOLS), []);
  assert.deepEqual(rescueToolCalls('<function=rm_rf>{}</function>', TOOLS), []);
});

test('rescueToolCalls: ordinary text gives no calls', () => {
  assert.deepEqual(rescueToolCalls('The weather in Paris is sunny.', TOOLS), []);
});

function run(rescuer, chunks) {
  const out = chunks.flatMap((v) => rescuer.push({ t: 'text', v }));
  return { out, end: rescuer.flush() };
}

test('toolRescuer: normal text streams through without delay', () => {
  const r = toolRescuer(TOOLS);
  const { out, end } = run(r, ['Hello there, ', 'how can I help?']);
  assert.equal(out.map((e) => e.v).join(''), 'Hello there, how can I help?');
  assert.deepEqual(end, { events: [], rescued: false });
});

test('toolRescuer: text that starts like a tool call is held and converted', () => {
  const r = toolRescuer(TOOLS);
  const { out, end } = run(r, ['{"na', 'me": "get_weather", "arguments": ', '{"city": "Paris"}}']);
  assert.deepEqual(out, []);
  assert.equal(end.rescued, true);
  assert.deepEqual(end.events.map((e) => e.t), ['tool_start', 'tool_args']);
  assert.equal(end.events[0].name, 'get_weather');
  assert.deepEqual(JSON.parse(end.events[1].v), { city: 'Paris' });
});

test('toolRescuer: baseIndex offsets the tool indexes', () => {
  const r = toolRescuer(TOOLS);
  r.push({ t: 'text', v: '<tool_call>{"name": "read_file", "arguments": {"path": "x"}}</tool_call>' });
  const end = r.flush(2);
  assert.equal(end.events[0].i, 2);
});

test('toolRescuer: held text that is not a valid call is given back as text', () => {
  const r = toolRescuer(TOOLS);
  const { out, end } = run(r, ['{"name": "rm_rf", "arguments": {}}']);
  assert.deepEqual(out, []);
  assert.equal(end.rescued, false);
  assert.deepEqual(end.events, [{ t: 'text', v: '{"name": "rm_rf", "arguments": {}}' }]);
});

test('toolRescuer: no tools offered or non-text events pass through', () => {
  const none = toolRescuer([]);
  assert.deepEqual(none.push({ t: 'text', v: '{"name": "get_weather"}' }), [{ t: 'text', v: '{"name": "get_weather"}' }]);
  const r = toolRescuer(TOOLS);
  assert.deepEqual(r.push({ t: 'reasoning', v: 'x' }), [{ t: 'reasoning', v: 'x' }]);
});
