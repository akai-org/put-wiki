import { api } from '@/lib/api';

async function updateNickname(nickname: string): Promise<void> {
  await api.patch('/users/me/nickname', { nickname });
}

export { updateNickname };
