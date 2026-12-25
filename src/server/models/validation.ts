export const ALLOWED_SEVERITIES = new Set(['Low', 'Medium', 'High']);
export const ALLOWED_STATUSES = new Set([
  'Pending',
  'Confirmed',
  'Resolved',
  'Rejected',
]);
export const MAX_CATEGORY_INDEX = 7;

export function asTrimmedString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export function isValidCoordinate(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 100;
}

export function isSafeHttpUrl(rawUrl: unknown): rawUrl is string {
  if (typeof rawUrl !== 'string') return false;
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function sanitizeEvidenceList(
  raw: unknown,
): { url: string; type: string }[] {
  if (!Array.isArray(raw)) return [];
  const clean: { url: string; type: string }[] = [];
  for (const item of raw.slice(0, 6)) {
    if (!item || typeof item !== 'object') continue;
    const record = item as Record<string, unknown>;
    if (!isSafeHttpUrl(record['url'])) continue;
    const type =
      typeof record['type'] === 'string' && record['type'].startsWith('video/')
        ? 'video/mp4'
        : 'image/jpeg';
    clean.push({ url: record['url'], type });
  }
  return clean;
}
