import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Card, CardContent } from '@/components/ui/Card';
import { cn, pluralizePl, type PolishPluralForms } from '@/utils';

export interface CatalogFiltersCardProps {
  children: ReactNode;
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
  children,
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
        {children}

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
