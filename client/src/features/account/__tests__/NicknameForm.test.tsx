import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw/http';
import { beforeEach, describe, expect, it } from 'vitest';
import { currentUserHandlers } from '@/tests/__mocks__/currentUserHandlers';
import { server } from '@/tests/__mocks__/node';
import { renderWithProviders } from '@/tests/utils/renderWithProviders';
import NicknameForm from '../components/NicknameForm';

async function renderForm() {
  renderWithProviders(<NicknameForm />);
  const input = await screen.findByLabelText(/twój pseudonim/i);

  return { input, saveButton: screen.getByRole('button', { name: /zapisz pseudonim/i }) };
}

describe('NicknameForm', () => {
  beforeEach(() => {
    server.use(...currentUserHandlers.loggedIn);
  });

  it('should keep the save button disabled until the nickname is changed', async () => {
    const { input, saveButton } = await renderForm();
    expect(saveButton).toBeDisabled();

    await userEvent.type(input, '2');
    expect(saveButton).toBeEnabled();

    await userEvent.type(input, '{Backspace}');
    expect(saveButton).toBeDisabled();
  });

  it('should keep the save button disabled and explain why when the nickname is not valid', async () => {
    const { input, saveButton } = await renderForm();

    await userEvent.clear(input);
    await userEvent.type(input, 'ab');

    expect(saveButton).toBeDisabled();
    expect(screen.getByRole('alert').textContent).toMatch(/co najmniej/i);
  });

  it('should send the trimmed nickname', async () => {
    let sentNickname = '';
    server.use(
      http.patch('/api/users/me/nickname', async ({ request }) => {
        const body = (await request.json()) as { nickname: string };
        sentNickname = body.nickname;
        return new HttpResponse(null, { status: 200 });
      })
    );
    const { input, saveButton } = await renderForm();

    await userEvent.clear(input);
    await userEvent.type(input, '  Riki Tiki  ');
    await userEvent.click(saveButton);

    await waitFor(() => expect(sentNickname).toBe('Riki Tiki'));
  });

  it('should show the server error and hide it after editing', async () => {
    server.use(http.patch('/api/users/me/nickname', () => new HttpResponse(null, { status: 409 })));
    const { input, saveButton } = await renderForm();

    await userEvent.clear(input);
    await userEvent.type(input, 'zajety');
    await userEvent.click(saveButton);
    expect((await screen.findByRole('alert')).textContent).toMatch(/już zajęty/i);

    await userEvent.type(input, '2');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
