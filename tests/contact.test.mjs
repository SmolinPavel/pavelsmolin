import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { onRequestPost } from '../functions/api/contact.js';

const realFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = realFetch; });

const SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const RESEND = 'https://api.resend.com/emails';

// Stands in for Turnstile and Resend, and records which of them were called.
function stubFetch(verify) {
  const calls = [];
  globalThis.fetch = async (url, init) => {
    calls.push({ url, body: JSON.parse(init.body) });
    return url === SITEVERIFY ? verify() : Response.json({ id: '1' });
  };
  return calls;
}

function submit({ env = {}, json = true, ...extra } = {}) {
  const fields = { name: 'Ann', email: 'ann@example.com', message: 'A message that is long enough.', locale: 'en', ...extra };
  return onRequestPost({
    env: { RESEND_API_KEY: 'resend', ...env },
    request: new Request('https://pavelsmolin.com/api/contact', {
      method: 'POST',
      headers: json ? { 'content-type': 'application/json', accept: 'application/json', 'cf-connecting-ip': '203.0.113.7' } : {},
      body: json ? JSON.stringify(fields) : new URLSearchParams(fields),
    }),
  });
}

const env = { TURNSTILE_SECRET_KEY: 'secret' };
const pass = () => Response.json({ success: true });
const urls = (calls) => calls.map(({ url }) => url);

test('without a Turnstile secret the form sends as before', async () => {
  const calls = stubFetch(pass);
  assert.equal((await submit()).status, 200);
  assert.deepEqual(urls(calls), [RESEND]);
});

test('a missing token sends no email', async () => {
  const calls = stubFetch(pass);
  assert.equal((await submit({ env })).status, 403);
  assert.deepEqual(urls(calls), []);
});

test('a form post without JavaScript or a token sends no email', async () => {
  const calls = stubFetch(pass);
  const response = await submit({ env, json: false });
  assert.equal(response.status, 303);
  assert.equal(response.headers.get('location'), 'https://pavelsmolin.com/contact/?sent=0');
  assert.deepEqual(urls(calls), []);
});

test('a rejected token sends no email', async () => {
  const calls = stubFetch(() => Response.json({ success: false }));
  assert.equal((await submit({ env, 'cf-turnstile-response': 'used' })).status, 403);
  assert.deepEqual(urls(calls), [SITEVERIFY]);
});

test('an unreachable Turnstile sends no email', async () => {
  const calls = stubFetch(() => { throw new Error('offline'); });
  assert.equal((await submit({ env, 'cf-turnstile-response': 'token' })).status, 403);
  assert.deepEqual(urls(calls), [SITEVERIFY]);
});

test('a valid token is verified, then one email is sent', async () => {
  const calls = stubFetch(pass);
  assert.equal((await submit({ env, 'cf-turnstile-response': 'token' })).status, 200);
  assert.deepEqual(urls(calls), [SITEVERIFY, RESEND]);
  assert.deepEqual(calls[0].body, { secret: 'secret', response: 'token', remoteip: '203.0.113.7' });
});
