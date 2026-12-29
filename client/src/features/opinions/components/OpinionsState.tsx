import type { ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';

interface OpinionsMessageProps {
  title: string;
  description: string;
  action?: { label: string; onClick: () => void };
  role?: 'alert';
}

export function OpinionsMessage({ title, description, action, role }: OpinionsMessageProps) {
  return (
    <div
      className="flex flex-col items-center gap-3 rounded-panel border border-content-border bg-surface px-6 py-10 text-center"
      role={role}
    >
      <p className="text-lg font-bold text-content-foreground">{title}</p>
      <p className="max-w-md text-sm text-content-muted-foreground">{description}</p>
      {action ? (
        <Button
          className="mt-2 rounded-field bg-content-accent text-content-accent-foreground hover:bg-content-accent/90"
          onClick={action.onClick}
          type="button"
        >
          {action.label}
        </Button>
      ) : null}
    </div>
  );
}

function SkeletonCard({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3.5 rounded-panel border border-content-border bg-surface p-5.75">
      {children}
    </div>
  );
}

export function OpinionsSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-3.5 pt-3.5">
      <Skeleton className="h-6.75 w-64 max-w-full bg-content-accent-soft/60" />
      {[0, 1].map((index) => (
        <SkeletonCard key={index}>
          <div className="flex items-center gap-2.5">
            <Skeleton className="size-7.5 rounded-full bg-content-accent-soft" />
            <Skeleton className="h-4 w-24 bg-content-accent-soft" />
          </div>
          <Skeleton className="h-4 w-56 max-w-full bg-content-accent-soft" />
          <Skeleton className="h-10 w-full bg-content-accent-soft" />
          <Skeleton className="h-4 w-20 bg-content-accent-soft" />
        </SkeletonCard>
      ))}
    </div>
  );
}
