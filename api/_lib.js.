const crypto = require('node:crypto');

function env(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing configuration: ${name}`);
  return value;
}

function signature(payload) {
  return crypto.createHmac('sha256', env('SESSION_SECRET'))
    .update(payload).digest('hex');
}

function makeSession() {
  const payload = String(Date.now() + 8 * 60 * 60 * 1000);
  return `${payload}.${signature(payload)}`;
}

function isAdmin(req) {
  const cookies = (req.headers.cookie || '').split(';');
  const token = cookies.find(x => x.trim().startsWith('frida_admin='))
    ?.trim().split('=').slice(1).join('=');

  if (!token) return false;

  const [payload, sig] = decodeURIComponent(token).split('.');
  if (!payload || !sig || Number(payload) <= Date.now()) return false;

  const expected = signature(payload);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);

  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function setCookie(res, value, maxAge) {
  res.setHeader('Set-Cookie',
    `frida_admin=${encodeURIComponent(value)}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${maxAge}`);
}

async function db(path, options = {}) {
  const url = env('SUPABASE_URL').replace(/\/$/, '');
  const key = env('SUPABASE_SERVICE_ROLE_KEY');

  const response = await fetch(`${url}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });

  const body = await response.text();
  if (!response.ok) throw new Error(body || 'Database error');
  return body ? JSON.parse(body) : null;
}

function sendError(res, error) {
  console.error(error);
  res.status(500).json({ error: 'Server error. Periksa konfigurasi.' });
}

module.exports = { env, makeSession, isAdmin, setCookie, db, sendError };
