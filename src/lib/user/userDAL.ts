import { db } from '@/prisma/db';
import { User } from '@/prisma/generated/client';
import { cache } from 'react';
import 'server-only';

/** Retrieves a user by their unique ID
 * @param userId the unique ID of the user to retrieve
 * @returns {Promise<User | null>} the user if found, otherwise null
 */
export const getUser = cache(async (userId: string) => {
  const user = await db.orm.public.User.where({ id: userId }).firstOrThrow();
  return user;
});

/** Retrieves a user by their username
 * @param username the username of the user to retrieve
 * @returns {Promise<User | null>} the user if found, otherwise null
 */
export const getUserByUsername = cache(async (username: string) => {
  const user = await db.orm.public.User.where({ username }).firstOrThrow();
  return user;
});

/** Retrieves all users
 * @returns {Promise<User[]>} an array of all users
 */
export const listUsers = cache(async (): Promise<User[]> => {
  const users = await db.orm.public.User.all();
  return users;
});
