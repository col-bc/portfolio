import { db } from '@/prisma/db';
import argon2 from 'argon2';
import { cache } from 'react';
import 'server-only';

export const getApiKeys = cache(async (userId: string) => {
  const keys = await db.orm.public.APIKey.where({
    userId: userId,
  })
    .include('apirequests')
    .include('user')
    .all();
  return keys;
});

export const getUserIdByApiKey = cache(
  async (key: string): Promise<string | null> => {
    const apiKey = await db.orm.public.APIKey.where({
      keyHash: await argon2.hash(key),
    }).first();
    return apiKey ? apiKey.userId : null;
  }
);
