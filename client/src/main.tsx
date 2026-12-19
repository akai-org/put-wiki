import '@/styles/tailwind.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@/App';
import { HttpNetworkFrame } from 'msw/experimental';

async function enableMocking() {
  if (process.env.NODE_ENV !== 'development') return;

  const { worker } = await import('./tests/__mocks__/browser');
  const { isCommonAssetRequest } = await import('msw/utils/is-common-asset-request');

  return worker.start({
    onUnhandledFrame({ frame, defaults }) {
      if (!(frame instanceof HttpNetworkFrame)) {
        return defaults.error();
      }

      const request = frame.data.request;

      // Allow external requests and common static assets.
      const isSameOrigin = new URL(request.url).origin === window.location.origin;

      if (!isSameOrigin || isCommonAssetRequest(request)) {
        return;
      }

      console.error(`[MSW] Unhandled request: ${request.method} ${request.url}`);

      defaults.error();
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
