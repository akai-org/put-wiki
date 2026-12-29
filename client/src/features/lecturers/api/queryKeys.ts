export const lecturerQueryKeys = {
  all: ['lecturers'] as const,
  bySlug: (slug: string) => [...lecturerQueryKeys.all, slug] as const,
  courses: (slug: string) => [...lecturerQueryKeys.bySlug(slug), 'courses'] as const,
};
