import { Badge } from '@/components/ui/Badge';
import type { BaseInfo } from '../../schemas/baseInfoSchema';
import { getLecturerFullName } from '../../utils/getLecturerFullName';
import { LecturerPortrait } from '../LecturerPortrait';

export interface LecturerHeaderCardProps {
  baseInfo: BaseInfo;
}

export function LecturerHeaderCard({ baseInfo }: LecturerHeaderCardProps) {
  const { title, name, photoUrl, fieldOfStudy, areas } = baseInfo;

  return (
    <section className="flex flex-col items-start gap-6 rounded-panel border border-content-border bg-surface p-7 md:min-h-63.5 md:flex-row md:items-center md:gap-9.5 md:py-10">
      <LecturerPortrait
        alt=""
        className="size-42.5 rounded-md bg-content-accent-soft text-content-accent"
        initialsClassName="text-initials leading-12 font-medium tracking-initials"
        name={name}
        photoUrl={photoUrl}
      />

      <div className="flex min-w-0 flex-col items-start gap-3.5">
        <p className="font-label text-2xs leading-normal font-semibold tracking-label text-content-accent uppercase">
          Prowadzący / {fieldOfStudy}
        </p>
        <h1 className="text-3xl leading-10 font-normal wrap-break-word text-content-foreground md:text-4xl md:leading-11">
          {getLecturerFullName({ title, name })}
        </h1>
        {areas.length > 0 ? (
          <ul aria-label="Obszary" className="flex flex-wrap gap-2">
            {areas.map((area) => (
              <li className="flex max-w-full" key={area}>
                <Badge
                  className="max-w-full shrink rounded border-0 bg-content-accent-soft px-2.5 py-1.25 leading-normal font-semibold whitespace-normal text-content-accent"
                  variant="subtle"
                >
                  {area}
                </Badge>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
