import type { ReactNode } from 'react';
import type { AccountSectionId } from '../accountSections';

interface AccountSectionProps {
  id: AccountSectionId;
  title: string;
  icon?: ReactNode;
  isTitleHidden?: boolean;
  children?: ReactNode;
}

export default function AccountSection({
  id,
  title,
  icon,
  isTitleHidden = false,
  children,
}: AccountSectionProps) {
  const titleId = `${id}-title`;

  return (
    <section
      aria-labelledby={titleId}
      className="scroll-mt-24 rounded-xl border border-surface-border bg-surface p-7 text-surface-foreground"
      id={id}
    >
      <div className={isTitleHidden ? 'sr-only' : 'flex items-center gap-3'}>
        {icon}
        <h2 className="text-xl font-bold" id={titleId}>
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
