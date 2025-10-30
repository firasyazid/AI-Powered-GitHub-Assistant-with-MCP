import { API_ENDPOINTS } from '@/config/api';

export async function signup({ owner, password, githubToken }) {
  const response = await fetch(`${API_ENDPOINTS.users}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ owner, password, githubToken }),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Signup failed');
  }
  return response.json();
}

export async function signIn({ owner, password }) {
  const response = await fetch(`${API_ENDPOINTS.users}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ owner, password }),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Sign in failed');
  }
  return response.json();
}