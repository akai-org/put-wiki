/** Frosted glass shared by the header bar and the mobile menu that opens over it. */
export const glassSurface = 'bg-brand/40 text-foreground backdrop-blur-xl backdrop-saturate-150';

/**
 * Row holding the logo and the actions. The mobile menu repeats it pixel for pixel, so opening
 * the menu swaps the bar for an identical one instead of stacking a second bar on top of it.
 */
export const headerRow = 'mx-auto flex h-16 w-full max-w-header items-center gap-5.5 px-5 sm:px-8';
