import { Badge } from '@/components/ui/Badge';
import { Card, CardContent } from '@/components/ui/Card';
import { cn, pluralizePl, type PolishPluralForms } from '@/utils';
import { FilterSelect, type FilterOption } from './FilterSelect';
import { SearchField } from './SearchField';

export interface CatalogFilterConfig {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: FilterOption[];
  placeholder?: string;
  allOptionLabel?: string;
}

export interface CatalogFiltersCardProps {
  searchId?: string;
  searchLabel: string;
  searchPlaceholder?: string;
  searchValue: string;
  onSearchChange: (value: string) => void;
  filters: CatalogFilterConfig[];
  resultsCount: number;
  resultsLabelForms?: PolishPluralForms;
  className?: string;
}

const DEFAULT_RESULTS_FORMS: PolishPluralForms = {
  one: 'wynik',
  few: 'wyniki',
  many: 'wyników',
};

export function CatalogFiltersCard({
  searchId = 'catalog-search',
  searchLabel,
  searchPlaceholder,
  searchValue,
  onSearchChange,
  filters,
  resultsCount,
  resultsLabelForms = DEFAULT_RESULTS_FORMS,
  className,
}: CatalogFiltersCardProps) {
  return (
    <Card
      className={cn(
        'm-0 w-full gap-4 rounded-2xl border-0 bg-surface py-6 text-surface-foreground shadow-surface',
        className
      )}
    >
      <CardContent className="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
          <SearchField
            className="md:col-span-2 lg:col-span-2"
            id={searchId}
            label={searchLabel}
            onChange={onSearchChange}
            placeholder={searchPlaceholder}
            value={searchValue}
          />
          {filters.map((filter) => (
            <FilterSelect
              allOptionLabel={filter.allOptionLabel}
              id={filter.id}
              key={filter.id}
              label={filter.label}
              onChange={filter.onChange}
              options={filter.options}
              placeholder={filter.placeholder}
              value={filter.value}
            />
          ))}
        </div>

        <div>
          <Badge
            aria-live="polite"
            className="px-3 py-1 text-xs font-medium"
            role="status"
            variant="subtle"
          >
            {pluralizePl(resultsCount, resultsLabelForms)}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
