const { setCookie } = require('../_lib');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      error: 'Method not allowed.'
    });
  }

  setCookie(res, '', 0);

  return res.status(200).json({
    ok: true
  });
};
