import type { Response } from 'express';
import type { AuthRequest } from '../../middleware/auth.ts';
import {
  createSavedPlace,
  deleteSavedPlace,
  getOrCreatePreferences,
  getOrCreateUser,
  listSavedPlaces,
  updatePreferences,
  updateUserProfile,
} from '../../db/queries.ts';
import { asTrimmedString } from '../models/validation.ts';

export async function getMeHandler(req: AuthRequest, res: Response) {
  try {
    const user = await getOrCreateUser(
      req.user!.uid,
      req.user!.email ?? '',
      req.user!.name,
    );
    const preferences = await getOrCreatePreferences(user.id);
    const places = await listSavedPlaces(user.id);

    res.json({
      user: {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        location: user.location,
        role: user.role,
      },
      preferences: {
        nearby: preferences.notifyNearby,
        routes: preferences.notifyRoutes,
        community: preferences.notifyCommunity,
      },
      savedPlaces: places.map((p) => ({
        id: p.id,
        name: p.name,
        address: p.address,
      })),
    });
  } catch (error) {
    console.error('Failed to fetch user profile:', error);
    res.status(500).json({ error: 'Unable to load profile right now.' });
  }
}

export async function updateMeHandler(req: AuthRequest, res: Response) {
  try {
    const user = await getOrCreateUser(
      req.user!.uid,
      req.user!.email ?? '',
      req.user!.name,
    );
    const body = (req.body ?? {}) as Record<string, unknown>;
    const displayName = asTrimmedString(body['displayName'], 100);
    const email = asTrimmedString(body['email'], 160);
    const location =
      asTrimmedString(body['location'], 140) || 'Phnom Penh, Cambodia';

    if (!displayName || !email) {
      res.status(400).json({ error: 'Name and email are required.' });
      return;
    }

    const updated = await updateUserProfile(user.id, {
      displayName,
      email,
      location,
    });

    res.json({
      user: {
        uid: updated.uid,
        email: updated.email,
        displayName: updated.displayName,
        location: updated.location,
        role: updated.role,
      },
    });
  } catch (error) {
    console.error('Failed to update profile:', error);
    res.status(500).json({ error: 'Unable to update profile right now.' });
  }
}

export async function updatePreferencesHandler(
  req: AuthRequest,
  res: Response,
) {
  try {
    const user = await getOrCreateUser(
      req.user!.uid,
      req.user!.email ?? '',
      req.user!.name,
    );
    const body = (req.body ?? {}) as Record<string, unknown>;
    const updated = await updatePreferences(user.id, {
      notifyNearby: Boolean(body['nearby']),
      notifyRoutes: Boolean(body['routes']),
      notifyCommunity: Boolean(body['community']),
    });

    res.json({
      preferences: {
        nearby: updated.notifyNearby,
        routes: updated.notifyRoutes,
        community: updated.notifyCommunity,
      },
    });
  } catch (error) {
    console.error('Failed to update preferences:', error);
    res.status(500).json({ error: 'Unable to save preferences right now.' });
  }
}

export async function getSavedPlacesHandler(req: AuthRequest, res: Response) {
  try {
    const user = await getOrCreateUser(
      req.user!.uid,
      req.user!.email ?? '',
      req.user!.name,
    );
    const places = await listSavedPlaces(user.id);
    res.json({
      savedPlaces: places.map((p) => ({
        id: p.id,
        name: p.name,
        address: p.address,
      })),
    });
  } catch (error) {
    console.error('Failed to load saved places:', error);
    res.status(500).json({ error: 'Unable to load saved places right now.' });
  }
}

export async function createSavedPlaceHandler(req: AuthRequest, res: Response) {
  try {
    const user = await getOrCreateUser(
      req.user!.uid,
      req.user!.email ?? '',
      req.user!.name,
    );
    const body = (req.body ?? {}) as Record<string, unknown>;
    const name = asTrimmedString(body['name'], 100);
    const address = asTrimmedString(body['address'], 200);
    if (!name || !address) {
      res.status(400).json({ error: 'Place name and address are required.' });
      return;
    }

    const created = await createSavedPlace(user.id, name, address);
    res.status(201).json({
      place: {
        id: created.id,
        name: created.name,
        address: created.address,
      },
    });
  } catch (error) {
    console.error('Failed to save place:', error);
    res.status(500).json({ error: 'Unable to save place right now.' });
  }
}

export async function deleteSavedPlaceHandler(req: AuthRequest, res: Response) {
  try {
    const user = await getOrCreateUser(
      req.user!.uid,
      req.user!.email ?? '',
      req.user!.name,
    );
    const rawId = Number.parseInt(String(req.params['id'] ?? ''), 10);
    if (!Number.isInteger(rawId) || rawId <= 0) {
      res.status(400).json({ error: 'Invalid place ID.' });
      return;
    }

    const deleted = await deleteSavedPlace(user.id, rawId);
    if (!deleted) {
      res.status(404).json({ error: 'Saved place not found.' });
      return;
    }

    res.json({ deletedId: deleted.id });
  } catch (error) {
    console.error('Failed to delete saved place:', error);
    res.status(500).json({ error: 'Unable to remove saved place right now.' });
  }
}
