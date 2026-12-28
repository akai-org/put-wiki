import type { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { courseKeys } from '@/features/courses/api/queryKeys';
import { mockUser } from '@/tests/__mocks__/currentUserHandlers';
import { queryKeys } from '../api/queryKeys';
import { useLogout } from '../api/useLogout';

describe('useLogout', () => {
  it('should clear the user and the cached data of the app', async () => {
    const queryClient = new QueryClient();
    queryClient.setQueryData(queryKeys.user, mockUser);
    queryClient.setQueryData(courseKeys.all, []);
    const wrapper = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
    const { result } = renderHook(() => useLogout(), { wrapper });

    act(() => result.current.mutate());

    await waitFor(() => expect(queryClient.getQueryData(queryKeys.user)).toBeNull());
    expect(queryClient.getQueryData(courseKeys.all)).toBeUndefined();
  });
});
