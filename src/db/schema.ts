import { relations } from 'drizzle-orm';
import {
  boolean,
  doublePrecision,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  displayName: text('display_name').notNull().default('Community member'),
  location: text('location').notNull().default('Phnom Penh, Cambodia'),
  role: text('role').notNull().default('member'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const hazards = pgTable('hazards', {
  id: serial('id').primaryKey(),
  code: text('code').notNull().unique(),
  title: text('title').notNull(),
  location: text('location').notNull(),
  category: integer('category').notNull(),
  distance: text('distance').notNull().default('Nearby'),
  severity: text('severity').notNull().default('Medium'),
  confirmations: integer('confirmations').notNull().default(0),
  status: text('status').notNull().default('Pending'),
  x: doublePrecision('x').notNull().default(50),
  y: doublePrecision('y').notNull().default(50),
  description: text('description').notNull().default(''),
  notes: text('notes').notNull().default(''),
  observedAt: text('observed_at').notNull().default(''),
  accessible: text('accessible').notNull().default('Yes, with caution'),
  evidenceJson: text('evidence_json').notNull().default('[]'),
  reporterId: integer('reporter_id').references(() => users.id, {
    onDelete: 'set null',
  }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const hazardConfirmations = pgTable(
  'hazard_confirmations',
  {
    id: serial('id').primaryKey(),
    hazardId: integer('hazard_id')
      .references(() => hazards.id, { onDelete: 'cascade' })
      .notNull(),
    userId: integer('user_id')
      .references(() => users.id, { onDelete: 'cascade' })
      .notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex('hazard_confirmations_hazard_user_idx').on(
      table.hazardId,
      table.userId,
    ),
  ],
);

export const hazardComments = pgTable('hazard_comments', {
  id: serial('id').primaryKey(),
  hazardId: integer('hazard_id')
    .references(() => hazards.id, { onDelete: 'cascade' })
    .notNull(),
  userId: integer('user_id').references(() => users.id, {
    onDelete: 'set null',
  }),
  authorName: text('author_name').notNull(),
  content: text('content').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const savedPlaces = pgTable('saved_places', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  name: text('name').notNull(),
  address: text('address').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const userPreferences = pgTable('user_preferences', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull()
    .unique(),
  notifyNearby: boolean('notify_nearby').notNull().default(true),
  notifyRoutes: boolean('notify_routes').notNull().default(true),
  notifyCommunity: boolean('notify_community').notNull().default(true),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const usersRelations = relations(users, ({ many, one }) => ({
  hazards: many(hazards),
  confirmations: many(hazardConfirmations),
  comments: many(hazardComments),
  savedPlaces: many(savedPlaces),
  preferences: one(userPreferences, {
    fields: [users.id],
    references: [userPreferences.userId],
  }),
}));

export const hazardsRelations = relations(hazards, ({ one, many }) => ({
  reporter: one(users, {
    fields: [hazards.reporterId],
    references: [users.id],
  }),
  confirmations: many(hazardConfirmations),
  comments: many(hazardComments),
}));

export const hazardConfirmationsRelations = relations(
  hazardConfirmations,
  ({ one }) => ({
    hazard: one(hazards, {
      fields: [hazardConfirmations.hazardId],
      references: [hazards.id],
    }),
    user: one(users, {
      fields: [hazardConfirmations.userId],
      references: [users.id],
    }),
  }),
);

export const hazardCommentsRelations = relations(hazardComments, ({ one }) => ({
  hazard: one(hazards, {
    fields: [hazardComments.hazardId],
    references: [hazards.id],
  }),
  author: one(users, {
    fields: [hazardComments.userId],
    references: [users.id],
  }),
}));

export const savedPlacesRelations = relations(savedPlaces, ({ one }) => ({
  user: one(users, {
    fields: [savedPlaces.userId],
    references: [users.id],
  }),
}));

export const userPreferencesRelations = relations(
  userPreferences,
  ({ one }) => ({
    user: one(users, {
      fields: [userPreferences.userId],
      references: [users.id],
    }),
  }),
);
