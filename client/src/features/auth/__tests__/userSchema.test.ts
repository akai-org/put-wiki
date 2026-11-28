import { describe, expect, it } from 'vitest';
import { UserSchema } from '../userSchema';

const user = {
  nickname: 'Lolek',
  isUsosVerified: true,
  profileSlug: 'lolek',
};

describe('UserSchema', () => {
  it('should accept a valid user', () => {
    expect(UserSchema.safeParse(user).success).toBe(true);
  });

  it('should accept a user without nickname yet', () => {
    const newUser = { ...user, nickname: null, profileSlug: null };

    expect(UserSchema.safeParse(newUser).success).toBe(true);
  });

  it('should reject a user without USOS verification status', () => {
    const { isUsosVerified: _isUsosVerified, ...userWithoutStatus } = user;
    const result = UserSchema.safeParse(userWithoutStatus);

    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path).toEqual(['isUsosVerified']);
  });

  it('should strip personal data if backend sends it', () => {
    const userWithPersonalData = { ...user, firstName: 'Jan', lastName: 'Kowalski' };
    const result = UserSchema.parse(userWithPersonalData);

    expect(result).not.toHaveProperty('firstName');
    expect(result).not.toHaveProperty('lastName');
  });
});
