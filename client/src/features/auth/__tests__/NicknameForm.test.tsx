import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import NicknameForm from '../components/NicknameForm';

function renderForm(props: Partial<Parameters<typeof NicknameForm>[0]> = {}) {
  const onSubmit = vi.fn();
  render(
    <NicknameForm
      errorMessage={null}
      initialNickname="Lolek"
      isSaving={false}
      onSubmit={onSubmit}
      {...props}
    />
  );
  return {
    onSubmit,
    input: screen.getByLabelText(/twój pseudonim/i),
    saveButton: screen.getByRole('button', { name: /zapisz pseudonim/i }),
  };
}

describe('NicknameForm', () => {
  it('should keep the save button disabled until the nickname is changed', async () => {
    const { input, saveButton } = renderForm();
    expect(saveButton).toBeDisabled();

    await userEvent.type(input, '2');
    expect(saveButton).toBeEnabled();

    await userEvent.type(input, '{Backspace}');
    expect(saveButton).toBeDisabled();
  });

  it('should keep the save button disabled and explain why when the nickname is not valid', async () => {
    const { input, saveButton } = renderForm();

    await userEvent.clear(input);
    await userEvent.type(input, 'ab');

    expect(saveButton).toBeDisabled();
    expect(screen.getByRole('alert').textContent).toMatch(/co najmniej/i);
  });

  it('should send the trimmed nickname', async () => {
    const { input, saveButton, onSubmit } = renderForm();

    await userEvent.clear(input);
    await userEvent.type(input, '  Riki Tiki  ');
    await userEvent.click(saveButton);

    expect(onSubmit).toHaveBeenCalledWith('Riki Tiki');
  });

  it('should show the server error for the sent nickname and hide it after editing', async () => {
    const { input, saveButton } = renderForm({ errorMessage: 'Ten pseudonim jest już zajęty' });

    await userEvent.clear(input);
    await userEvent.type(input, 'zajety');
    await userEvent.click(saveButton);
    expect(screen.getByRole('alert').textContent).toMatch(/już zajęty/i);

    await userEvent.type(input, '2');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('should not lose the typed value and allow to retry after a failed save', async () => {
    const { input, saveButton, onSubmit } = renderForm({
      errorMessage: 'Nie udało się zapisać pseudonimu',
    });

    await userEvent.type(input, '2');
    await userEvent.click(saveButton);

    expect(input).toHaveValue('Lolek2');
    expect(saveButton).toBeEnabled();

    await userEvent.click(saveButton);
    expect(onSubmit).toHaveBeenCalledTimes(2);
  });
});
