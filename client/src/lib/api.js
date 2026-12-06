const rawApiUrl = import.meta.env.VITE_API_URL?.trim() || '';

if (!rawApiUrl) {
  console.error(
    '[API] Missing VITE_API_URL environment variable. Set VITE_API_URL to your deployed backend URL and redeploy the frontend.'
  );
}

const API_BASE = rawApiUrl.replace(/\/$/, '');

async function request(path, options = {}) {
  if (!API_BASE && import.meta.env.PROD) {
    throw new Error(
      'Backend API URL is not configured (VITE_API_URL is missing). Please set VITE_API_URL in Vercel and redeploy.'
    );
  }

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    });
  } catch {
    throw new Error('Unable to reach the server. Please check your internet connection or try again.');
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    throw new Error(data?.error || 'Something went wrong. Please try again.');
  }

  return data;
}

export function fetchKnowledge() {
  return request('/api/knowledge', { method: 'GET' });
}

export function sendChatMessage({ message, history }) {
  return request('/api/chat', {
    method: 'POST',
    body: JSON.stringify({ message, history }),
  });
}

export function submitLead(payload) {
  return request('/api/leads', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
