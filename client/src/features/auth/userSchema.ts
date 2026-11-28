import { z } from 'zod';

const UserSchema = z.object({
  nickname: z.string().nullable(), // null until user picks nickname in "Utwórz konto"
  isUsosVerified: z.boolean(), // "USOS zweryfikowano" tag on account page
  profileSlug: z.string().nullable(), // for link to public profile: /profiles/$slug
});

type User = z.infer<typeof UserSchema>;

export type { User };
export { UserSchema };
