import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { CatalogFiltersCard, type CatalogFilterConfig } from '../CatalogFiltersCard';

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

  const filters: CatalogFilterConfig[] = [
    {
      id: 'story-field',
      label: 'Kierunek',
      value: field,
      onChange: setField,
      options: FIELD_OPTIONS,
      placeholder: 'Wszystkie kierunki',
      allOptionLabel: 'Wszystkie',
    },
    {
      id: 'story-degree',
      label: 'Stopień',
      value: degree,
      onChange: setDegree,
      options: DEGREE_OPTIONS,
      placeholder: 'Wszystkie stopnie',
      allOptionLabel: 'Wszystkie',
    },
    {
      id: 'story-class-type',
      label: 'Typ zajęć',
      value: classType,
      onChange: setClassType,
      options: CLASS_TYPE_OPTIONS,
      placeholder: 'Wszystkie typy',
      allOptionLabel: 'Wszystkie',
    },
  ];

  return (
    <div className="mx-auto w-full max-w-7xl p-4">
      <CatalogFiltersCard
        filters={filters}
        onSearchChange={setSearch}
        resultsCount={resultsCount}
        searchLabel="Szukaj po nazwie"
        searchPlaceholder="Imię i nazwisko prowadzącego"
        searchValue={search}
      />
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
    searchLabel: 'Szukaj po nazwie',
    searchValue: '',
    onSearchChange: () => {},
    filters: [],
    resultsCount: 4,
  },
  render: () => <InteractiveCatalogFilters />,
};

export const SingleResult: Story = {
  args: {
    searchLabel: 'Szukaj po nazwie',
    searchValue: 'Jan Kowalski',
    onSearchChange: () => {},
    filters: [],
    resultsCount: 1,
  },
  render: () => <InteractiveCatalogFilters initialSearch="Jan Kowalski" resultsCount={1} />,
};

export const NoResults: Story = {
  args: {
    searchLabel: 'Szukaj po nazwie',
    searchValue: 'Nieistniejący',
    onSearchChange: () => {},
    filters: [],
    resultsCount: 0,
  },
  render: () => <InteractiveCatalogFilters initialSearch="Nieistniejący" resultsCount={0} />,
};

export const ManyResults: Story = {
  args: {
    searchLabel: 'Szukaj po nazwie',
    searchValue: '',
    onSearchChange: () => {},
    filters: [],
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
