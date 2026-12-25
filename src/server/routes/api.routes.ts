import { Router } from 'express';
import { optionalAuth, requireAuth } from '../../middleware/auth.ts';
import {
  confirmHazardHandler,
  createCommentHandler,
  createHazardHandler,
  getCommentsHandler,
  getHazardsHandler,
  updateHazardStatusHandler,
} from '../controllers/hazards.controller.ts';
import {
  createSavedPlaceHandler,
  deleteSavedPlaceHandler,
  getMeHandler,
  getSavedPlacesHandler,
  updateMeHandler,
  updatePreferencesHandler,
} from '../controllers/users.controller.ts';

export const apiRouter = Router();

apiRouter.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// Hazards (public reads, verified writes)
apiRouter.get('/hazards', optionalAuth, getHazardsHandler);
apiRouter.post('/hazards', requireAuth, createHazardHandler);
apiRouter.post('/hazards/:id/confirm', requireAuth, confirmHazardHandler);
apiRouter.patch('/hazards/:id/status', requireAuth, updateHazardStatusHandler);
apiRouter.get('/hazards/:id/comments', getCommentsHandler);
apiRouter.post('/hazards/:id/comments', requireAuth, createCommentHandler);

// Authenticated user profile, notification preferences & saved places
apiRouter.get('/me', requireAuth, getMeHandler);
apiRouter.put('/me', requireAuth, updateMeHandler);
apiRouter.put('/me/preferences', requireAuth, updatePreferencesHandler);
apiRouter.get('/saved-places', requireAuth, getSavedPlacesHandler);
apiRouter.post('/saved-places', requireAuth, createSavedPlaceHandler);
apiRouter.delete('/saved-places/:id', requireAuth, deleteSavedPlaceHandler);
