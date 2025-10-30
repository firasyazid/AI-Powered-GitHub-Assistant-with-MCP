import { API_ENDPOINTS } from '@/config/api';

export async function getAnalyzedIssues({ repo, token }) {
  const response = await fetch(`${API_ENDPOINTS.github}/${repo}/issues`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to fetch analyzed issues');
  }
  return response.json();
}

export async function getUserRepos(token: unknown) {
  const response = await fetch(`${API_ENDPOINTS.github}/user/repos`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to fetch repositories');
  }
  return response.json();
}

export async function reviewFile({ repo, path, token }) {
  const url = `${API_ENDPOINTS.review}/${repo}/file?path=${encodeURIComponent(path)}`;
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to review file');
  }
  return response.json();
}



