import { RouterProvider } from '@tanstack/react-router';
import router from '@/lib/router';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@/contexts/ThemeProvider';
import { ToastsProvider } from '@/components/ui/ToastsProvider';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import { queryClient } from '@/lib/queryClient';
import { TooltipProvider } from '@/components/ui/Tooltip';
import { DevSessionToggle } from '@/features/auth';

export function App() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <RouterProvider router={router} />
          <ToastsProvider position="top-center" />
          <TanStackRouterDevtools router={router} />
          <ReactQueryDevtools />
          {import.meta.env.DEV ? <DevSessionToggle /> : null}
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
