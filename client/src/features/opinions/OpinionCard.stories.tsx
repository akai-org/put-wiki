import { OpinionCard } from './OpinionCard';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta: Meta<typeof OpinionCard> = {
  title: 'Features/Opinions/OpinionCard',
  component: OpinionCard,
  parameters: {
    layout: 'centered',
  },
  args: {
    id: '1',
    createdAt: new Date().toISOString(),
    body: 'Donec volutpat facilisis consectetur. Donec gravida justo id tortor blandit semper. Lorem ipsum dolor sit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut accumsan iaculis sapien, at accumsan justo cursus a. Nunc volutpat nisi.',
    authorInfo: {
      nickname: 'kawa_i_kod',
      publicProfileSlug: '86d8c9bd-3167-41d0-aede-1bdce5cae5a3',
    },
    reactions: {
      upvotesCount: 10,
      downvotesCount: 2,
      userVote: 'upvote',
    },
    canBeDeleted: true,
    onDeleted: (id: string) => {
      console.log(`Opinion with id ${id} deleted.`);
    },
    onReported: (id: string) => {
      console.log(`Opinion with id ${id} reported.`);
    },
    onDownvoted: (id: string) => {
      console.log(`Opinion with id ${id} downvoted.`);
    },
    onUpvoted: (id: string) => {
      console.log(`Opinion with id ${id} upvoted.`);
    },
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
