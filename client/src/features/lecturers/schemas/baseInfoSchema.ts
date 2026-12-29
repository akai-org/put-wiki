import { z } from 'zod';

export const baseInfoSchema = z.object({
  /** Academic title, e.g. `dr hab. inż.`. */
  title: z.string(),
  /** First and last name. */
  name: z.string(),
  photoUrl: z.url().nullable(),
  fieldOfStudy: z.string(),
  areas: z.array(z.string()),
});

export type BaseInfo = z.infer<typeof baseInfoSchema>;
