'use strict';
const { Actor } = require('apify');
const BASE = 'https://shotmint.creasework.com';

Actor.main(async () => {
  const input = (await Actor.getInput()) || {};
  const list = Array.isArray(input.pdfUrls) && input.pdfUrls.length
    ? input.pdfUrls
    : ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'];
  const useOcr = input.ocr !== false;
  const lang = (input.lang && String(input.lang).trim()) || 'eng';

  let apiKey = (input.shotmintApiKey && String(input.shotmintApiKey).trim()) || process.env.SHOTMINT_API_KEY;
  if (!apiKey) {
    const kr = await fetch(`${BASE}/v1/keys/free`, { method: 'POST' });
    const kj = await kr.json();
    if (!kr.ok || !kj.key) throw new Error('Could not obtain Shotmint API key');
    apiKey = kj.key;
  }

  for (const rawUrl of list) {
    const url = String(rawUrl || '').trim();
    if (!url) continue;
    const res = await fetch(`${BASE}/v1/pdf/extract`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-API-Key': apiKey },
      body: JSON.stringify({ url, ocr: useOcr, lang }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(`PDF extract failed for ${url} (HTTP ${res.status}): ${data.error || JSON.stringify(data).slice(0, 200)}`);
    const text = typeof data.text === 'string' ? data.text : '';
    await Actor.pushData({
      url,
      pages: typeof data.pages === 'number' ? data.pages : (data.page_count || null),
      chars: text.length,
      ocrUsed: Boolean(data.ocr || data.ocr_used || useOcr),
      text,
      metadata: data.metadata || data.info || {},
    });
  }
});
