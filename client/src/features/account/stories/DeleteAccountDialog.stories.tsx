import type { Meta, StoryObj } from '@storybook/react-vite';
import { userEvent, within } from 'storybook/test';
import DeleteAccountDialog from '../components/DeleteAccountDialog';

const meta = {
  title: 'Features/Account/DeleteAccountDialog',
  component: DeleteAccountDialog,
  tags: ['autodocs'],
} satisfies Meta<typeof DeleteAccountDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Open: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Usuń konto' }));
  },
};
