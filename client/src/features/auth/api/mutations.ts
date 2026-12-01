import { authEndpoints } from './endpoints';

/**
 * Login is a full-page redirect: the backend starts the USOS OAuth flow and,
 * after the callback, sets the access/refresh tokens as HttpOnly cookies.
 */
function redirectToLogin(): void {
  window.location.assign(authEndpoints.login);
}

async function login(): Promise<void> {
  redirectToLogin();
  return Promise.resolve();
}

// TODO: requires a backend logout endpoint that clears the HttpOnly token cookies
async function logout(): Promise<void> {
  return Promise.resolve();
}

export { login, logout, redirectToLogin };
