'use server';

import { Models } from '@/prisma/contract';
import { db } from '@/prisma/db';
import { UserAgentInterface } from '@/types';

export async function logAuthAttempt({
  user,
  success,
  ipAddress,
  userAgent,
}: {
  user: Models.public_User;
  success: boolean;
  ipAddress: string;
  userAgent: UserAgentInterface;
}): Promise<void> {
  try {
    await db.orm.public.LoginAttempt.create({
      userId: user.id,
      email: user.username,
      success,
      ipAddress,
      userAgent: JSON.stringify(userAgent),
    });
  } catch (error) {
    console.warn('[LoginAttemptDAL] Failed to log attempt:', error);
  }
}
