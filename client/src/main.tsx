import '@/styles/tailwind.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@/App';
import { api } from '@/lib/api';
import { setupAuthInterceptor } from '@/lib/authInterceptor';
import { queryClient } from '@/lib/queryClient';
import { handleSessionExpired } from '@/features/auth';

async function enableMocking() {
  if (process.env.NODE_ENV !== 'development') return;

  const { worker } = await import('./tests/__mocks__/browser');
  return worker.start();
}

setupAuthInterceptor(api, {
  onRefreshFailure: () => handleSessionExpired(queryClient),
});

enableMocking().then(() =>
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>
  )
);
