
const { db, isAdmin, sendError } = require('./_lib');

module.exports = async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const events = await db(
        'events?select=id,name,date,location,status,rundown,created_at&order=created_at.desc'
      );
      return res.status(200).json({ events });
    }

    if (!isAdmin(req)) {
      return res.status(401).json({ error: 'Silakan masuk sebagai admin.' });
    }

    if (req.method === 'POST') {
      const { name, date, location, rundown } = req.body || {};

      if (!Array.isArray(rundown) || !rundown.length) {
        return res.status(400).json({ error: 'Rundown kosong.' });
      }

      const rows = await db('events?select=*', {
        method: 'POST',
        headers: { Prefer: 'return=representation' },
        body: JSON.stringify([{
          name, date: date || null, location,
          status: 'Akan datang', rundown
        }])
      });

      return res.status(201).json({ event: rows[0] });
    }

    return res.status(405).json({ error: 'Metode tidak diizinkan.' });
  } catch (error) {
    sendError(res, error);
  }
};
