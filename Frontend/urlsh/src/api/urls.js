import client from './client.js';

export async function listUrls({ skip = 0, limit = 20, short_key } = {}) {
  const params = { skip, limit };
  if (short_key && short_key.trim()) params.short_key = short_key.trim();
  const res = await client.get('/urls/', { params });
  const payload = res.data;
  if (payload?.data) {
    return payload.data;
  }
  return { total: Array.isArray(payload) ? payload.length : 0, items: payload || [] };
}

export async function createShortUrl({ url }) {
  const res = await client.post('/shorten/', { url });
  return res.data; // { original_url, short_url, clicks }
}
