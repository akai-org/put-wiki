import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { CLASS_TYPE_LABELS } from '@/schemas/classType';
import { formatRating } from '@/utils';
import type { LecturerCourse } from '../../schemas/lecturerCourseSchema';

export interface LecturerCourseCardProps {
  course: LecturerCourse;
}

function CourseRating({ rating }: { rating: number | null }) {
  if (rating === null) {
    return (
      <span className="w-21.5 text-xs leading-normal text-content-muted-foreground">Brak ocen</span>
    );
  }

  const formattedRating = formatRating(rating);

  return (
    <span className="flex w-21.5 flex-col items-start gap-0.75 leading-normal">
      <span className="sr-only">ocena przedmiotu {formattedRating} na 5</span>
      <span aria-hidden="true" className="text-rating font-bold text-content-rating">
        ★ {formattedRating}
      </span>
      <span aria-hidden="true" className="text-3xs whitespace-nowrap text-content-muted-foreground">
        ocena przedmiotu
      </span>
    </span>
  );
}

export function LecturerCourseCard({ course }: LecturerCourseCardProps) {
  const { slug, name, fieldOfStudy, degree, mode, semester, classType, hours, rating } = course;
  const context = [
    fieldOfStudy,
    degree,
    mode,
    `Semestr ${semester}`,
    CLASS_TYPE_LABELS[classType],
    `${hours} h`,
  ].join(' · ');

  return (
    <Link
      className="group flex flex-wrap items-center gap-x-5 gap-y-3 rounded-md border border-content-border bg-surface p-4.75 transition-colors hover:border-content-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:flex-nowrap"
      params={{ slug }}
      to="/courses/$slug"
    >
      <span className="flex w-full min-w-0 flex-col gap-1.25 leading-normal sm:w-auto sm:flex-1">
        <span className="text-base wrap-break-word text-content-accent group-hover:underline">
          {name}
        </span>
        <span className="text-xs leading-normal text-content-muted-foreground">{context}</span>
      </span>
      <CourseRating rating={rating} />
      <ArrowUpRight
        aria-hidden="true"
        className="ml-auto size-4.5 shrink-0 text-content-accent"
        strokeWidth={1.7}
      />
    </Link>
  );
}
