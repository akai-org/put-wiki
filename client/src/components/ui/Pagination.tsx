import * as React from 'react';
import { createLink } from '@tanstack/react-router';
import { ChevronLeftIcon, ChevronRightIcon, MoreHorizontalIcon } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { cn } from '@/utils';

function Pagination({ className, ...props }: React.ComponentProps<'nav'>) {
  return (
    <nav
      aria-label="Paginacja"
      className={cn('mx-auto flex w-full justify-center', className)}
      data-slot="pagination"
      role="navigation"
      {...props}
    />
  );
}

function PaginationContent({ className, ...props }: React.ComponentProps<'ul'>) {
  return (
    <ul
      className={cn('flex flex-row items-center gap-1', className)}
      data-slot="pagination-content"
      {...props}
    />
  );
}

function PaginationItem({ ...props }: React.ComponentProps<'li'>) {
  return <li data-slot="pagination-item" {...props} />;
}

type PaginationLinkBaseProps = {
  isActive?: boolean;
} & Pick<React.ComponentProps<typeof Button>, 'size'> &
  React.ComponentPropsWithoutRef<'a'>;

const PaginationLinkBase = React.forwardRef<HTMLAnchorElement, PaginationLinkBaseProps>(
  function PaginationLinkBase(
    { className, isActive, size = 'icon', children, 'aria-current': ariaCurrent, ...props },
    ref
  ) {
    const resolvedActive = isActive ?? ariaCurrent === 'page';

    return (
      <Button
        asChild
        className={cn(
          resolvedActive
            ? 'bg-surface-action text-surface-action-foreground shadow-none hover:bg-surface-action/90 hover:text-surface-action-foreground'
            : 'hover:bg-tag hover:text-tag-foreground',
          'aria-disabled:pointer-events-none aria-disabled:opacity-50',
          className
        )}
        size={size}
        variant="ghost"
      >
        <a
          aria-current={isActive ? 'page' : ariaCurrent}
          data-active={resolvedActive || undefined}
          data-slot="pagination-link"
          ref={ref}
          {...props}
        >
          {children}
        </a>
      </Button>
    );
  }
);

const PaginationPreviousBase = React.forwardRef<HTMLAnchorElement, PaginationLinkBaseProps>(
  function PaginationPreviousBase({ className, children, ...props }, ref) {
    return (
      <PaginationLinkBase
        aria-label="Przejdź do poprzedniej strony"
        className={cn('gap-1 px-2.5 sm:pl-2.5', className)}
        isActive={false}
        ref={ref}
        size="default"
        {...props}
      >
        <ChevronLeftIcon />
        <span className="hidden sm:block">{children ?? 'Poprzednia'}</span>
      </PaginationLinkBase>
    );
  }
);

const PaginationNextBase = React.forwardRef<HTMLAnchorElement, PaginationLinkBaseProps>(
  function PaginationNextBase({ className, children, ...props }, ref) {
    return (
      <PaginationLinkBase
        aria-label="Przejdź do następnej strony"
        className={cn('gap-1 px-2.5 sm:pr-2.5', className)}
        isActive={false}
        ref={ref}
        size="default"
        {...props}
      >
        <span className="hidden sm:block">{children ?? 'Następna'}</span>
        <ChevronRightIcon />
      </PaginationLinkBase>
    );
  }
);

const PaginationLink = createLink(PaginationLinkBase);
const PaginationPrevious = createLink(PaginationPreviousBase);
const PaginationNext = createLink(PaginationNextBase);

function PaginationEllipsis({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      aria-hidden
      className={cn('flex size-9 items-center justify-center', className)}
      data-slot="pagination-ellipsis"
      {...props}
    >
      <MoreHorizontalIcon className="size-4" />
      <span className="sr-only">Więcej stron</span>
    </span>
  );
}

export {
  Pagination,
  PaginationContent,
  PaginationLink,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
};
