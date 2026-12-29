import { z } from 'zod';

export const CLASS_TYPES = ['wyklad', 'cwiczenia', 'laboratorium', 'projekt'] as const;

export const classTypeSchema = z.enum(CLASS_TYPES);

export type ClassType = z.infer<typeof classTypeSchema>;

export const CLASS_TYPE_LABELS: Record<ClassType, string> = {
  wyklad: 'Wykład',
  cwiczenia: 'Ćwiczenia',
  laboratorium: 'Laboratoria',
  projekt: 'Projekt',
};
