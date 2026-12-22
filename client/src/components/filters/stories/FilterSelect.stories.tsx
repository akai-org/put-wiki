import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { FilterSelect } from '../FilterSelect';

const SAMPLE_OPTIONS = [
  { value: 'informatyka', label: 'Informatyka' },
  { value: 'sztuczna-inteligencja', label: 'Sztuczna inteligencja' },
  { value: 'automatyka', label: 'Automatyka i robotyka' },
];

const meta = {
  title: 'Components/Filters/FilterSelect',
  component: FilterSelect,
  tags: ['autodocs'],
  argTypes: {
    disabled: { control: 'boolean' },
    label: { control: 'text' },
    placeholder: { control: 'text' },
    allOptionLabel: { control: 'text' },
  },
  args: {
    id: 'story-filter-select',
    label: 'Kierunek',
    placeholder: 'Wybierz kierunek',
    options: SAMPLE_OPTIONS,
    value: '',
    disabled: false,
    onChange: () => {},
  },
} satisfies Meta<typeof FilterSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value);

    return (
      <div className="w-64 rounded-xl bg-surface p-4 text-surface-foreground">
        <FilterSelect {...args} onChange={setValue} value={value} />
      </div>
    );
  },
};

export const WithAllOption: Story = {
  args: {
    allOptionLabel: 'Wszystkie kierunki',
    value: 'informatyka',
  },
  render: (args) => {
    const [value, setValue] = useState(args.value);

    return (
      <div className="w-64 rounded-xl bg-surface p-4 text-surface-foreground">
        <FilterSelect {...args} onChange={setValue} value={value} />
      </div>
    );
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    value: 'informatyka',
  },
  render: (args) => (
    <div className="w-64 rounded-xl bg-surface p-4 text-surface-foreground">
      <FilterSelect {...args} />
    </div>
  ),
};
