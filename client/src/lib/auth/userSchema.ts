import { z } from 'zod';

const userSchema = z.object({
  nickname: z.string().nullable(),
  profileSlug: z.string().nullable(),
});

type User = z.infer<typeof userSchema>;

export type { User };
export { userSchema };
