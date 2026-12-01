// id is used as anchor in url (/account#profile), so it's in English
const accountSections = [
  { id: 'profile', label: 'Profil i pseudonim' },
  { id: 'appearance', label: 'Wygląd' },
  { id: 'privacy', label: 'Prywatność i RODO' },
  { id: 'account-management', label: 'Zarządzanie kontem' },
] as const;

type AccountSectionId = (typeof accountSections)[number]['id']; // 'profile' | 'appearance' | ...

export type { AccountSectionId };
export { accountSections };
