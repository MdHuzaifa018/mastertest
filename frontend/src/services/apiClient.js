const DEFAULT_TIMEOUT_MS = 12000;

export function getApiBaseUrl() {
  const configured = import.meta.env.VITE_API_BASE_URL;
  if (typeof configured === 'string' && configured.trim()) {
    return configured.trim().replace(/\/+$/, '');
  }
  return '/api';
}

export class ApiError extends Error {
  constructor(message, { status = 0, code = 'API_ERROR', details = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export async function apiRequest(
  path,
  { method = 'GET', body, headers = {}, signal, timeoutMs = DEFAULT_TIMEOUT_MS } = {}
) {
  const baseUrl = getApiBaseUrl();
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${baseUrl}${normalizedPath}`;

  const controller = new AbortController();
  let timedOut = false;
  const timeoutId = setTimeout(() => {
    timedOut = true;
    controller.abort(new DOMException('Request timed out', 'TimeoutError'));
  }, timeoutMs);

  let cleanupExternalAbort = null;
  if (signal) {
    if (signal.aborted) {
      controller.abort(signal.reason);
    } else {
      const onAbort = () => controller.abort(signal.reason);
      signal.addEventListener('abort', onAbort, { once: true });
      cleanupExternalAbort = () => signal.removeEventListener('abort', onAbort);
    }
  }

  try {
    const requestHeaders = {
      Accept: 'application/json',
      ...headers,
    };

    const requestInit = {
      method,
      headers: requestHeaders,
      signal: controller.signal,
    };

    if (body !== undefined) {
      requestHeaders['Content-Type'] = requestHeaders['Content-Type'] || 'application/json';
      requestInit.body = typeof body === 'string' ? body : JSON.stringify(body);
    }

    const response = await fetch(url, requestInit);
    const contentType = response.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');
    const payload = isJson ? await response.json().catch(() => null) : await response.text().catch(() => null);

    if (!response.ok) {
      const message =
        (payload && typeof payload === 'object' && (payload.message || payload.error)) ||
        `Request failed with status ${response.status}`;
      const code = (payload && typeof payload === 'object' && payload.code) || 'HTTP_ERROR';
      throw new ApiError(message, {
        status: response.status,
        code,
        details: payload,
      });
    }

    return payload;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    if (signal?.aborted && !timedOut) {
      throw error instanceof Error ? error : new DOMException('Request aborted', 'AbortError');
    }
    if (timedOut || error?.name === 'TimeoutError' || error?.name === 'AbortError') {
      throw new ApiError('The server took too long to respond. Please try again.', {
        status: 408,
        code: 'TIMEOUT',
      });
    }
    throw new ApiError(
      'Unable to reach the MasterTest exam server. Please ensure the backend service is running.',
      {
        status: 0,
        code: 'NETWORK_ERROR',
        details: error?.message || null,
      }
    );
  } finally {
    clearTimeout(timeoutId);
    cleanupExternalAbort?.();
  }
}
