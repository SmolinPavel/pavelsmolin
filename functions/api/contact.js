// Cloudflare Pages Function behind the contact form.
// Accepts JSON (from the enhanced form) or form-encoded bodies (no-JS fallback) and
// forwards the message through Resend. Required binding: RESEND_API_KEY. Optional:
// CONTACT_TO (default hello@pavelsmolin.com), CONTACT_FROM (a sender on a domain
// verified in Resend, default "Pavel Smolin Website <contact@pavelsmolin.com>"),
// TURNSTILE_SECRET_KEY (turns the bot check on; the build then needs PUBLIC_TURNSTILE_SITE_KEY).

const DEFAULT_TO = 'hello@pavelsmolin.com';
const DEFAULT_FROM = 'Pavel Smolin Website <contact@pavelsmolin.com>';
const LIMITS = { name: 120, email: 200, message: 5000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const text = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

// Tokens are single-use, so a replayed submission fails here too.
async function isHuman(token, secret, ip) {
  if (typeof token !== 'string' || !token) return false;
  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret, response: token, ...(ip && { remoteip: ip }) }),
      signal: AbortSignal.timeout(10_000),
    });
    const result = await response.json();
    if (!result.success) console.warn('Turnstile rejected a submission', result['error-codes']);
    return result.success === true;
  } catch (error) {
    console.error('Could not reach Turnstile', error);
    return false;
  }
}

export async function onRequestPost({ request, env }) {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  let fields = {};
  try {
    fields = (request.headers.get('content-type') ?? '').includes('application/json')
      ? await request.json()
      : Object.fromEntries((await request.formData()).entries());
  } catch {
    fields = {};
  }
  const locale = ['ru', 'pl'].includes(fields.locale) ? fields.locale : 'en';
  const respond = (status, code) => {
    if (wantsJson) return Response.json({ ok: status === 200, code }, { status });
    const prefix = locale === 'en' ? '' : `/${locale}`;
    return Response.redirect(new URL(`${prefix}/contact/?sent=${status === 200 ? 1 : 0}`, request.url), 303);
  };

  // Honeypot filled or the form submitted within two seconds of loading: a bot. Pretend it worked.
  const started = Number(fields.started);
  if (fields.website || (started && Date.now() - started < 2000)) return respond(200, 'ok');

  const name = text(fields.name, LIMITS.name);
  const email = text(fields.email, LIMITS.email);
  const message = text(fields.message, LIMITS.message);
  if (!name || !message || !EMAIL.test(email)) return respond(422, 'invalid');
  if (!env.RESEND_API_KEY) return respond(503, 'not_configured');
  if (env.TURNSTILE_SECRET_KEY) {
    const human = await isHuman(fields['cf-turnstile-response'], env.TURNSTILE_SECRET_KEY, request.headers.get('cf-connecting-ip'));
    if (!human) return respond(403, 'bot_check_failed');
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.CONTACT_FROM || DEFAULT_FROM,
      to: [env.CONTACT_TO || DEFAULT_TO],
      reply_to: email,
      subject: `Website contact from ${name}`,
      text: `${message}\n\n—\nFrom: ${name} <${email}>\nLocale: ${locale}\nPage: ${request.headers.get('referer') ?? 'unknown'}`,
    }),
  });
  if (!response.ok) return respond(502, 'send_failed');
  return respond(200, 'ok');
}

export function onRequest({ request }) {
  return request.method === 'POST' ? undefined : new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
}
