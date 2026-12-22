import { AlertCircle, SearchX } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { cn } from '@/utils';
import type { LecturerCatalogItem } from '../../types/lecturerCatalog';
import { LecturerCard } from './LecturerCard';
import { LecturerCardSkeleton } from './LecturerCardSkeleton';

export interface LecturersListProps {
  lecturers: LecturerCatalogItem[];
  isLoading?: boolean;
  isRefetching?: boolean;
  error?: string | null;
  onResetFilters?: () => void;
  onRetry?: () => void;
  skeletonCount?: number;
  className?: string;
}

function LecturersErrorState({ error, onRetry }: { error: string; onRetry?: () => void }) {
  return (
    <Card className="m-0 w-full rounded-2xl border-0 bg-surface py-10 text-surface-foreground shadow-surface">
      <CardContent className="flex flex-col items-center gap-3 text-center">
        <AlertCircle aria-hidden="true" className="size-10 text-destructive" />
        <h2 className="text-xl font-semibold text-surface-foreground">
          Nie udało się wczytać prowadzących
        </h2>
        <p className="max-w-md text-sm text-surface-muted-foreground">{error}</p>
        {onRetry ? (
          <Button
            className="mt-2 bg-surface-action text-surface-action-foreground shadow-none hover:bg-surface-action/90"
            onClick={onRetry}
            type="button"
          >
            Spróbuj ponownie
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}

function LecturersEmptyState({ onResetFilters }: { onResetFilters?: () => void }) {
  return (
    <Card className="m-0 w-full rounded-2xl border-0 bg-surface py-10 text-surface-foreground shadow-surface">
      <CardContent className="flex flex-col items-center gap-3 text-center">
        <SearchX aria-hidden="true" className="size-10 text-surface-muted-foreground" />
        <h2 className="text-xl font-semibold text-surface-foreground">Brak wyników</h2>
        <p className="max-w-md text-sm text-surface-muted-foreground">
          Nie znaleziono prowadzących spełniających wybrane kryteria wyszukiwania.
        </p>
        {onResetFilters ? (
          <Button
            className="mt-2 bg-surface-action text-surface-action-foreground shadow-none hover:bg-surface-action/90"
            onClick={onResetFilters}
            type="button"
          >
            Wyczyść filtry
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}

export function LecturersList({
  lecturers,
  isLoading = false,
  isRefetching = false,
  error = null,
  onResetFilters,
  onRetry,
  skeletonCount = 4,
  className,
}: LecturersListProps) {
  if (isLoading && lecturers.length === 0) {
    return (
      <div
        aria-busy="true"
        aria-label="Ładowanie listy prowadzących"
        className={cn('flex flex-col gap-5', className)}
      >
        {Array.from({ length: skeletonCount }, (_, index) => (
          <LecturerCardSkeleton key={`lecturer-skeleton-${index}`} />
        ))}
      </div>
    );
  }

  if (error) {
    return <LecturersErrorState error={error} onRetry={onRetry} />;
  }

  if (lecturers.length === 0) {
    return <LecturersEmptyState onResetFilters={onResetFilters} />;
  }

  return (
    <ul
      aria-busy={isRefetching}
      className={cn(
        'flex flex-col gap-5 transition-opacity',
        isRefetching ? 'opacity-60' : 'opacity-100',
        className
      )}
    >
      {lecturers.map((lecturer) => (
        <li key={lecturer.slug}>
          <LecturerCard lecturer={lecturer} />
        </li>
      ))}
    </ul>
  );
}
