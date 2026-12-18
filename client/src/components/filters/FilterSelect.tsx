import { Label } from '@/components/ui/Label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/Select';
import { cn } from '@/utils';

const ALL_OPTION_VALUE = '__all__';

export interface FilterOption {
  value: string;
  label: string;
}

export interface FilterSelectProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: FilterOption[];
  placeholder?: string;
  allOptionLabel?: string;
  className?: string;
  disabled?: boolean;
}

export function FilterSelect({
  id,
  label,
  value,
  onChange,
  options,
  placeholder,
  allOptionLabel,
  className,
  disabled = false,
}: FilterSelectProps) {
  const selectValue = value === '' && allOptionLabel ? ALL_OPTION_VALUE : value;

  function handleValueChange(nextValue: string) {
    onChange(nextValue === ALL_OPTION_VALUE ? '' : nextValue);
  }

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <Label className="text-xs font-medium text-surface-muted-foreground" htmlFor={id}>
        {label}
      </Label>
      <Select disabled={disabled} onValueChange={handleValueChange} value={selectValue}>
        <SelectTrigger
          className="h-10 w-full border-surface-border bg-surface text-surface-foreground shadow-none data-placeholder:text-surface-muted-foreground data-[size=default]:h-10"
          id={id}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent className="border-surface-border bg-surface text-surface-foreground">
          {allOptionLabel ? (
            <SelectItem value={ALL_OPTION_VALUE}>{allOptionLabel}</SelectItem>
          ) : null}
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
