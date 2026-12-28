import { describe, expect, it } from 'vitest';
import { NICKNAME_MAX_LENGTH, NicknameSchema } from '../nicknameSchema';

describe('NicknameSchema', () => {
  it.each(['riki tiki XD', 'jan_kowalski-2', 'Żółw'])('should accept "%s"', (nickname) => {
    expect(NicknameSchema.safeParse(nickname).success).toBe(true);
  });

  it('should trim spaces around nickname', () => {
    expect(NicknameSchema.parse('  riki tiki XD  ')).toBe('riki tiki XD');
  });

  it('should reject nickname that is too short after trimming', () => {
    const result = NicknameSchema.safeParse('  ab  ');

    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toMatch(/co najmniej/i);
  });

  it('should reject nickname that is too long', () => {
    const result = NicknameSchema.safeParse('a'.repeat(NICKNAME_MAX_LENGTH + 1));

    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toMatch(/maksymalnie/i);
  });

  it.each([
    { nickname: 'riki tiki!', message: /tylko litery/i },
    { nickname: '_riki tiki', message: /zaczynać się/i },
    { nickname: 'riki tiki-', message: /kończyć się/i },
    { nickname: 'riki  tiki', message: /dwóch spacji/i },
  ])('should reject "$nickname"', ({ nickname, message }) => {
    const result = NicknameSchema.safeParse(nickname);

    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toMatch(message);
  });
});
