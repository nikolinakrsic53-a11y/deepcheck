const API_BASE =
  import.meta.env.VITE_API_URL?.replace(/\/$/, '') || 'http://localhost:5000';

const buildUrl = (path) =>
  path.startsWith('http')
    ? path
    : `${API_BASE}${path.startsWith('/') ? '' : '/'}${path}`;

const parseError = async (res) => {
  let msg = `Request failed (${res.status})`;
  try {
    const data = await res.json();
    msg = data?.message || msg;
  } catch {}
  return msg;
};

export const api = {
  async get(path) {
    const res = await fetch(buildUrl(path), {
      method: 'GET',
      credentials: 'include',
    });
    if (!res.ok) throw new Error(await parseError(res));
    return res.json();
  },

  async del(path) {
    const res = await fetch(buildUrl(path), {
      method: 'DELETE',
      credentials: 'include',
    });
    if (!res.ok) throw new Error(await parseError(res));
    return res.json();
  },

  async postJson(path, body) {
    const res = await fetch(buildUrl(path), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(await parseError(res));
    return res.json();
  },

  async putJson(path, body) {
    const res = await fetch(buildUrl(path), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(await parseError(res));
    return res.json();
  },

  async patchJson(path, body) {
    const res = await fetch(buildUrl(path), {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(await parseError(res));
    return res.json();
  },

  // For multipart/form-data (file uploads). DO NOT set Content-Type manually.
  async postForm(path, formData) {
    const res = await fetch(buildUrl(path), {
      method: 'POST',
      credentials: 'include',
      body: formData,
    });
    if (!res.ok) throw new Error(await parseError(res));
    return res.json();
  },

  async putForm(path, formData) {
    const res = await fetch(buildUrl(path), {
      method: 'PUT',
      credentials: 'include',
      body: formData,
    });
    if (!res.ok) throw new Error(await parseError(res));
    return res.json();
  },
};
