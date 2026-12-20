import * as React from 'react';

import { cn } from '@/utils';

function Badge({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      className={cn(
        'inline-block rounded-sm bg-accent px-2 py-0.5 text-xs font-semibold whitespace-nowrap text-accent-foreground',
        className
      )}
      data-slot="badge"
      {...props}
    />
  );
}

export { Badge };
