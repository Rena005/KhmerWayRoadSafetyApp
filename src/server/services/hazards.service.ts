import crypto from 'node:crypto';
import type { hazards, hazardComments } from '../../db/schema.ts';

type HazardRow = typeof hazards.$inferSelect;
type CommentRow = typeof hazardComments.$inferSelect;

export interface HazardDto {
  id: string;
  title: string;
  location: string;
  category: number;
  distance: string;
  time: string;
  severity: string;
  confirmations: number;
  status: string;
  x: number;
  y: number;
  own?: boolean;
  description?: string;
  notes?: string;
  observedAt?: string;
  accessible?: string;
  evidence?: { url: string; type: string }[];
}

export interface CommentDto {
  id: number;
  authorName: string;
  content: string;
  createdAt: string;
}

function formatRelativeTime(createdAt: Date): string {
  const diffMs = Math.max(0, Date.now() - createdAt.getTime());
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`;
  const days = Math.floor(hours / 24);
  return `${days} day${days === 1 ? '' : 's'} ago`;
}

function parseEvidence(raw: string): { url: string; type: string }[] {
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is { url: string; type: string } =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof item.url === 'string' &&
        (item.url.startsWith('https://') || item.url.startsWith('http://')) &&
        typeof item.type === 'string',
    );
  } catch {
    return [];
  }
}

export function toHazardDto(
  row: HazardRow,
  currentUserId?: number,
): HazardDto {
  return {
    id: row.code,
    title: row.title,
    location: row.location,
    category: row.category,
    distance: row.distance,
    time: formatRelativeTime(row.createdAt),
    severity: row.severity,
    confirmations: row.confirmations,
    status: row.status,
    x: row.x,
    y: row.y,
    own: currentUserId !== undefined && row.reporterId === currentUserId,
    description: row.description,
    notes: row.notes,
    observedAt: row.observedAt,
    accessible: row.accessible,
    evidence: parseEvidence(row.evidenceJson),
  };
}

export function toCommentDto(row: CommentRow): CommentDto {
  return {
    id: row.id,
    authorName: row.authorName,
    content: row.content,
    createdAt: formatRelativeTime(row.createdAt),
  };
}

export function generateHazardCode(): string {
  const num = crypto.randomInt(2100, 99999);
  return `KW-${num}`;
}
