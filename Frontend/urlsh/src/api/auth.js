import client from './client.js';
import { STORAGE_KEYS } from '../constants/storageKeys.js';

export async function login({ username, password }) {
  const params = new URLSearchParams();
  params.append('username', username);
  params.append('password', password);
  const res = await client.post('/login', params, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  });
  const { access_token, token_type } = res.data || {};
  if (!access_token) throw new Error('Invalid login response');
  localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, access_token);
  return { access_token, token_type };
}

export function logout() {
  localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
}

export function getAccessToken() {
  return localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
}

export function isAuthenticated() {
  return Boolean(getAccessToken());
}
