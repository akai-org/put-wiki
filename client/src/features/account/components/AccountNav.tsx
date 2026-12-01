import { Lock } from 'lucide-react';
import { accountSections } from '../accountSections';

export default function AccountNav() {
  return (
    <aside className="md:sticky md:top-24 md:w-57.5 md:shrink-0 md:self-start">
      <nav aria-label="Menu konta">
        <ul className="flex gap-2 overflow-x-auto md:flex-col">
          {accountSections.map(({ id, label }) => (
            <li className="shrink-0" key={id}>
              <a
                className="flex h-11.5 items-center rounded-md px-3 text-sm whitespace-nowrap text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                href={`#${id}`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
        <Lock aria-hidden="true" className="size-3.5" />
        Widoczne tylko dla Ciebie
      </p>
    </aside>
  );
}
