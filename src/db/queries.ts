import { and, desc, eq, sql } from 'drizzle-orm';
import { db } from './index.ts';
import {
  hazardComments,
  hazardConfirmations,
  hazards,
  savedPlaces,
  userPreferences,
  users,
} from './schema.ts';

function wrapDbError(context: string, error: unknown): never {
  console.error(`${context}:`, error);
  const wrapped = new Error(
    'Database operation failed. Please try again later.',
  ) as Error & { cause?: unknown };
  wrapped.cause = error;
  throw wrapped;
}

export async function getOrCreateUser(
  uid: string,
  email: string,
  displayName?: string,
) {
  try {
    const safeEmail = email.trim() || `${uid}@users.local`;
    const safeName =
      displayName?.trim() || safeEmail.split('@')[0] || 'Community member';
    const [user] = await db
      .insert(users)
      .values({ uid, email: safeEmail, displayName: safeName })
      .onConflictDoUpdate({
        target: users.uid,
        set: { email: safeEmail, updatedAt: new Date() },
      })
      .returning();
    return user;
  } catch (error) {
    wrapDbError('Database user upsert failed', error);
  }
}

export async function updateUserProfile(
  userId: number,
  data: { displayName: string; email: string; location: string },
) {
  try {
    const [updated] = await db
      .update(users)
      .set({
        displayName: data.displayName,
        email: data.email,
        location: data.location,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId))
      .returning();
    return updated;
  } catch (error) {
    wrapDbError('Database profile update failed', error);
  }
}

export async function getOrCreatePreferences(userId: number) {
  try {
    const [existing] = await db
      .select()
      .from(userPreferences)
      .where(eq(userPreferences.userId, userId))
      .limit(1);
    if (existing) return existing;

    const [created] = await db
      .insert(userPreferences)
      .values({ userId })
      .onConflictDoUpdate({
        target: userPreferences.userId,
        set: { updatedAt: new Date() },
      })
      .returning();
    return created;
  } catch (error) {
    wrapDbError('Database preferences fetch failed', error);
  }
}

export async function updatePreferences(
  userId: number,
  prefs: {
    notifyNearby: boolean;
    notifyRoutes: boolean;
    notifyCommunity: boolean;
  },
) {
  try {
    const [updated] = await db
      .insert(userPreferences)
      .values({ userId, ...prefs })
      .onConflictDoUpdate({
        target: userPreferences.userId,
        set: { ...prefs, updatedAt: new Date() },
      })
      .returning();
    return updated;
  } catch (error) {
    wrapDbError('Database preferences update failed', error);
  }
}

export async function listHazards() {
  try {
    return await db.select().from(hazards).orderBy(desc(hazards.createdAt));
  } catch (error) {
    wrapDbError('Database hazards list failed', error);
  }
}

export async function getHazardByCode(code: string) {
  try {
    const [row] = await db
      .select()
      .from(hazards)
      .where(eq(hazards.code, code))
      .limit(1);
    return row ?? null;
  } catch (error) {
    wrapDbError('Database hazard lookup failed', error);
  }
}

export async function createHazardRecord(input: {
  code: string;
  title: string;
  location: string;
  category: number;
  distance: string;
  severity: string;
  x: number;
  y: number;
  description: string;
  notes: string;
  observedAt: string;
  accessible: string;
  evidenceJson: string;
  reporterId: number;
}) {
  try {
    const [created] = await db
      .insert(hazards)
      .values({ ...input, confirmations: 0, status: 'Pending' })
      .returning();
    return created;
  } catch (error) {
    wrapDbError('Database hazard insert failed', error);
  }
}

export async function confirmHazardRecord(hazardId: number, userId: number) {
  try {
    return await db.transaction(async (tx) => {
      const inserted = await tx
        .insert(hazardConfirmations)
        .values({ hazardId, userId })
        .onConflictDoNothing()
        .returning();

      if (inserted.length === 0) {
        const [current] = await tx
          .select()
          .from(hazards)
          .where(eq(hazards.id, hazardId))
          .limit(1);
        return { alreadyConfirmed: true, hazard: current ?? null };
      }

      const [updated] = await tx
        .update(hazards)
        .set({
          confirmations: sql`${hazards.confirmations} + 1`,
          status: sql`CASE WHEN ${hazards.status} = 'Pending' THEN 'Confirmed' ELSE ${hazards.status} END`,
          updatedAt: new Date(),
        })
        .where(eq(hazards.id, hazardId))
        .returning();

      return { alreadyConfirmed: false, hazard: updated ?? null };
    });
  } catch (error) {
    wrapDbError('Database hazard confirmation failed', error);
  }
}

export async function updateHazardStatusRecord(
  hazardId: number,
  status: string,
) {
  try {
    const [updated] = await db
      .update(hazards)
      .set({ status, updatedAt: new Date() })
      .where(eq(hazards.id, hazardId))
      .returning();
    return updated ?? null;
  } catch (error) {
    wrapDbError('Database hazard status update failed', error);
  }
}

export async function listCommentsForHazard(hazardId: number) {
  try {
    return await db
      .select()
      .from(hazardComments)
      .where(eq(hazardComments.hazardId, hazardId))
      .orderBy(hazardComments.createdAt);
  } catch (error) {
    wrapDbError('Database comments fetch failed', error);
  }
}

export async function createCommentRecord(input: {
  hazardId: number;
  userId: number;
  authorName: string;
  content: string;
}) {
  try {
    const [created] = await db
      .insert(hazardComments)
      .values(input)
      .returning();
    return created;
  } catch (error) {
    wrapDbError('Database comment insert failed', error);
  }
}

export async function listSavedPlaces(userId: number) {
  try {
    return await db
      .select()
      .from(savedPlaces)
      .where(eq(savedPlaces.userId, userId))
      .orderBy(desc(savedPlaces.createdAt));
  } catch (error) {
    wrapDbError('Database saved places fetch failed', error);
  }
}

export async function createSavedPlace(
  userId: number,
  name: string,
  address: string,
) {
  try {
    const [created] = await db
      .insert(savedPlaces)
      .values({ userId, name, address })
      .returning();
    return created;
  } catch (error) {
    wrapDbError('Database saved place insert failed', error);
  }
}

export async function deleteSavedPlace(userId: number, placeId: number) {
  try {
    const [deleted] = await db
      .delete(savedPlaces)
      .where(and(eq(savedPlaces.id, placeId), eq(savedPlaces.userId, userId)))
      .returning();
    return deleted ?? null;
  } catch (error) {
    wrapDbError('Database saved place delete failed', error);
  }
}
