const API_BASE = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  token?: string;
  admin?: { email: string };
  emailStatus?: {
    sent: boolean;
    skipped: boolean;
    userNotified: boolean;
    ownerNotified: boolean;
    reason?: string;
  };
}

async function requestApi<T = unknown>(
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  endpoint: string,
  payload?: Record<string, unknown>,
  token?: string | null
): Promise<ApiResponse<T>> {
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const headers: Record<string, string> = {};
  if (payload) {
    headers['Content-Type'] = 'application/json';
  }
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: payload ? JSON.stringify(payload) : undefined,
  });

  const json = (await response.json().catch(() => ({}))) as ApiResponse<T>;
  if (!response.ok || !json.success) {
    throw new Error(json.message || 'Request failed. Please try again.');
  }
  return json;
}

export function getApi<T = unknown>(endpoint: string, token?: string | null) {
  return requestApi<T>('GET', endpoint, undefined, token);
}

export function postApi<T = unknown>(
  endpoint: string,
  payload: Record<string, unknown>,
  token?: string | null
) {
  return requestApi<T>('POST', endpoint, payload, token);
}

export function putApi<T = unknown>(
  endpoint: string,
  payload: Record<string, unknown>,
  token?: string | null
) {
  return requestApi<T>('PUT', endpoint, payload, token);
}

export function deleteApi<T = unknown>(endpoint: string, token?: string | null) {
  return requestApi<T>('DELETE', endpoint, undefined, token);
}
