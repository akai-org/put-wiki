import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from '../Input';
import { Label } from '../Label';

const meta = {
  title: 'Components/UI/Label',
  component: Label,
  tags: ['autodocs'],
  args: {
    children: 'Szukaj po nazwie',
  },
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithInput: Story = {
  render: () => (
    <div className="flex w-72 flex-col gap-2">
      <Label htmlFor="lecturer-name">Szukaj po nazwie</Label>
      <Input id="lecturer-name" placeholder="Imię i nazwisko prowadzącego" />
    </div>
  ),
};

export const DisabledField: Story = {
  render: () => (
    <div className="flex w-72 flex-col gap-2">
      <Label htmlFor="disabled-input">Pole zablokowane</Label>
      <Input disabled id="disabled-input" placeholder="Niedostępne" />
    </div>
  ),
};
