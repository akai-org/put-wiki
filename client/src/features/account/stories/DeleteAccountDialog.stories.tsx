import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn, userEvent, within } from 'storybook/test';
import DeleteAccountDialog from '../components/DeleteAccountDialog';

const meta = {
  title: 'Features/Account/DeleteAccountDialog',
  component: DeleteAccountDialog,
  tags: ['autodocs'],
  args: {
    nickname: 'Lolek',
    opinionsCount: 10,
    votesCount: 5,
    isDeleting: false,
    onConfirm: fn(),
  },
} satisfies Meta<typeof DeleteAccountDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Open: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Usuń konto' }));
  },
};
