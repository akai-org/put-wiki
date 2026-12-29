import type { ReactNode } from 'react';
import { ExternalLink } from 'lucide-react';
import type { ContactInfo } from '../../schemas/contactInfoSchema';

export interface LecturerContactCardProps {
  contactInfo: ContactInfo;
}

function ContactField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.25 leading-normal">
      <dt className="text-2xs font-semibold text-content-muted-foreground uppercase">{label}</dt>
      <dd className="text-compact wrap-break-word text-content-foreground">{children}</dd>
    </div>
  );
}

export function LecturerContactCard({ contactInfo }: LecturerContactCardProps) {
  const { place, officeHours, email, staffDirectoryUrl } = contactInfo;
  const hasContactData = Boolean(place || officeHours || email);

  return (
    <section
      aria-labelledby="lecturer-contact-heading"
      className="flex flex-col items-start gap-5 rounded-panel border border-content-border bg-surface p-5.75"
    >
      <h2
        className="text-card-heading leading-normal font-bold text-content-foreground"
        id="lecturer-contact-heading"
      >
        Kontakt i konsultacje
      </h2>

      {hasContactData ? (
        <>
          <dl className="flex w-full flex-col gap-5">
            {place ? <ContactField label="Miejsce">{place}</ContactField> : null}
            {officeHours ? <ContactField label="Termin">{officeHours}</ContactField> : null}
            {email ? (
              <ContactField label="E-mail">
                <a
                  className="rounded-xs text-content-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  href={`mailto:${email}`}
                >
                  {email}
                </a>
              </ContactField>
            ) : null}
          </dl>
          <p className="text-2xs leading-normal text-content-muted-foreground">
            Przykładowe dane kontaktowe. Aktualne terminy i adresy sprawdź na stronie uczelni.
          </p>
        </>
      ) : null}

      <a
        className="inline-flex items-center gap-2 rounded-field border border-content-border bg-content-accent px-4.25 py-2.5 text-sm leading-normal font-semibold text-content-accent-foreground transition-colors hover:bg-content-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        href={staffDirectoryUrl}
        rel="noopener noreferrer"
        target="_blank"
      >
        <ExternalLink
          aria-hidden="true"
          className="size-4.5 shrink-0 text-content-accent-soft"
          strokeWidth={1.7}
        />
        Baza pracowników PP
        <span className="sr-only"> (otwiera się w nowej karcie)</span>
      </a>
      <p className="text-2xs leading-normal text-content-muted-foreground">
        Oficjalne źródło: put.poznan.pl
      </p>
    </section>
  );
}
