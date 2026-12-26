import { OpinionCard } from './OpinionCard';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta: Meta<typeof OpinionCard> = {
  title: 'Features/Opinions/OpinionCard',
  component: OpinionCard,
  parameters: {
    layout: 'centered',
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Dark: Story = {
  globals: {
    theme: 'dark',
  },
};

export const Mobile: Story = {
  globals: {
    viewport: {
      value: 'mobile1',
      isRotated: false,
    },
  },
};
