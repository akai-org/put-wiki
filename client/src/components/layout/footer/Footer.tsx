import { footerLinks } from './footerSections';

export default function Footer() {
  return (
    <footer className="font-inter w-full bg-primary-foreground p-6 text-sm text-secondary-foreground md:px-30">
      <div className="mx-auto flex flex-col items-center justify-between gap-4 md:flex-row">
        <p className="text-center font-bold md:text-left">
          PUTWiki{' '}
          <span className="text-secondary-foreground">• wiedza od studentów dla studentów</span>
        </p>
        <nav aria-label="Linki w stopce">
          <ul className="flex flex-col items-center justify-center gap-x-6 gap-y-2 md:flex-row md:flex-wrap">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a className="hover:text-border" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
