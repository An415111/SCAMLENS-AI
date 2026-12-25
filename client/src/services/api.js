const RAW_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').trim();
// In production when served from the same origin, keep base URL empty.
// Avoid localhost fallback in production bundles.
const API_BASE_URL = RAW_BASE_URL.replace(/\/+$/, '');

async function request(path, options = {}) {
  const url = `${API_BASE_URL}${path}`;
  let response;

  try {
    response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
    });
  } catch {
    const err = new Error(
      'Unable to reach the ScamLens AI server. Please check that the backend is running and your connection is active.'
    );
    err.code = 'NETWORK_ERROR';
    throw err;
  }

  let data = null;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    try {
      data = await response.json();
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    const err = new Error(
      data?.error || `Request failed with status ${response.status}. Please try again.`
    );
    err.status = response.status;
    err.code = data?.code || 'REQUEST_FAILED';
    throw err;
  }

  return data;
}

export function checkApiHealth() {
  return request('/api/health', { method: 'GET' });
}

export function fetchPublicConfig() {
  return request('/api/config', { method: 'GET' });
}

export function analyzeMessageApi(message) {
  return request('/api/analyze/message', {
    method: 'POST',
    body: JSON.stringify({ message }),
  });
}

export function analyzeUrlApi(url) {
  return request('/api/analyze/url', {
    method: 'POST',
    body: JSON.stringify({ url }),
  });
}

export function analyzeEmailApi({ content, sender = '', subject = '' }) {
  return request('/api/analyze/email', {
    method: 'POST',
    body: JSON.stringify({ content, sender, subject }),
  });
}

export function sendAssistantMessageApi({ message, history = [], language = 'en' }) {
  return request('/api/assistant/chat', {
    method: 'POST',
    body: JSON.stringify({ message, history, language }),
  });
}
