import { Models } from '@/prisma/contract';
import { db } from '@/prisma/db';
import { cache } from 'react';
import 'server-only';
import { getCurrentUser } from './session';

export const getAuthAttemptsForUser = cache(
  async (): Promise<Models.public_LoginAttempt[] | null> => {
    const currentUser = await getCurrentUser();
    if (!currentUser) return [];

    try {
      const attempts = await db.orm.public.LoginAttempt.where({
        userId: currentUser.id,
      })
        .orderBy((i) => i.timestamp.desc())
        .all();
      if (!attempts) return null;
      return attempts as unknown as Models.public_LoginAttempt[];
    } catch (error) {
      console.warn('[LoginAttemptDAL] Failed to retrieve attempts:', error);
      return [];
    }
  }
);
