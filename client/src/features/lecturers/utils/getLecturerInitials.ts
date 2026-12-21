export function getLecturerInitials(name: string): string {
  const nameParts = name.trim().split(/\s+/).filter(Boolean);

  if (nameParts.length === 0) {
    return '';
  }

  if (nameParts.length === 1) {
    return Array.from(nameParts[0])[0]?.toLocaleUpperCase('pl') ?? '';
  }

  const firstInitial = Array.from(nameParts[0])[0] ?? '';
  const lastInitial = Array.from(nameParts[nameParts.length - 1])[0] ?? '';

  return `${firstInitial}${lastInitial}`.toLocaleUpperCase('pl');
}
