/**
 * API Client for KWT Melati Sorgum Back-End
 * Handles all HTTP requests to the Express server
 */

const API_BASE = '/api';

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Network error' }));
    throw new Error(error.message || `HTTP ${response.status}`);
  }
  const json = await response.json();
  return json.data;
}

// Products
export async function fetchProducts() {
  const res = await fetch(`${API_BASE}/products`);
  return handleResponse<any[]>(res);
}

export async function fetchProductById(id: number) {
  const res = await fetch(`${API_BASE}/products/${id}`);
  return handleResponse<any>(res);
}

// News
export async function fetchNews() {
  const res = await fetch(`${API_BASE}/news`);
  return handleResponse<any[]>(res);
}

export async function fetchNewsById(id: number) {
  const res = await fetch(`${API_BASE}/news/${id}`);
  return handleResponse<any>(res);
}

// Gallery
export async function fetchGallery() {
  const res = await fetch(`${API_BASE}/gallery`);
  return handleResponse<any[]>(res);
}

// Stats
export async function fetchStats() {
  const res = await fetch(`${API_BASE}/stats`);
  return handleResponse<any[]>(res);
}

// Contact
export async function submitContact(data: { name: string; phone: string; message: string }) {
  const res = await fetch(`${API_BASE}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: 'Gagal mengirim pesan' }));
    throw new Error(error.message);
  }
  return res.json();
}

// Health Check
export async function checkApiHealth() {
  const res = await fetch(`${API_BASE}/health`);
  return res.json();
}
