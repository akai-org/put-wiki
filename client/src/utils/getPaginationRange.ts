export type PaginationToken = number | 'ellipsis';

const MAX_SIMPLE_PAGES = 5;

export function getPaginationRange(currentPage: number, totalPages: number): PaginationToken[] {
  if (totalPages <= 0) {
    return [];
  }

  if (totalPages <= MAX_SIMPLE_PAGES) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const safeCurrent = Math.min(Math.max(1, currentPage), totalPages);

  if (safeCurrent <= 3) {
    return [1, 2, 3, 4, 'ellipsis', totalPages];
  }

  if (safeCurrent >= totalPages - 2) {
    return [1, 'ellipsis', totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  }

  return [1, 'ellipsis', safeCurrent - 1, safeCurrent, safeCurrent + 1, 'ellipsis', totalPages];
}
