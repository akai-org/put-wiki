import { describe, expect, it } from 'vitest';
import { userSchema } from '../userSchema';

// Same shape as GET /api/users/me
const user = {
  nickname: 'Lolek',
  profileSlug: 'lolek',
  joinedAt: '2026-12-01T10:00:00+00:00',
  userStatus: 'Aktywny',
};

describe('userSchema', () => {
  it('should accept a valid user', () => {
    expect(userSchema.safeParse(user).success).toBe(true);
  });

  it('should accept a user without nickname yet', () => {
    const newUser = { ...user, nickname: null, profileSlug: null };

    expect(userSchema.safeParse(newUser).success).toBe(true);
  });

  it('should reject a user without profileSlug field', () => {
    const { profileSlug: _profileSlug, ...userWithoutSlug } = user;
    const result = userSchema.safeParse(userWithoutSlug);

    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path).toEqual(['profileSlug']);
  });

  it('should strip personal data if backend sends it', () => {
    const userWithPersonalData = { ...user, firstName: 'Jan', lastName: 'Kowalski' };
    const result = userSchema.parse(userWithPersonalData);

    expect(result).not.toHaveProperty('firstName');
    expect(result).not.toHaveProperty('lastName');
  });
});
