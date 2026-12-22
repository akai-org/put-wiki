import '@/styles/tailwind.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@/App';
import { HttpNetworkFrame } from 'msw/experimental';

async function enableMocking() {
  if (!import.meta.env.DEV) return;

  const { network } = await import('virtual:msw');
  const { handlers } = await import('./tests/__mocks__/handlers');
  const { isCommonAssetRequest } = await import('msw');

  network.configure({
    handlers,
    onUnhandledFrame({ frame, defaults }) {
      if (!(frame instanceof HttpNetworkFrame)) {
        defaults.warn();
        return;
      }

      const { request } = frame.data;

      const isSameOrigin = new URL(request.url).origin === window.location.origin;

      if (!isSameOrigin || isCommonAssetRequest(request)) return;

      console.error(`[MSW] No handler for ${request.method} ${request.url}`);

      defaults.error();
      return;
    },
  });
  return network.enable();
}

enableMocking().then(() =>
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>
  )
);
