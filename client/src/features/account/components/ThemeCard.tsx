import type { Theme } from '@/contexts/ThemeContext';
import { RadioGroupItem } from '@/components/ui/RadioGroup';
import { cn } from '@/utils';

interface ThemeCardProps {
  value: Theme;
  label: string;
}

interface PreviewStyle {
  page: string;
  header: string;
  line: string;
  accent: string;
}

// preview colors do not change with the active theme
const previewStyles: Record<Theme, PreviewStyle> = {
  light: {
    page: 'bg-preview-light',
    header: 'bg-preview-light-accent/10',
    line: 'bg-preview-light-accent/20',
    accent: 'bg-preview-light-accent',
  },
  dark: {
    page: 'bg-preview-dark',
    header: 'bg-preview-dark-header',
    line: 'bg-preview-dark-line',
    accent: 'bg-preview-dark-accent',
  },
  'high-contrast': {
    page: 'bg-preview-contrast',
    header: 'border border-preview-contrast-border',
    line: 'bg-preview-contrast-border',
    accent: 'bg-preview-contrast-accent',
  },
};

export default function ThemeCard({ value, label }: ThemeCardProps) {
  const preview = previewStyles[value];

  return (
    <label className="flex cursor-pointer flex-col gap-2 rounded-lg border-2 border-border p-3 transition-colors has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50 has-data-[state=checked]:border-primary">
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
        <RadioGroupItem value={value} />
      </span>
    </label>
  );
}
