import type { ReactNode } from 'react';
import type { AccountSectionId } from '../accountSections';

interface AccountSectionProps {
  id: AccountSectionId;
  title: string;
  icon?: ReactNode;
  badge?: ReactNode;
  isTitleHidden?: boolean; // title only for screen readers
  children?: ReactNode;
}

export default function AccountSection({
  id,
  title,
  icon,
  badge,
  isTitleHidden = false,
  children,
}: AccountSectionProps) {
  const titleId = `${id}-title`;

  return (
    <section
      aria-labelledby={titleId}
      className="scroll-mt-24 rounded-xl border border-border bg-card p-7 text-card-foreground"
      id={id}
    >
      <div className={isTitleHidden ? 'sr-only' : 'flex flex-wrap items-center gap-3'}>
        {icon}
        <h2 className="text-xl font-bold" id={titleId}>
          {title}
        </h2>
        {badge ? <div className="ml-auto">{badge}</div> : null}
      </div>
      {children}
    </section>
  );
}
