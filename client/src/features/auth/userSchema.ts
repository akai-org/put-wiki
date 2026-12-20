import { z } from 'zod';

// backend sends more (joinedAt, userStatus), we use only these
const userSchema = z.object({
  nickname: z.string().nullable(), // null until user picks nickname in "Utwórz konto"
  profileSlug: z.string().nullable(), // for link to public profile: /profiles/$slug
});

type User = z.infer<typeof userSchema>;

export type { User };
export { userSchema };
