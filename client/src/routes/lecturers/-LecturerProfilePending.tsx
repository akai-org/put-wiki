import { Skeleton } from '@/components/ui/Skeleton';
import { LecturerProfileLayout } from './-LecturerProfileLayout';

export function LecturerProfilePending() {
  return (
    <div
      aria-busy="true"
      aria-label="Ładowanie profilu prowadzącego"
      className="w-full"
      role="status"
    >
      <LecturerProfileLayout
        breadcrumb={<Skeleton className="h-4.5 w-64 bg-surface/40" />}
        courses={
          <div className="flex flex-col gap-4">
            <Skeleton className="h-8.75 w-64 bg-surface/40" />
            <Skeleton className="h-21.75 bg-surface/70" />
            <Skeleton className="h-21.75 bg-surface/70" />
          </div>
        }
        header={<Skeleton className="h-63.5 rounded-panel bg-surface/70" />}
        opinions={
          <div className="flex flex-col gap-4.5">
            <Skeleton className="h-8.75 w-80 max-w-full bg-surface/40" />
            <Skeleton className="h-49.5 rounded-panel bg-surface/70" />
            <Skeleton className="h-49.5 rounded-panel bg-surface/70" />
          </div>
        }
        sidebar={
          <>
            <Skeleton className="h-108.5 rounded-panel bg-surface/70" />
            <Skeleton className="h-49.25 rounded-panel bg-surface/70" />
          </>
        }
      />
    </div>
  );
}
