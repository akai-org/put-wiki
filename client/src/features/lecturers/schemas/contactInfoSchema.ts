import { z } from 'zod';

export const contactInfoSchema = z.object({
  place: z.string().nullable(),
  officeHours: z.string().nullable(),
  email: z.email().nullable(),
  staffDirectoryUrl: z.httpUrl(),
});

export type ContactInfo = z.infer<typeof contactInfoSchema>;
