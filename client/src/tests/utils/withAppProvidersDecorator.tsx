import type { Decorator } from '@storybook/react-vite';
import { AppProviders } from './AppProviders';

/**
 * Wraps a story in `AppProviders`.
 * Configure with `parameters.theme` and `parameters.router.initialPath`.
 */
export const withAppProvidersDecorator: Decorator = (Story, { parameters }) => (
  <AppProviders initialPath={parameters.router?.initialPath} theme={parameters.theme}>
    <Story />
  </AppProviders>
);
