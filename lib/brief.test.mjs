import { test } from 'node:test';
import assert from 'node:assert/strict';

// Minimal stand-ins for the form, its status line and submit button.
const fakeForm = () => {
  const out = { textContent: '' }, btn = { disabled: false };
  globalThis.FormData = class { get(k) { return { n: 'Ana', e: 'ana@x.com' }[k]; } };
  return { out, btn, reset() { this.wasReset = true; }, querySelector: (s) => (s.includes('status') ? out : btn) };
};

test('no endpoint: copies to clipboard', async () => {
  delete process.env.NEXT_PUBLIC_FORM_ENDPOINT;
  let copied;
  Object.defineProperty(globalThis, 'navigator', { value: { clipboard: { writeText: async (t) => { copied = t; } } }, configurable: true });
  const { submitBrief } = await import('./brief.js?copy');
  const f = fakeForm();
  await submitBrief(f, 'BRIEF');
  assert.equal(copied, 'BRIEF');
  assert.match(f.out.textContent, /^Copied/);
});

test('endpoint: posts JSON, resets on success, reports failure', async () => {
  process.env.NEXT_PUBLIC_FORM_ENDPOINT = 'https://formspree.io/f/test';
  const { submitBrief } = await import('./brief.js?send');
  let sent;
  globalThis.fetch = async (url, o) => { sent = { url, body: JSON.parse(o.body) }; return { ok: true }; };
  const f = fakeForm();
  await submitBrief(f, 'BRIEF');
  assert.deepEqual(sent, { url: 'https://formspree.io/f/test', body: { name: 'Ana', email: 'ana@x.com', message: 'BRIEF' } });
  assert.ok(f.wasReset);
  assert.equal(f.btn.disabled, false);

  globalThis.fetch = async () => ({ ok: false, status: 500 });
  const g = fakeForm();
  await submitBrief(g, 'BRIEF');
  assert.match(g.out.textContent, /^Sending failed/);
  assert.ok(!g.wasReset);
});
