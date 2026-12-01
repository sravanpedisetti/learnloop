export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { prompt, systemInstruction, responseMimeType, model } = req.body || {};
  if (!prompt) {
    return res.status(400).json({ error: 'Missing prompt in request body' });
  }

  // Uses GEMINI_API_KEY first; add GEMINI_API_KEY_2 / _3 in Vercel for extra daily quota
  const apiKeys = [
    process.env.GEMINI_API_KEY,
    process.env.GEMINI_API_KEY_2,
    process.env.GEMINI_API_KEY_3
  ].filter(Boolean);

  if (apiKeys.length === 0) {
    return res.status(500).json({ error: 'Missing GEMINI_API_KEY in Vercel env' });
  }

  // Build deduplicated fallback chain (skips deprecated gemini-2.5-flash since it routes to 3.5-flash-lite)
  const requestedModel = model && model !== 'gemini-2.5-flash' ? model : null;
  const fallbackModels = [...new Set([
    requestedModel,
    'gemini-3.5-flash-lite',
    'gemini-3.1-flash-lite',
    'gemini-3.8-flash',
    'gemini-3.6-flash',
    'gemini-4-hydrogen'
  ].filter(Boolean))];

  const payload = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    ...(systemInstruction ? { systemInstruction: { parts: [{ text: systemInstruction }] } } : {}),
    ...(responseMimeType ? { generationConfig: { responseMimeType } } : {})
  };

  let lastStatus = 500;
  let lastData = { error: 'All fallback models failed' };

  for (const apiKey of apiKeys) {
    for (const modelName of fallbackModels) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;

      try {
        const r = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        const data = await r.json().catch(() => ({ error: `HTTP ${r.status}` }));

        if (r.ok) {
          res.setHeader('X-Gemini-Model-Used', modelName);
          return res.status(200).json(data);
        }

        lastStatus = r.status;
        lastData = data;

        // Quota hit, overloaded, or unavailable model -> try next model
        if ([404, 429, 500, 503].includes(r.status)) {
          continue;
        }

        // Invalid/blocked API key -> skip remaining models for this key and try next key
        if (r.status === 401 || r.status === 403) {
          break;
        }

        // Other client error (e.g. 400) -> return immediately
        return res.status(r.status).json(data);
      } catch (err) {
        lastStatus = 502;
        lastData = { error: err.message };
      }
    }
  }

  return res.status(lastStatus).json(lastData);
}
