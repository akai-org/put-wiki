/**
 * First letters of the first and the last part of a nickname (split by spaces, `_` and `-`),
 * or the first two letters when it has a single part. Letter case is kept.
 */
export function getNicknameInitials(nickname: string): string {
  const parts = nickname.split(/[\s_-]+/).filter(Boolean);

  if (parts.length === 0) {
    return '';
  }

  if (parts.length === 1) {
    return Array.from(parts[0]).slice(0, 2).join('');
  }

  return [parts[0], parts[parts.length - 1]].map((part) => Array.from(part)[0]).join('');
}
