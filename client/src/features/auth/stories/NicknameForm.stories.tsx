import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import NicknameForm from '../components/NicknameForm';

const meta = {
  title: 'Features/Auth/NicknameForm',
  component: NicknameForm,
  tags: ['autodocs'],
  args: {
    initialNickname: 'Lolek',
    isSaving: false,
    errorMessage: null,
    onSubmit: fn(),
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl rounded-xl border border-border bg-card p-7 text-card-foreground">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof NicknameForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Changed: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText('Twój pseudonim'), '2');

    await expect(canvas.getByRole('button', { name: 'Zapisz pseudonim' })).toBeEnabled();
  },
};

export const ServerError: Story = {
  args: {
    errorMessage: 'Ten pseudonim jest już zajęty',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('Twój pseudonim');
    await userEvent.clear(input);
    await userEvent.type(input, 'zajety');
    await userEvent.click(canvas.getByRole('button', { name: 'Zapisz pseudonim' }));
  },
};

export const Saving: Story = {
  args: {
    isSaving: true,
  },
  play: async ({ canvasElement }) => {
    await userEvent.type(within(canvasElement).getByLabelText('Twój pseudonim'), '2');
  },
};
