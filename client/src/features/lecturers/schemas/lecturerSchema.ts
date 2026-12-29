import { z } from 'zod';
import { baseInfoSchema } from './baseInfoSchema';
import { contactInfoSchema } from './contactInfoSchema';

export const lecturerSchema = z.object({
  id: z.string(),
  slug: z.string(),
  baseInfo: baseInfoSchema,
  contactInfo: contactInfoSchema,
});

export type Lecturer = z.infer<typeof lecturerSchema>;
