import { Search } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { cn } from '@/utils';

export interface SearchFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

export function SearchField({
  id,
  label,
  value,
  onChange,
  placeholder,
  className,
  disabled = false,
}: SearchFieldProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <Label className="text-xs font-medium text-surface-muted-foreground" htmlFor={id}>
        {label}
      </Label>
      <div className="relative">
        <Input
          className="h-10 border-surface-border bg-surface pr-10 text-surface-foreground shadow-none placeholder:text-surface-muted-foreground"
          disabled={disabled}
          id={id}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          type="search"
          value={value}
        />
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-surface-muted-foreground"
        />
      </div>
    </div>
  );
}
