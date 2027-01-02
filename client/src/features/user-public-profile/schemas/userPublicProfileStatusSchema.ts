import { z } from 'zod';
import { UserPublicSchema } from './userPublicProfileSchema';

const UserPublicProfileStatusPropsSchema = UserPublicSchema.pick({
  joinedAt: true,
  userStatus: true,
}).partial();
type UserPublicProfileStatusProps = z.infer<typeof UserPublicProfileStatusPropsSchema>;

export { UserPublicProfileStatusPropsSchema };
export type { UserPublicProfileStatusProps };
