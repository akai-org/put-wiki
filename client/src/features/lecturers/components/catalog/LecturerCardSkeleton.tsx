import { Card, CardContent } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import { cn } from '@/utils';

export interface LecturerCardSkeletonProps {
  className?: string;
}

export function LecturerCardSkeleton({ className }: LecturerCardSkeletonProps) {
  return (
    <Card
      aria-hidden="true"
      className={cn(
        'm-0 w-full rounded-2xl border-0 bg-surface py-6 text-surface-foreground shadow-surface',
        className
      )}
    >
      <CardContent className="flex flex-col gap-5 md:flex-row md:items-center md:gap-6">
        <Skeleton className="size-24 shrink-0 rounded-xl bg-tag md:size-36" />

        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <Skeleton className="h-8 w-2/3 bg-tag" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-full bg-tag" />
            <Skeleton className="h-4 w-4/5 bg-tag" />
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <Skeleton className="h-6 w-24 rounded-md bg-tag" />
            <Skeleton className="h-6 w-28 rounded-md bg-tag" />
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-stretch gap-2.5 md:items-end">
          <Skeleton className="h-4 w-20 bg-tag" />
          <Skeleton className="h-9 w-full rounded-lg bg-tag md:w-36" />
        </div>
      </CardContent>
    </Card>
  );
}
