import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { CatalogFiltersCard } from '../CatalogFiltersCard';
import { FilterSelect } from '../FilterSelect';
import { SearchField } from '../SearchField';

const FIELD_OPTIONS = [
  { value: 'informatyka', label: 'Informatyka' },
  { value: 'sztuczna-inteligencja', label: 'Sztuczna inteligencja' },
  { value: 'automatyka', label: 'Automatyka i robotyka' },
];

const DEGREE_OPTIONS = [
  { value: 'i-stopien', label: 'I stopień' },
  { value: 'ii-stopien', label: 'II stopień' },
];

const CLASS_TYPE_OPTIONS = [
  { value: 'wyklad', label: 'wykład' },
  { value: 'cwiczenia', label: 'ćwiczenia' },
  { value: 'laboratorium', label: 'laboratorium' },
  { value: 'projekt', label: 'projekt' },
];

function InteractiveCatalogFilters({
  initialSearch = '',
  initialField = 'informatyka',
  initialDegree = 'i-stopien',
  initialClassType = 'wyklad',
  resultsCount = 4,
}: {
  initialSearch?: string;
  initialField?: string;
  initialDegree?: string;
  initialClassType?: string;
  resultsCount?: number;
}) {
  const [search, setSearch] = useState(initialSearch);
  const [field, setField] = useState(initialField);
  const [degree, setDegree] = useState(initialDegree);
  const [classType, setClassType] = useState(initialClassType);

  return (
    <div className="mx-auto w-full max-w-7xl p-4">
      <CatalogFiltersCard resultsCount={resultsCount}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
          <SearchField
            className="md:col-span-2 lg:col-span-2"
            id="story-catalog-search"
            label="Szukaj po nazwie"
            onChange={setSearch}
            placeholder="Imię i nazwisko prowadzącego"
            value={search}
          />
          <FilterSelect
            allOptionLabel="Wszystkie"
            id="story-field"
            label="Kierunek"
            onChange={setField}
            options={FIELD_OPTIONS}
            placeholder="Wszystkie kierunki"
            value={field}
          />
          <FilterSelect
            allOptionLabel="Wszystkie"
            id="story-degree"
            label="Stopień"
            onChange={setDegree}
            options={DEGREE_OPTIONS}
            placeholder="Wszystkie stopnie"
            value={degree}
          />
          <FilterSelect
            allOptionLabel="Wszystkie"
            id="story-class-type"
            label="Typ zajęć"
            onChange={setClassType}
            options={CLASS_TYPE_OPTIONS}
            placeholder="Wszystkie typy"
            value={classType}
          />
        </div>
      </CatalogFiltersCard>
    </div>
  );
}

const meta = {
  title: 'Components/Filters/CatalogFiltersCard',
  component: CatalogFiltersCard,
  tags: ['autodocs'],
} satisfies Meta<typeof CatalogFiltersCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: null,
    resultsCount: 4,
  },
  render: () => <InteractiveCatalogFilters />,
};

export const SingleResult: Story = {
  args: {
    children: null,
    resultsCount: 1,
  },
  render: () => <InteractiveCatalogFilters initialSearch="Jan Kowalski" resultsCount={1} />,
};

export const NoResults: Story = {
  args: {
    children: null,
    resultsCount: 0,
  },
  render: () => <InteractiveCatalogFilters initialSearch="Nieistniejący" resultsCount={0} />,
};

export const ManyResults: Story = {
  args: {
    children: null,
    resultsCount: 12,
  },
  render: () => (
    <InteractiveCatalogFilters
      initialClassType=""
      initialDegree=""
      initialField=""
      resultsCount={12}
    />
  ),
};
