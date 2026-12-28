import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { SearchField } from '../SearchField';

const meta = {
  title: 'Components/Filters/SearchField',
  component: SearchField,
  tags: ['autodocs'],
  argTypes: {
    disabled: { control: 'boolean' },
    label: { control: 'text' },
    placeholder: { control: 'text' },
  },
  args: {
    id: 'story-search-field',
    label: 'Szukaj po nazwie',
    placeholder: 'Imię i nazwisko prowadzącego',
    value: '',
    disabled: false,
    onChange: () => {},
  },
} satisfies Meta<typeof SearchField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value);

    return (
      <div className="w-80 rounded-xl bg-surface p-4 text-surface-foreground">
        <SearchField {...args} onChange={setValue} value={value} />
      </div>
    );
  },
};

export const WithInitialValue: Story = {
  args: {
    value: 'Jan Kowalski',
  },
  render: (args) => {
    const [value, setValue] = useState(args.value);

    return (
      <div className="w-80 rounded-xl bg-surface p-4 text-surface-foreground">
        <SearchField {...args} onChange={setValue} value={value} />
      </div>
    );
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    value: 'Pole zablokowane',
  },
  render: (args) => (
    <div className="w-80 rounded-xl bg-surface p-4 text-surface-foreground">
      <SearchField {...args} />
    </div>
  ),
};
