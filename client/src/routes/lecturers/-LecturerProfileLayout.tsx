import type { ReactNode } from 'react';

interface LecturerProfileLayoutProps {
  breadcrumb: ReactNode;
  header: ReactNode;
  courses: ReactNode;
  sidebar: ReactNode;
  opinions: ReactNode;
}

/**
 * The DOM order is the mobile order; from `lg` the sidebar moves to its own column, with its top
 * aligned to the first course card.
 */
export function LecturerProfileLayout({
  breadcrumb,
  header,
  courses,
  sidebar,
  opinions,
}: LecturerProfileLayoutProps) {
  return (
    <div className="w-full px-4 pt-8 pb-12 font-content md:px-8">
      <div className="mx-auto flex w-full max-w-content flex-col gap-7.5">
        {breadcrumb}
        {header}
        <div className="grid grid-cols-1 gap-7.5 lg:grid-cols-content lg:grid-rows-content">
          <div className="min-w-0">{courses}</div>
          <aside
            aria-label="Informacje o prowadzącym"
            className="flex min-w-0 flex-col gap-5.5 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-12.75"
          >
            {sidebar}
          </aside>
          <div className="min-w-0 lg:col-start-1 lg:row-start-2">{opinions}</div>
        </div>
      </div>
    </div>
  );
}
