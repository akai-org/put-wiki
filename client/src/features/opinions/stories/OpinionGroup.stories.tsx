import type { Meta, StoryObj } from '@storybook/react-vite';
import { withAppProvidersDecorator } from '@/tests/utils/withAppProvidersDecorator';
import { OpinionGroup } from '../components/OpinionGroup';
import { opinionMock } from './opinionMock';

const ownOpinion = { ...opinionMock, id: 'opinion-2', authorNickname: 'Lolek', isOwn: true };

const meta = {
  title: 'Features/Opinions/OpinionGroup',
  component: OpinionGroup,
  tags: ['autodocs'],
  decorators: [withAppProvidersDecorator],
  args: {
    course: {
      slug: 'algorytmy-i-struktury-danych',
      name: 'Algorytmy i struktury danych',
      fieldOfStudy: 'Informatyka',
      degree: 'I stopień',
      semester: 2,
      mode: 'stacjonarne',
    },
    total: 32,
    opinions: [ownOpinion, opinionMock],
    onLoadMore: () => {},
  },
} satisfies Meta<typeof OpinionGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllLoaded: Story = { args: { total: 2 } };

export const LoadingMore: Story = { args: { isLoadingMore: true } };

export const LoadMoreError: Story = { args: { hasLoadMoreError: true } };
