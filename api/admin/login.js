const { env, makeSession, setCookie } = require('../_lib');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  try {
    const { pin } = req.body || {};

    if (typeof pin !== 'string' || pin !== env('ADMIN_PIN')) {
      return res.status(401).json({ error: 'Incorrect admin PIN.' });
    }

    setCookie(res, makeSession(), 8 * 60 * 60);
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: 'Login configuration is incomplete.'
    });
  }
};
