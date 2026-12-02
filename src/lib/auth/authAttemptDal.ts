import { db } from '@/prisma/db';
import { LoginAttempt } from '@/prisma/generated/client';
import { cache } from 'react';
import 'server-only';
import { getCurrentUser } from './session';

export const getAuthAttemptsForUser = cache(
  async (): Promise<LoginAttempt[]> => {
    const currentUser = await getCurrentUser();
    if (!currentUser) return [];

    try {
      return await db.orm.public.LoginAttempt.where({ userId: currentUser.id })
        .orderBy((i) => i.timestamp.desc())
        .all();
    } catch (error) {
      console.warn('[LoginAttemptDAL] Failed to retrieve attempts:', error);
      return [];
    }
  }
);
