import { api } from '@/lib/api';
import { setDevSession } from '../devSession';

// TODO
async function login(): Promise<void> {
  return Promise.resolve();
}

// TODO: no logout endpoint in backend yet, for now we only end the mocked session
async function logout(): Promise<void> {
  if (import.meta.env.DEV) {
    setDevSession('logged-out');
  }
  return Promise.resolve();
}

async function updateNickname(nickname: string): Promise<void> {
  await api.patch('/api/users/me/nickname', { nickname });
}

// mock only (MSW), no such endpoint in backend yet
async function deleteAccount(): Promise<void> {
  await api.delete('/api/users/me');
}

export { login, logout, updateNickname, deleteAccount };
