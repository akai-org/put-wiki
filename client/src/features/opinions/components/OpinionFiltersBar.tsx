import { FilterSelect } from '@/components/filters';
import { CLASS_TYPE_LABELS } from '@/schemas/classType';
import { OPINION_SORT_OPTIONS, type OpinionFilters } from '../schemas/opinionFiltersSchema';
import type { GroupedOpinions } from '../schemas/studentOpinionSchema';

export interface OpinionFiltersBarProps {
  filters: OpinionFilters;
  /** Options come from the API; until they load, only the selected values are listed. */
  filterOptions?: GroupedOpinions['filterOptions'];
  onChange: (filters: OpinionFilters) => void;
}

const FIELD_STYLES = {
  className: 'gap-1.75',
  labelClassName: 'leading-normal font-semibold text-on-gradient',
  triggerClassName:
    'rounded-field border-content-border px-3.5 text-content-foreground data-[size=default]:h-11.5 [&_svg]:size-4.5 [&_svg]:stroke-[1.7] [&_svg]:text-content-muted-foreground! [&_svg]:opacity-100',
};

/** Keeps the selected value on the list even when the API does not return it. */
function withSelected<T extends string>(options: readonly T[], selected: T | ''): T[] {
  return selected === '' || options.includes(selected) ? [...options] : [selected, ...options];
}

export function OpinionFiltersBar({ filters, filterOptions, onChange }: OpinionFiltersBarProps) {
  const academicYears = withSelected(filterOptions?.academicYears ?? [], filters.academicYear);
  const classTypes = withSelected(filterOptions?.classTypes ?? [], filters.classType);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-8">
      <FilterSelect
        {...FIELD_STYLES}
        allOptionLabel="Wszystkie lata"
        id="opinions-academic-year"
        label="Rok akademicki"
        onChange={(academicYear) => onChange({ ...filters, academicYear })}
        options={academicYears.map((year) => ({ value: year, label: year }))}
        value={filters.academicYear}
      />
      <FilterSelect
        {...FIELD_STYLES}
        allOptionLabel="Wszystkie typy zajęć"
        id="opinions-class-type"
        label="Typ zajęć"
        onChange={(classType) =>
          onChange({ ...filters, classType: classType as OpinionFilters['classType'] })
        }
        options={classTypes.map((type) => ({ value: type, label: CLASS_TYPE_LABELS[type] }))}
        value={filters.classType}
      />
      <FilterSelect
        {...FIELD_STYLES}
        id="opinions-sort"
        label="Sortuj wg"
        onChange={(sort) => onChange({ ...filters, sort: sort as OpinionFilters['sort'] })}
        options={OPINION_SORT_OPTIONS}
        value={filters.sort}
      />
    </div>
  );
}
