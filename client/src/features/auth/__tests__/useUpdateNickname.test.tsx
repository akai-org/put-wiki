import type { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { describe, expect, it, vi } from 'vitest';
import { server } from '@/tests/__mocks__/node';
import { queryKeys } from '../api/queryKeys';
import { useUpdateNickname } from '../api/useUpdateNickname';

const NICKNAME_URL = '/api/users/me/nickname';

function setup() {
  const queryClient = new QueryClient({ defaultOptions: { mutations: { retry: false } } });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  return { queryClient, ...renderHook(() => useUpdateNickname(), { wrapper }) };
}

describe('useUpdateNickname', () => {
  it('should refresh the user after a successful save', async () => {
    server.use(http.patch(NICKNAME_URL, () => new HttpResponse(null, { status: 200 })));
    const { result, queryClient } = setup();
    const invalidate = vi.spyOn(queryClient, 'invalidateQueries');

    act(() => result.current.updateNickname('Riki'));

    await waitFor(() => expect(invalidate).toHaveBeenCalledWith({ queryKey: queryKeys.user }));
    expect(result.current.errorMessage).toBeNull();
  });

  it('should explain that the nickname is taken on 409', async () => {
    server.use(http.patch(NICKNAME_URL, () => new HttpResponse(null, { status: 409 })));
    const { result } = setup();

    act(() => result.current.updateNickname('zajety'));

    await waitFor(() => expect(result.current.errorMessage).toMatch(/już zajęty/i));
  });

  it('should explain that the nickname is not valid on 400', async () => {
    server.use(http.patch(NICKNAME_URL, () => new HttpResponse(null, { status: 400 })));
    const { result } = setup();

    act(() => result.current.updateNickname('a'));

    await waitFor(() => expect(result.current.errorMessage).toMatch(/nie spełnia zasad/i));
  });

  it('should ask to try again when there is no connection', async () => {
    server.use(http.patch(NICKNAME_URL, () => HttpResponse.error()));
    const { result } = setup();

    act(() => result.current.updateNickname('Riki'));

    await waitFor(() => expect(result.current.errorMessage).toMatch(/spróbuj ponownie/i));
  });
});
