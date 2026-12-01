import type { ReactNode } from 'react';
import type { AccountSectionId } from '../accountSections';

interface AccountSectionProps {
  id: AccountSectionId;
  title: string;
  children?: ReactNode;
}

export default function AccountSection({ id, title, children }: AccountSectionProps) {
  const titleId = `${id}-title`;

  return (
    <section
      aria-labelledby={titleId}
      className="min-h-40 scroll-mt-24 rounded-xl border border-border bg-card p-7 text-card-foreground"
      id={id}
    >
      <h2 className="text-xl font-bold" id={titleId}>
        {title}
      </h2>
      {children}
    </section>
  );
}
