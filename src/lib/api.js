const configuredApiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

const apiBaseUrl =
  configuredApiBaseUrl ||
  (process.env.NODE_ENV === 'development' ? 'http://localhost:5000/api' : '');

const normalizedApiBaseUrl = apiBaseUrl.replace(/\/+$/, '');

export const API_BASE_URL = normalizedApiBaseUrl
  ? `${normalizedApiBaseUrl}${normalizedApiBaseUrl.endsWith('/api') ? '' : '/api'}`
  : '';
