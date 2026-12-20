import { z } from 'zod';

const UserPublicSchema = z.object({
  nickname: z.string(),
  joinedAt: z.iso.datetime({ offset: true }),
  userStatus: z.enum(['Aktywny', 'Nieaktywny']),
  opinions: z.number(),
  reactions: z.number(),
  karma: z.number(),
});
export type UserPublic = z.infer<typeof UserPublicSchema>;
export { UserPublicSchema };
