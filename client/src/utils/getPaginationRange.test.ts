import { describe, expect, it } from 'vitest';
import { getPaginationRange } from './getPaginationRange';

describe('getPaginationRange', () => {
  it('returns empty array for zero or negative totalPages', () => {
    expect(getPaginationRange(1, 0)).toEqual([]);
    expect(getPaginationRange(1, -2)).toEqual([]);
  });

  it('returns all pages without ellipsis when totalPages is 5 or less', () => {
    expect(getPaginationRange(1, 1)).toEqual([1]);
    expect(getPaginationRange(1, 2)).toEqual([1, 2]);
    expect(getPaginationRange(3, 5)).toEqual([1, 2, 3, 4, 5]);
  });

  it('collapses trailing pages when near the start', () => {
    expect(getPaginationRange(1, 12)).toEqual([1, 2, 3, 4, 'ellipsis', 12]);
    expect(getPaginationRange(3, 12)).toEqual([1, 2, 3, 4, 'ellipsis', 12]);
  });

  it('collapses leading pages when near the end', () => {
    expect(getPaginationRange(10, 12)).toEqual([1, 'ellipsis', 9, 10, 11, 12]);
    expect(getPaginationRange(12, 12)).toEqual([1, 'ellipsis', 9, 10, 11, 12]);
  });

  it('collapses both sides when in the middle', () => {
    expect(getPaginationRange(6, 12)).toEqual([1, 'ellipsis', 5, 6, 7, 'ellipsis', 12]);
  });
});
