/** Academic title followed by the first and last name; the title may be empty. */
export function getLecturerFullName({ title, name }: { title: string; name: string }): string {
  return [title, name].filter(Boolean).join(' ');
}
