import { z } from 'zod';

export const userSchema = z.object({
  nickname: z.string().optional(),
});

export type User = z.infer<typeof userSchema>;
