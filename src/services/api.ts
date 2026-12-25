import { auth, authFetch } from '../lib/firebase';

export interface HazardItem {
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

export interface CommentItem {
  id: number;
  authorName: string;
  content: string;
  createdAt: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  location: string;
  role: string;
}

export interface SavedPlaceItem {
  id: number;
  name: string;
  address: string;
}

export interface NotificationPrefs {
  nearby: boolean;
  routes: boolean;
  community: boolean;
}

async function readJson<T>(res: Response): Promise<T> {
  const payload = (await res.json().catch(() => ({}))) as Record<
    string,
    unknown
  >;
  if (!res.ok) {
    const message =
      typeof payload['error'] === 'string'
        ? payload['error']
        : `Request failed (${res.status})`;
    throw new Error(message);
  }
  return payload as T;
}

export async function fetchHazards(): Promise<HazardItem[]> {
  await auth.authStateReady();
  const res = auth.currentUser
    ? await authFetch('/api/hazards')
    : await fetch('/api/hazards');
  const data = await readJson<{ hazards: HazardItem[] }>(res);
  return data.hazards;
}

export async function createHazard(input: {
  title: string;
  location: string;
  category: number;
  severity: string;
  x: number;
  y: number;
  description: string;
  notes: string;
  observedAt: string;
  accessible: string;
  evidence?: { url: string; type: string }[];
}): Promise<HazardItem> {
  const res = await authFetch('/api/hazards', {
    method: 'POST',
    body: JSON.stringify(input),
  });
  const data = await readJson<{ hazard: HazardItem }>(res);
  return data.hazard;
}

export async function confirmHazard(
  code: string,
): Promise<{ alreadyConfirmed: boolean; hazard: HazardItem }> {
  const res = await authFetch(`/api/hazards/${encodeURIComponent(code)}/confirm`, {
    method: 'POST',
  });
  return readJson<{ alreadyConfirmed: boolean; hazard: HazardItem }>(res);
}

export async function updateHazardStatus(
  code: string,
  status: string,
): Promise<HazardItem> {
  const res = await authFetch(`/api/hazards/${encodeURIComponent(code)}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
  const data = await readJson<{ hazard: HazardItem }>(res);
  return data.hazard;
}

export async function fetchComments(code: string): Promise<CommentItem[]> {
  const res = await fetch(`/api/hazards/${encodeURIComponent(code)}/comments`);
  const data = await readJson<{ comments: CommentItem[] }>(res);
  return data.comments;
}

export async function postComment(
  code: string,
  content: string,
): Promise<CommentItem> {
  const res = await authFetch(`/api/hazards/${encodeURIComponent(code)}/comments`, {
    method: 'POST',
    body: JSON.stringify({ content }),
  });
  const data = await readJson<{ comment: CommentItem }>(res);
  return data.comment;
}

export async function fetchMe(): Promise<{
  user: UserProfile;
  preferences: NotificationPrefs;
  savedPlaces: SavedPlaceItem[];
}> {
  const res = await authFetch('/api/me');
  return readJson(res);
}

export async function updateMe(input: {
  displayName: string;
  email: string;
  location: string;
}): Promise<UserProfile> {
  const res = await authFetch('/api/me', {
    method: 'PUT',
    body: JSON.stringify(input),
  });
  const data = await readJson<{ user: UserProfile }>(res);
  return data.user;
}

export async function updateNotificationPrefs(
  prefs: NotificationPrefs,
): Promise<NotificationPrefs> {
  const res = await authFetch('/api/me/preferences', {
    method: 'PUT',
    body: JSON.stringify(prefs),
  });
  const data = await readJson<{ preferences: NotificationPrefs }>(res);
  return data.preferences;
}

export async function addSavedPlace(
  name: string,
  address: string,
): Promise<SavedPlaceItem> {
  const res = await authFetch('/api/saved-places', {
    method: 'POST',
    body: JSON.stringify({ name, address }),
  });
  const data = await readJson<{ place: SavedPlaceItem }>(res);
  return data.place;
}

export async function removeSavedPlace(id: number): Promise<number> {
  const res = await authFetch(`/api/saved-places/${id}`, {
    method: 'DELETE',
  });
  const data = await readJson<{ deletedId: number }>(res);
  return data.deletedId;
}
