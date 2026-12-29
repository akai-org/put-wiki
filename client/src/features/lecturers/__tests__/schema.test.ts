import { describe, expect, it } from 'vitest';
import { lecturerCoursesMock, lecturerMock } from '@/tests/__mocks__/lecturersHandlers';
import { lecturerCourseSchema } from '../schemas/lecturerCourseSchema';
import { lecturerSchema } from '../schemas/lecturerSchema';

const { baseInfo, contactInfo } = lecturerMock;

describe('lecturerSchema', () => {
  it('should accept a valid lecturer', () => {
    expect(lecturerSchema.safeParse(lecturerMock).success).toBe(true);
  });

  it('should accept a lecturer without a title, a photo, areas and contact data', () => {
    const sparseLecturer = {
      ...lecturerMock,
      baseInfo: { ...baseInfo, title: '', photoUrl: null, areas: [] },
      contactInfo: { ...contactInfo, place: null, officeHours: null, email: null },
    };

    expect(lecturerSchema.safeParse(sparseLecturer).success).toBe(true);
  });

  it.each([
    ['photo URL', { baseInfo: { ...baseInfo, photoUrl: 'invalid-url' } }],
    ['email', { contactInfo: { ...contactInfo, email: 'invalid-email' } }],
    [
      'staff directory URL',
      { contactInfo: { ...contactInfo, staffDirectoryUrl: 'javascript:alert(1)' } },
    ],
  ])('should reject an invalid %s', (_field, override) => {
    expect(lecturerSchema.safeParse({ ...lecturerMock, ...override }).success).toBe(false);
  });
});

describe('lecturerCourseSchema', () => {
  it('should accept a course without ratings', () => {
    const course = { ...lecturerCoursesMock[0], rating: null };

    expect(lecturerCourseSchema.safeParse(course).success).toBe(true);
  });
});
