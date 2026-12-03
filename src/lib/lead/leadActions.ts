'use server';

import { Models } from '@/prisma/contract';
import { db } from '@/prisma/db';
import { ActionState } from '@/types';
import { getCurrentUser } from '../auth/session';
import { verifyTurnstileToken } from '../util/tokens';

/**
 * Creates a new lead in the database after verifying the Turnstile token.
 * @param data the lead data to create
 * @param tsToken the Turnstile token for verification
 * @returns {Promise<ActionState<Models.public_Lead>>} the result of the create operation
 */
export async function createLead(
  data: Omit<Models.public_Lead, 'id' | 'createdAt' | 'updatedAt'>,
  tsToken: string
): Promise<ActionState<Models.public_Lead>> {
  const status = await verifyTurnstileToken(tsToken);
  if (!status) {
    return {
      success: false,
      error: 'Turnstile verification failed',
      type: 'VALIDATION',
    };
  }
  try {
    const lead = await db.orm.public.Lead.create({
      name: data.name,
      email: data.email,
      phone: data.phone,
      company: data.company || null,
      subject: data.subject,
      message: data.message,
    });
    return { success: true, data: lead };
  } catch (error) {
    console.warn('Error creating lead:', error);
    return {
      success: false,
      error: 'Failed to create lead',
      type: 'SERVER_ERROR',
    };
  }
}

/**
 * Deletes the specified lead from the database.
 * @param leadId the unique ID of the lead to delete
 * @returns {Promise<ActionState<null>>} the result of the delete operation
 */
export async function deleteLead(leadId: string): Promise<ActionState<null>> {
  const userStatus = await getCurrentUser();
  if (!userStatus) {
    return {
      success: false,
      error: 'User not authenticated.',
      type: 'UNAUTHORIZED',
    };
  }
  try {
    await db.orm.public.Lead.where({ id: leadId }).delete();

    return { success: true, data: null };
  } catch (error) {
    console.warn('Error deleting lead:', error);
    return {
      success: false,
      error: 'Failed to delete lead',
      type: 'SERVER_ERROR',
    };
  }
}

/**
 * Updates the specified lead with the provided data.
 * @param leadId the unique ID of the lead to update
 * @param data the data to update for the lead
 * @returns {Promise<ActionState<Models.public_Lead>>} the result of the update operation
 */
export async function updateLead(
  leadId: string,
  data: { status?: string; notes?: string; subject?: string }
): Promise<ActionState<Models.public_Lead>> {
  const userStatus = await getCurrentUser();
  if (!userStatus) {
    return {
      success: false,
      error: 'User not authenticated.',
      type: 'UNAUTHORIZED',
    };
  }
  try {
    await db.orm.public.Lead.where({ id: leadId }).update({
      status: data.status ?? undefined,
      notes: data.notes ?? undefined,
      subject: data.subject ?? undefined,
    });

    const updatedLead = await db.orm.public.Lead.where({
      id: leadId,
    }).firstOrThrow();

    return { success: true, data: updatedLead };
  } catch (error) {
    console.warn('Error updating lead:', error);
    return {
      success: false,
      error: 'Failed to update lead',
      type: 'SERVER_ERROR',
    };
  }
}
