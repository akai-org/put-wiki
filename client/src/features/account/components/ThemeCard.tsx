import type { Theme } from '@/contexts/ThemeContext';
import { RadioGroupItem } from '@/components/ui/RadioGroup';
import { cn } from '@/utils';

interface ThemeCardProps {
  value: Theme;
  label: string;
  isSelected: boolean;
}

interface PreviewStyle {
  page: string;
  header: string;
  line: string;
  accent: string;
}

const previewStyles: Record<Theme, PreviewStyle> = {
  light: {
    page: 'bg-gradient',
    header: 'bg-white',
    line: 'bg-preview-light-accent',
    accent: 'bg-preview-light-accent',
  },
  dark: {
    page: 'bg-gradient',
    header: 'bg-preview-dark',
    line: 'bg-preview-dark',
    accent: 'bg-preview-dark-accent',
  },
  'high-contrast': {
    page: 'bg-black',
    header: 'border border-white',
    line: 'bg-white',
    accent: 'bg-preview-contrast-accent',
  },
};

export default function ThemeCard({ value, label, isSelected }: ThemeCardProps) {
  const preview = previewStyles[value];

  return (
    <label
      className={cn(
        'flex cursor-pointer flex-col gap-2 rounded-lg border-2 p-3',
        isSelected ? 'border-surface-action' : 'border-surface-border'
      )}
    >
      <div
        aria-hidden="true"
        className={cn('flex h-22.5 flex-col gap-2 rounded-sm p-2', preview.page)}
      >
        <div className={cn('h-3 rounded-xs', preview.header)} />
        <div className="flex items-start gap-2">
          <div className={cn('size-6.5 shrink-0 rounded-xs', preview.accent)} />
          <div className="flex flex-1 flex-col gap-1.5 pt-1.5">
            <div className={cn('h-1.5 rounded-full', preview.line)} />
            <div className={cn('h-1.5 w-1/3 rounded-full', preview.line)} />
          </div>
        </div>
      </div>
      <span className="flex items-center justify-between gap-2 text-sm font-semibold">
        {label}
        <RadioGroupItem
          className="border-surface-muted-foreground text-surface-action data-[state=checked]:border-surface-action data-[state=checked]:bg-transparent"
          value={value}
        />
      </span>
    </label>
  );
}
