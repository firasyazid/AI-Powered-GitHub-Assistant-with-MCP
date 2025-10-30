const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const API_ENDPOINTS = {
  github: `${API_BASE_URL}/api/github`,
  review: `${API_BASE_URL}/api/review`,
  users: `${API_BASE_URL}/api/v1/users`,
};
