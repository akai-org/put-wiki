import { describe, expect, it } from 'vitest';
import {
  DEFAULT_OPINION_FILTERS,
  opinionFiltersSchema,
  toOpinionRequestParams,
} from '../schemas/opinionFiltersSchema';
import { studentOpinionSchema } from '../schemas/studentOpinionSchema';
import { opinionMock } from '../stories/opinionMock';

describe('studentOpinionSchema', () => {
  it('should never expose a user id, even if the API sends it', () => {
    const parsed = studentOpinionSchema.parse({ ...opinionMock, userId: 'user-1' });

    expect(parsed).toEqual(opinionMock);
    expect(parsed).not.toHaveProperty('userId');
  });
});

describe('opinionFiltersSchema', () => {
  it('should show all opinions, newest first, without search params', () => {
    expect(opinionFiltersSchema.parse({})).toEqual({
      academicYear: '',
      classType: '',
      sort: 'najnowsze',
    });
  });

  it('should keep valid search params', () => {
    const search = { academicYear: '2024/25', classType: 'laboratorium', sort: 'najstarsze' };

    expect(opinionFiltersSchema.parse(search)).toEqual(search);
  });

  it('should replace invalid search params with the defaults', () => {
    const search = { academicYear: 'wczoraj', classType: 'seans', sort: 5 };

    expect(opinionFiltersSchema.parse(search)).toEqual(DEFAULT_OPINION_FILTERS);
  });
});

describe('toOpinionRequestParams', () => {
  it('should leave out filters set to "all"', () => {
    expect(toOpinionRequestParams(DEFAULT_OPINION_FILTERS)).toEqual({ sort: 'najnowsze' });
  });

  it('should pass the selected filters', () => {
    const filters = {
      academicYear: '2024/25',
      classType: 'wyklad',
      sort: 'najbardziej-pomocne',
    } as const;

    expect(toOpinionRequestParams(filters)).toEqual(filters);
  });
});
