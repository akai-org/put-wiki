import type { LecturerCourse } from '../../schemas/lecturerCourseSchema';
import { LecturerCourseCard } from './LecturerCourseCard';

export interface LecturerCoursesSectionProps {
  courses: LecturerCourse[];
}

export function LecturerCoursesSection({ courses }: LecturerCoursesSectionProps) {
  return (
    <section aria-labelledby="lecturer-courses-heading" className="flex flex-col gap-4">
      <h2
        className="text-section-heading leading-normal font-medium text-on-gradient"
        id="lecturer-courses-heading"
      >
        Prowadzone przedmioty
      </h2>
      {courses.length > 0 ? (
        <ul className="flex flex-col gap-4">
          {courses.map((course) => (
            <li key={`${course.slug}-${course.classType}`}>
              <LecturerCourseCard course={course} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-md border border-content-border bg-surface p-5 text-sm text-content-muted-foreground">
          Ten prowadzący nie ma jeszcze przypisanych przedmiotów.
        </p>
      )}
    </section>
  );
}
