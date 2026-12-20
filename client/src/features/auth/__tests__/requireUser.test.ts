import { QueryClient } from '@tanstack/react-query';
import { isRedirect } from '@tanstack/react-router';
import { describe, expect, it } from 'vitest';
import { currentUserHandlers } from '@/tests/__mocks__/currentUserHandlers';
import { server } from '@/tests/__mocks__/node';
import { requireUser } from '../utils/requireUser';

describe('requireUser', () => {
  it('should let a logged in user through', async () => {
    server.use(...currentUserHandlers.loggedIn);

    await expect(requireUser(new QueryClient())).resolves.toBeUndefined();
  });

  it('should send a user who is not logged in to the welcome page', async () => {
    server.use(...currentUserHandlers.loggedOut);

    const error = await requireUser(new QueryClient()).catch((thrown: unknown) => thrown);

    expect(isRedirect(error)).toBe(true);
    expect(error).toMatchObject({ options: { to: '/' } });
  });
});
