import { z } from 'zod';

// Same rules as backend: server/Domain/Users/Nickname.cs (keep them in sync)
const NICKNAME_MIN_LENGTH = 3;
const NICKNAME_MAX_LENGTH = 30;

// \p{L} = any letter (also ą, ż), \p{N} = any digit
const ONLY_ALLOWED_CHARACTERS = /^[\p{L}\p{N} _-]+$/u;
const STARTS_WITH_LETTER_OR_DIGIT = /^[\p{L}\p{N}]/u;
const ENDS_WITH_LETTER_OR_DIGIT = /[\p{L}\p{N}]$/u;

const NicknameSchema = z
  .string()
  .trim()
  .min(NICKNAME_MIN_LENGTH, `Pseudonim musi mieć co najmniej ${NICKNAME_MIN_LENGTH} znaki`)
  .max(NICKNAME_MAX_LENGTH, `Pseudonim może mieć maksymalnie ${NICKNAME_MAX_LENGTH} znaków`)
  .regex(ONLY_ALLOWED_CHARACTERS, 'Pseudonim może zawierać tylko litery, cyfry, spacje, - i _')
  .regex(STARTS_WITH_LETTER_OR_DIGIT, 'Pseudonim musi zaczynać się literą lub cyfrą')
  .regex(ENDS_WITH_LETTER_OR_DIGIT, 'Pseudonim musi kończyć się literą lub cyfrą')
  .refine(
    (nickname) => !nickname.includes('  '),
    'Pseudonim nie może mieć dwóch spacji obok siebie'
  );

export { NicknameSchema, NICKNAME_MIN_LENGTH, NICKNAME_MAX_LENGTH };
