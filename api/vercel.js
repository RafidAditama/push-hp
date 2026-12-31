// Perantara ke API Vercel. Token dikirim dari HP, tidak disimpan di server.
const ALLOW = /^\/(v10\/projects\?|v11\/projects(\?|$)|v6\/deployments\?|v13\/deployments(\/[\w-]+)?(\?|$))/;

module.exports = async (req, res) => {
  const { path, method = 'GET', body } = req.body || {};
  const auth = req.headers.authorization;
  if (req.method !== 'POST' || !auth || !ALLOW.test(path || '') || !['GET', 'POST'].includes(method)) {
    return res.status(400).json({ error: { message: 'Permintaan tidak valid' } });
  }
  try {
    const r = await fetch('https://api.vercel.com' + path, {
      method,
      headers: { Authorization: auth, 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    res.status(r.status).json(await r.json().catch(() => ({})));
  } catch (e) {
    res.status(502).json({ error: { message: e.message } });
  }
};
