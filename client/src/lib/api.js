export class ApiError extends Error {
  constructor(status, code, message, progress = null) {
    super(message);
    this.status = status;
    this.code = code;
    this.progress = progress;
  }
}

async function request(path, options = {}) {
  const { method = 'GET', body } = options;

  const headers = {};
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  let response;
  try {
    response = await fetch(`/api${path}`, {
      method,
      credentials: 'include',
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(
      0,
      'NETWORK_ERROR',
      'Koneksi terputus. Periksa internetmu lalu coba lagi.'
    );
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const code = payload?.error?.code || 'SERVER_ERROR';
    const message =
      payload?.error?.message ||
      'Terjadi kendala saat menghubungi server. Coba lagi.';
    throw new ApiError(response.status, code, message, payload?.progress || null);
  }

  return payload;
}

export const api = {
  getStatus: () => request('/status'),
  getMe: () => request('/me'),
  loginWithGoogle: (credential, timezone) =>
    request('/auth/google', {
      method: 'POST',
      body: { credential, timezone },
    }),
  logout: () => request('/auth/logout', { method: 'POST' }),
  deleteAccount: () => request('/me', { method: 'DELETE' }),
  getProgress: () => request('/progress'),
  checkin: () => request('/checkin', { method: 'POST' }),
};
