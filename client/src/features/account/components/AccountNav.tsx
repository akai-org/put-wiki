import type { MouseEvent } from 'react';
import { Lock } from 'lucide-react';
import { accountSections, type AccountSectionId } from '../accountSections';
import useActiveSection from '../hooks/useActiveSection';

const sectionIds = accountSections.map(({ id }) => id);

export default function AccountNav() {
  const { activeId, activateSection } = useActiveSection(sectionIds);

  function handleClick(event: MouseEvent<HTMLAnchorElement>, id: AccountSectionId) {
    event.preventDefault();

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });

    window.history.replaceState(null, '', `#${id}`);
    activateSection(id);
  }

  return (
    <aside className="md:sticky md:top-24 md:w-57.5 md:shrink-0 md:self-start">
      <nav aria-label="Menu konta">
        <ul className="flex gap-2 overflow-x-auto md:flex-col">
          {accountSections.map(({ id, label }) => (
            <li className="shrink-0" key={id}>
              <a
                aria-current={id === activeId ? 'true' : undefined}
                className="flex h-11.5 items-center rounded-md bg-card px-3 text-sm whitespace-nowrap text-card-foreground transition-colors hover:bg-accent hover:text-accent-foreground aria-current:bg-accent aria-current:font-semibold aria-current:text-accent-foreground"
                href={`#${id}`}
                onClick={(event) => handleClick(event, id)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="mt-4 flex items-center gap-2 text-xs">
        <Lock aria-hidden="true" className="size-3.5" />
        Widoczne tylko dla Ciebie
      </p>
    </aside>
  );
}
