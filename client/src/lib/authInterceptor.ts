import type { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';

const AUTH_REFRESH_URL = '/api/auth/refresh';

interface AuthInterceptorOptions {
  /** Called once when the silent refresh fails (e.g. refresh token expired or revoked). */
  onRefreshFailure: () => void;
  refreshUrl?: string;
}

type RetriableRequestConfig = InternalAxiosRequestConfig & { _retry?: boolean };

/**
 * Tokens live in HttpOnly cookies set by the backend, so the browser attaches them
 * to every request (`withCredentials`). This interceptor only has to react to a stale
 * access token: on 401 it calls the refresh endpoint once and retries the request.
 *
 * Concurrent 401s share a single refresh call — the backend rotates the refresh token,
 * so parallel refreshes would invalidate each other.
 *
 * @returns a function that removes the interceptor.
 */
function setupAuthInterceptor(
  instance: AxiosInstance,
  { onRefreshFailure, refreshUrl = AUTH_REFRESH_URL }: AuthInterceptorOptions
): () => void {
  let refreshPromise: Promise<void> | null = null;

  const refreshSession = (): Promise<void> => {
    refreshPromise ??= instance
      .post(refreshUrl)
      .then(
        () => undefined,
        (refreshError: unknown) => {
          onRefreshFailure();
          throw refreshError;
        }
      )
      .finally(() => {
        refreshPromise = null;
      });

    return refreshPromise;
  };

  const interceptorId = instance.interceptors.response.use(undefined, async (error: AxiosError) => {
    const originalRequest = error.config as RetriableRequestConfig | undefined;

    const shouldRefresh =
      error.response?.status === 401 &&
      originalRequest !== undefined &&
      !originalRequest._retry &&
      originalRequest.url !== refreshUrl;

    if (!shouldRefresh) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      await refreshSession();
    } catch {
      return Promise.reject(error);
    }

    return instance(originalRequest);
  });

  return () => instance.interceptors.response.eject(interceptorId);
}

export { setupAuthInterceptor, AUTH_REFRESH_URL };
export type { AuthInterceptorOptions };
