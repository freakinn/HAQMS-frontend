const configuredApiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

export const API_BASE_URL =
  configuredApiBaseUrl ||
  (process.env.NODE_ENV === 'development' ? 'http://localhost:5000/api' : '');
