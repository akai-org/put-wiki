import { LecturerCardSkeleton } from '@/features/lecturers';
import { PAGE_SIZE } from './-mockLecturers';

export function LecturersCatalogPending() {
  return (
    <div
      aria-busy="true"
      aria-label="Ładowanie katalogu prowadzących"
      className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 md:px-8"
    >
      {Array.from({ length: PAGE_SIZE }, (_, index) => (
        <LecturerCardSkeleton key={`catalog-pending-skeleton-${index}`} />
      ))}
    </div>
  );
}
