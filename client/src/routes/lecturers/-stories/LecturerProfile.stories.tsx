import { Suspense, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { delay } from 'msw';
import { http, HttpResponse } from 'msw/http';
import { DEFAULT_OPINION_FILTERS } from '@/features/opinions';
import { lecturersHandlers } from '@/tests/__mocks__/lecturersHandlers';
import { opinionsHandlers } from '@/tests/__mocks__/opinionsHandlers';
import { withAppProvidersDecorator } from '@/tests/utils/withAppProvidersDecorator';
import { LecturerProfile, type LecturerProfileProps } from '../-LecturerProfile';
import { LecturerProfilePending } from '../-LecturerProfilePending';

function StatefulLecturerProfile({ slug, filters: initialFilters }: LecturerProfileProps) {
  const [filters, setFilters] = useState(initialFilters);

  return (
    <div className="bg-gradient">
      <Suspense fallback={<LecturerProfilePending />}>
        <LecturerProfile filters={filters} onFiltersChange={setFilters} slug={slug} />
      </Suspense>
    </div>
  );
}

const meta = {
  title: 'Pages/LecturerProfile',
  component: StatefulLecturerProfile,
  decorators: [withAppProvidersDecorator],
  parameters: {
    layout: 'fullscreen',
    msw: { handlers: [...lecturersHandlers, ...opinionsHandlers] },
  },
  args: {
    slug: 'jan-kowalski',
    filters: DEFAULT_OPINION_FILTERS,
    onFiltersChange: () => {},
  },
} satisfies Meta<typeof StatefulLecturerProfile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LoadingPage: Story = {
  parameters: {
    msw: { handlers: [http.get('/api/lecturers/*', () => delay('infinite'))] },
  },
};

export const LoadingOpinions: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get('/api/lecturers/:slug/opinions', () => delay('infinite')),
        ...lecturersHandlers,
      ],
    },
  },
};

export const NoOpinions: Story = { args: { slug: 'adam-lesicki' } };

export const NoOpinionsForFilters: Story = {
  args: { filters: { ...DEFAULT_OPINION_FILTERS, classType: 'projekt' } },
};

export const OpinionsError: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get('/api/lecturers/:slug/opinions', () =>
          HttpResponse.json({ message: 'Error' }, { status: 500 })
        ),
        ...lecturersHandlers,
      ],
    },
  },
};
