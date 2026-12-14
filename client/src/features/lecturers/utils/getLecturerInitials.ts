const ACADEMIC_TITLES = new Set([
  'prof',
  'dr',
  'hab',
  'inż',
  'mgr',
  'lic',
  'doc',
  'lek',
  'arch',
  'nadzw',
  'zw',
  'phd',
  'msc',
  'bsc',
  'eng',
]);

function normalizeToken(token: string): string {
  return token.replace(/[.,]/g, '').toLocaleLowerCase('pl');
}

export function stripAcademicTitles(fullName: string): string[] {
  const withoutUniversityTitle = fullName.replace(/,?\s*\bprof\.?\s+(?:pp|put)\b/gi, ' ');

  return withoutUniversityTitle
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .filter((token) => !ACADEMIC_TITLES.has(normalizeToken(token)))
    .map((token) => token.replace(/^[,.-]+|[,.-]+$/g, ''))
    .filter(Boolean);
}

export function getLecturerInitials(fullName: string): string {
  const nameParts = stripAcademicTitles(fullName);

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
