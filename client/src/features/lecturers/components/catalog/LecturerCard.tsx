import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { cn, pluralizePl, type PolishPluralForms } from '@/utils';
import type { LecturerCatalogItem } from '../../types/lecturerCatalog';
import { LecturerPortrait } from '../LecturerPortrait';

const MAX_VISIBLE_INTERESTS = 5;

const COURSE_COUNT_FORMS: PolishPluralForms = {
  one: 'przedmiot',
  few: 'przedmioty',
  many: 'przedmiotów',
};

export interface LecturerCardProps {
  lecturer: LecturerCatalogItem;
  className?: string;
}

function LecturerInterestTags({ interests }: { interests: string[] }) {
  if (interests.length === 0) {
    return null;
  }

  const visibleInterests = interests.slice(0, MAX_VISIBLE_INTERESTS);
  const hiddenCount = interests.length - visibleInterests.length;

  return (
    <div className="flex flex-wrap items-center gap-2 pt-1">
      {visibleInterests.map((interest) => (
        <Badge
          className="max-w-48 truncate px-2.5 py-1 text-xs font-medium"
          key={interest}
          variant="subtle"
        >
          <span className="truncate">{interest}</span>
        </Badge>
      ))}
      {hiddenCount > 0 ? (
        <Badge
          aria-label={`oraz ${hiddenCount} więcej obszarów zainteresowań`}
          className="px-2.5 py-1 text-xs font-medium"
          variant="subtle"
        >
          +{hiddenCount}
        </Badge>
      ) : null}
    </div>
  );
}

export function LecturerCard({ lecturer, className }: LecturerCardProps) {
  const fullName = [lecturer.title, lecturer.name].filter(Boolean).join(' ');
  const coursesLabel = pluralizePl(lecturer.coursesCount, COURSE_COUNT_FORMS);

  return (
    <Card
      className={cn(
        'm-0 w-full rounded-2xl border-0 bg-surface py-6 text-surface-foreground shadow-surface',
        className
      )}
    >
      <CardContent className="flex flex-col gap-5 md:flex-row md:items-center md:gap-6">
        <LecturerPortrait
          className="size-24 text-3xl md:size-36 md:text-4xl"
          name={lecturer.name}
          photoUrl={lecturer.photoUrl}
          shape="square"
        />

        <div className="flex min-w-0 flex-1 flex-col gap-2.5">
          <h2 className="text-2xl leading-tight font-normal tracking-tight wrap-break-word text-surface-foreground md:text-3xl">
            {fullName}
          </h2>
          <p className="line-clamp-2 text-sm leading-relaxed text-surface-muted-foreground">
            {lecturer.description}
          </p>
          <LecturerInterestTags interests={lecturer.interests} />
        </div>

        <div className="flex shrink-0 flex-col items-stretch gap-2.5 md:items-end">
          <span className="text-xs font-medium text-surface-muted-foreground">{coursesLabel}</span>
          <Button
            asChild
            className="w-full rounded-lg bg-surface-action px-4 text-surface-action-foreground shadow-none hover:bg-surface-action/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-95 active:bg-surface-action/80 md:w-auto"
          >
            <Link
              aria-label={`Zobacz profil: ${fullName}`}
              params={{ slug: lecturer.slug }}
              to="/lecturers/$slug"
            >
              <ArrowUpRight aria-hidden="true" className="size-4" />
              Zobacz profil
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
