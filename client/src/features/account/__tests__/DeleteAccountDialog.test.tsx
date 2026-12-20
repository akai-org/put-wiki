import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import DeleteAccountDialog from '../components/DeleteAccountDialog';

async function openDialog() {
  const onConfirm = vi.fn();
  render(
    <DeleteAccountDialog
      isDeleting={false}
      nickname="Lolek"
      onConfirm={onConfirm}
      opinionsCount={10}
      votesCount={5}
    />
  );
  await userEvent.click(screen.getByRole('button', { name: /usuń konto/i }));

  await screen.findByRole('alertdialog');
  return { onConfirm };
}

describe('DeleteAccountDialog', () => {
  it('should not delete the account until the nickname is typed', async () => {
    const { onConfirm } = await openDialog();
    const confirmButton = screen.getAllByRole('button', { name: /usuń konto/i }).at(-1)!;
    expect(confirmButton).toBeDisabled();

    await userEvent.type(screen.getByLabelText(/wpisz swój pseudonim/i), 'Lole');
    expect(confirmButton).toBeDisabled();

    await userEvent.type(screen.getByLabelText(/wpisz swój pseudonim/i), 'k');
    expect(confirmButton).toBeEnabled();

    await userEvent.click(confirmButton);
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('should forget the typed nickname after cancelling', async () => {
    await openDialog();
    await userEvent.type(screen.getByLabelText(/wpisz swój pseudonim/i), 'Lolek');

    await userEvent.click(screen.getByRole('button', { name: /anuluj/i }));
    await userEvent.click(screen.getByRole('button', { name: /usuń konto/i }));

    expect(await screen.findByLabelText(/wpisz swój pseudonim/i)).toHaveValue('');
  });
});
