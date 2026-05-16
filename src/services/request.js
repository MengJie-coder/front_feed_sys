const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export class HttpError extends Error {
  constructor(message, { status, payload } = {}) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.payload = payload;
  }
}

function buildUrl(path, params) {
  const url = new URL(`${API_BASE_URL}${path}`, window.location.origin);

  Object.entries(params || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value);
    }
  });

  return url.toString();
}

export async function request(path, options = {}) {
  const { params, headers, ...fetchOptions } = options;

  const response = await fetch(buildUrl(path, params), {
    ...fetchOptions,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
  });

  const contentType = response.headers.get('content-type') || '';
  const payload = contentType.includes('application/json')
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    throw new HttpError('接口请求失败', {
      status: response.status,
      payload,
    });
  }

  return payload;
}
