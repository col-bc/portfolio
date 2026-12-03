import { Models } from '@/prisma/contract';
import { db } from '@/prisma/db';
import { cache } from 'react';
import 'server-only';

/** Retrieves a user by their unique ID
 * @param userId the unique ID of the user to retrieve
 * @returns {Promise<Models.public_User | null>} the user if found, otherwise null
 */
export const getUser = cache(
  async (userId: string): Promise<Models.public_User> => {
    const user = await db.orm.public.User.where({ id: userId }).firstOrThrow();
    return user as Models.public_User;
  }
);

/** Retrieves a user by their username
 * @param username the username of the user to retrieve
 * @returns {Promise<Models.public_User | null>} the user if found, otherwise null
 */
export const getUserByUsername = cache(
  async (username: string): Promise<Models.public_User> => {
    const user = await db.orm.public.User.where({ username }).firstOrThrow();
    return user as Models.public_User;
  }
);

/** Retrieves all users
 * @returns {Promise<Models.public_User[]>} an array of all users
 */
export const listUsers = cache(async (): Promise<Models.public_User[]> => {
  const users = await db.orm.public.User.all();
  return users as Models.public_User[];
});
