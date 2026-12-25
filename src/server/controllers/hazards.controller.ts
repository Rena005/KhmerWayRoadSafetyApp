import type { Response } from 'express';
import type { AuthRequest } from '../../middleware/auth.ts';
import {
  confirmHazardRecord,
  createCommentRecord,
  createHazardRecord,
  getHazardByCode,
  getOrCreateUser,
  listCommentsForHazard,
  listHazards,
  updateHazardStatusRecord,
} from '../../db/queries.ts';
import { isAdminUser } from '../config/env.ts';
import {
  ALLOWED_SEVERITIES,
  ALLOWED_STATUSES,
  asTrimmedString,
  isValidCoordinate,
  MAX_CATEGORY_INDEX,
  sanitizeEvidenceList,
} from '../models/validation.ts';
import {
  generateHazardCode,
  toCommentDto,
  toHazardDto,
} from '../services/hazards.service.ts';

export async function getHazardsHandler(req: AuthRequest, res: Response) {
  try {
    let currentUserId: number | undefined;
    if (req.user) {
      const user = await getOrCreateUser(
        req.user.uid,
        req.user.email ?? '',
        req.user.name,
      );
      currentUserId = user.id;
    }
    const rows = await listHazards();
    res.json({ hazards: rows.map((row) => toHazardDto(row, currentUserId)) });
  } catch (error) {
    console.error('Failed to list hazards:', error);
    res.status(500).json({ error: 'Unable to load road reports right now.' });
  }
}

export async function createHazardHandler(req: AuthRequest, res: Response) {
  try {
    const user = await getOrCreateUser(
      req.user!.uid,
      req.user!.email ?? '',
      req.user!.name,
    );

    const body = (req.body ?? {}) as Record<string, unknown>;
    const title = asTrimmedString(body['title'], 120);
    const location = asTrimmedString(body['location'], 180);
    const categoryRaw = body['category'];
    const category =
      typeof categoryRaw === 'number' && Number.isInteger(categoryRaw)
        ? categoryRaw
        : -1;
    const severity = asTrimmedString(body['severity'], 16) || 'Medium';
    const x = body['x'];
    const y = body['y'];

    if (!title || !location) {
      res.status(400).json({ error: 'Title and location are required.' });
      return;
    }
    if (category < 0 || category > MAX_CATEGORY_INDEX) {
      res.status(400).json({ error: 'Invalid hazard category.' });
      return;
    }
    if (!ALLOWED_SEVERITIES.has(severity)) {
      res.status(400).json({ error: 'Invalid severity level.' });
      return;
    }
    if (!isValidCoordinate(x) || !isValidCoordinate(y)) {
      res.status(400).json({ error: 'Invalid map coordinates.' });
      return;
    }

    const evidence = sanitizeEvidenceList(body['evidence']);
    const created = await createHazardRecord({
      code: generateHazardCode(),
      title,
      location,
      category,
      distance: asTrimmedString(body['distance'], 40) || 'Nearby',
      severity,
      x,
      y,
      description: asTrimmedString(body['description'], 1000),
      notes: asTrimmedString(body['notes'], 500),
      observedAt: asTrimmedString(body['observedAt'], 40),
      accessible: asTrimmedString(body['accessible'], 60) || 'Yes, with caution',
      evidenceJson: JSON.stringify(evidence),
      reporterId: user.id,
    });

    res.status(201).json({ hazard: toHazardDto(created, user.id) });
  } catch (error) {
    console.error('Failed to create hazard:', error);
    res.status(500).json({ error: 'Unable to submit report right now.' });
  }
}

export async function confirmHazardHandler(req: AuthRequest, res: Response) {
  try {
    const code = asTrimmedString(req.params['id'], 32);
    const hazard = await getHazardByCode(code);
    if (!hazard) {
      res.status(404).json({ error: 'Report not found.' });
      return;
    }

    const user = await getOrCreateUser(
      req.user!.uid,
      req.user!.email ?? '',
      req.user!.name,
    );
    const result = await confirmHazardRecord(hazard.id, user.id);
    if (!result.hazard) {
      res.status(404).json({ error: 'Report not found.' });
      return;
    }

    res.json({
      alreadyConfirmed: result.alreadyConfirmed,
      hazard: toHazardDto(result.hazard, user.id),
    });
  } catch (error) {
    console.error('Failed to confirm hazard:', error);
    res.status(500).json({ error: 'Unable to confirm report right now.' });
  }
}

export async function updateHazardStatusHandler(
  req: AuthRequest,
  res: Response,
) {
  try {
    const code = asTrimmedString(req.params['id'], 32);
    const status = asTrimmedString((req.body ?? {})['status'], 24);
    if (!ALLOWED_STATUSES.has(status)) {
      res.status(400).json({ error: 'Invalid report status.' });
      return;
    }

    const user = await getOrCreateUser(
      req.user!.uid,
      req.user!.email ?? '',
      req.user!.name,
    );

    if (status === 'Rejected' && !isAdminUser(user.role, user.email)) {
      res.status(403).json({ error: 'Admin permission required to reject reports.' });
      return;
    }

    const hazard = await getHazardByCode(code);
    if (!hazard) {
      res.status(404).json({ error: 'Report not found.' });
      return;
    }

    const updated = await updateHazardStatusRecord(hazard.id, status);
    if (!updated) {
      res.status(404).json({ error: 'Report not found.' });
      return;
    }

    res.json({ hazard: toHazardDto(updated, user.id) });
  } catch (error) {
    console.error('Failed to update hazard status:', error);
    res.status(500).json({ error: 'Unable to update report status right now.' });
  }
}

export async function getCommentsHandler(req: AuthRequest, res: Response) {
  try {
    const code = asTrimmedString(req.params['id'], 32);
    const hazard = await getHazardByCode(code);
    if (!hazard) {
      res.status(404).json({ error: 'Report not found.' });
      return;
    }

    const rows = await listCommentsForHazard(hazard.id);
    res.json({ comments: rows.map(toCommentDto) });
  } catch (error) {
    console.error('Failed to load comments:', error);
    res.status(500).json({ error: 'Unable to load comments right now.' });
  }
}

export async function createCommentHandler(req: AuthRequest, res: Response) {
  try {
    const code = asTrimmedString(req.params['id'], 32);
    const content = asTrimmedString((req.body ?? {})['content'], 600);
    if (!content) {
      res.status(400).json({ error: 'Comment content is required.' });
      return;
    }

    const hazard = await getHazardByCode(code);
    if (!hazard) {
      res.status(404).json({ error: 'Report not found.' });
      return;
    }

    const user = await getOrCreateUser(
      req.user!.uid,
      req.user!.email ?? '',
      req.user!.name,
    );
    const created = await createCommentRecord({
      hazardId: hazard.id,
      userId: user.id,
      authorName: user.displayName,
      content,
    });

    res.status(201).json({ comment: toCommentDto(created) });
  } catch (error) {
    console.error('Failed to post comment:', error);
    res.status(500).json({ error: 'Unable to post comment right now.' });
  }
}
