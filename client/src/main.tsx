import '@/styles/tailwind.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@/App';

async function enableMocking() {
  if (process.env.NODE_ENV !== 'development') return;

  const { worker } = await import('./tests/__mocks__/browser');
  const { isCommonAssetRequest } = await import('msw');

  return worker.start({
    onUnhandledRequest(request, print) {
      // Other origins (e.g. a real backend, external images) pass through untouched.
      const isSameOrigin = new URL(request.url).origin === window.location.origin;
      if (!isSameOrigin || isCommonAssetRequest(request)) return;

      // In a callback `print.error()` only logs; throwing is what fails the request.
      print.error();
      throw new Error(`No MSW handler for ${request.method} ${request.url}`);
    },
  });
}

enableMocking().then(() =>
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>
  )
);
