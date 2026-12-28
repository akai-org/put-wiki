import type { ReactNode } from 'react';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw/http';
import { describe, expect, it } from 'vitest';
import { queries } from '@/lib/auth';
import { mockUser } from '@/tests/__mocks__/currentUserHandlers';
import { server } from '@/tests/__mocks__/node';
import { useUpdateNickname } from '../api/useUpdateNickname';

describe('useUpdateNickname', () => {
  it('should show the new nickname after saving', async () => {
    let nickname = mockUser.nickname;
    server.use(
      http.get('/api/users/me', () => HttpResponse.json({ ...mockUser, nickname })),
      http.patch('/api/users/me/nickname', async ({ request }) => {
        const body = (await request.json()) as { nickname: string };
        nickname = body.nickname;
        return new HttpResponse(null, { status: 200 });
      })
    );
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const wrapper = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
    const { result } = renderHook(
      () => ({ user: useQuery(queries.user()), updateNickname: useUpdateNickname() }),
      { wrapper }
    );
    await waitFor(() => expect(result.current.user.data?.nickname).toBe('riki tiki XD'));

    act(() => result.current.updateNickname.mutate('Riki'));

    await waitFor(() => expect(result.current.user.data?.nickname).toBe('Riki'));
  });
});
