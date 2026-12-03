'use server';
import { Models } from '@/prisma/contract';
import { db } from '@/prisma/db';
import { ActionState } from '@/types';
import argon2 from 'argon2';
import crypto from 'crypto';
import { getCurrentUser } from '../auth/session';

/**
 * Creates a new API key for the current user
 * @param data an object containing the name of the API Key
 * @returns {ActionState<{secret: string; object: Omit<Models.public_APIKey, 'apirequests' | 'user'>}>} an promise that resolves to the api key secret and the serialized model
 */
export async function createApiKey(data: { name: string }): Promise<
  ActionState<{
    secret: string;
    object: Omit<Models.public_APIKey, 'apirequests' | 'user'>;
  }>
> {
  const user = await getCurrentUser();
  if (!user) {
    return {
      success: false,
      error: 'User is not authenticated',
      type: 'UNAUTHORIZED',
    };
  }
  const key = crypto.randomBytes(32).toString('hex');
  const keyHash = await argon2.hash(key);
  const keyHint = key.slice(0, 4);

  const apiKey = await db.orm.public.APIKey.create({
    name: data.name,
    keyHash,
    keyHint,
    enabled: true,
    userId: user.id,
  });

  if (!apiKey) {
    return {
      success: false,
      type: 'SERVER_ERROR',
      error: 'Failed to update API Key',
    };
  }

  return { success: true, data: { secret: key, object: apiKey } };
}

/**
 * Disables or enables an API key for the current user
 * @param keyId the API key's oid
 * @param data an object containing the enabled status of the API key
 * @returns {Promise<ActionState<Omit<Models.public_APIKey, 'apirequests' | 'user'>>>} an promise that resolves to the serialized model of the API key
 */
export async function disableApiKey(
  keyId: string,
  data: { enabled?: boolean }
): Promise<ActionState<Omit<Models.public_APIKey, 'apirequests' | 'user'>>> {
  const user = await getCurrentUser();
  if (!user) {
    return {
      success: false,
      error: 'User is not authenticated',
      type: 'UNAUTHORIZED',
    };
  }

  const apiKey = await db.orm.public.APIKey.where({
    id: keyId,
    userId: user.id,
  }).update({
    enabled: data.enabled ?? false,
  });

  if (!apiKey) {
    return {
      success: false,
      error: 'API key not found',
      type: 'SERVER_ERROR',
    };
  }

  return {
    success: true,
    data: apiKey,
  };
}

/**
 * Deletes an API key for the current user
 * @param keyId the API key's id
 * @returns {Promise<ActionState<null>>} a promise that resolves to null if the deletion was successful
 */
export async function deleteApiKey(keyId: string): Promise<ActionState<null>> {
  const user = await getCurrentUser();
  if (!user) {
    return {
      success: false,
      error: 'User is not authenticated',
      type: 'UNAUTHORIZED',
    };
  }
  try {
    await db.orm.public.APIKey.where({
      id: keyId,
      userId: user.id,
    }).delete();

    return { success: true, data: null };
  } catch (error) {
    return {
      success: false,
      error: (error as Error).message,
      type: 'SERVER_ERROR',
    };
  }
}
