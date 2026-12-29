import { Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/Breadcrumb';
import {
  getLecturerFullName,
  LecturerContactCard,
  LecturerCoursesSection,
  LecturerHeaderCard,
  lecturerQueries,
  OpinionHintCard,
} from '@/features/lecturers';
import { LecturerOpinions, type OpinionFilters } from '@/features/opinions';
import { LecturerProfileLayout } from './-LecturerProfileLayout';

export interface LecturerProfileProps {
  slug: string;
  filters: OpinionFilters;
  onFiltersChange: (filters: OpinionFilters) => void;
}

export function LecturerProfile({ slug, filters, onFiltersChange }: LecturerProfileProps) {
  const { data: lecturer } = useSuspenseQuery(lecturerQueries.bySlug(slug));
  const { data: courses } = useSuspenseQuery(lecturerQueries.courses(slug));

  return (
    <LecturerProfileLayout
      breadcrumb={
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              {/* Exact: a profile is below the catalog, so the link would count as the current page. */}
              <BreadcrumbLink asChild>
                <Link activeOptions={{ exact: true }} to="/lecturers">
                  Prowadzący
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{getLecturerFullName(lecturer.baseInfo)}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      }
      courses={<LecturerCoursesSection courses={courses} />}
      header={<LecturerHeaderCard baseInfo={lecturer.baseInfo} />}
      opinions={
        <LecturerOpinions
          filters={filters}
          key={slug}
          lecturerSlug={slug}
          onFiltersChange={onFiltersChange}
        />
      }
      sidebar={
        <>
          <LecturerContactCard contactInfo={lecturer.contactInfo} />
          <OpinionHintCard />
        </>
      }
    />
  );
}
