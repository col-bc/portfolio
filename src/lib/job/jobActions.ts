'use server';

import { Models } from '@/prisma/contract';
import { db } from '@/prisma/db';
import { ActionState } from '@/types';
import 'server-only';
import { getCurrentUser } from '../auth/session';
import { saveJobImage } from '../util/fileSystemService';

/**
 * Deletes a job by its unique ID.
 * @param jobId the unique ID of the job to delete
 * @returns {Promise<ActionState<void>>} the result of the delete action
 */
export async function deleteJob(jobId: string): Promise<ActionState<void>> {
  const userStatus = await getCurrentUser();
  if (!userStatus) {
    return {
      success: false,
      error: 'User not authenticated.',
      type: 'UNAUTHORIZED',
    };
  }

  try {
    const deletedJob = await db.orm.public.Job.where({ id: jobId });
    if (!deletedJob) {
      return {
        success: false,
        error: 'Failed to delete job.',
        type: 'NOT_FOUND',
      };
    }
    await deletedJob.delete();
    return {
      success: true,
      data: undefined,
    };
  } catch (error) {
    console.warn('Error deleting job:', error);
    return {
      success: false,
      error: 'Failed to delete job.',
      type: 'SERVER_ERROR',
    };
  }
}

/**
 * Creates a new job with the provided form data.
 * @param formData the form data containing job details
 * @returns {Promise<ActionState<Models.public_Job>>} the result of the create action
 */
export async function createJob(
  formData: FormData
): Promise<ActionState<Models.public_Job>> {
  const userStatus = await getCurrentUser();
  if (!userStatus) {
    return {
      success: false,
      error: 'User not authenticated.',
      type: 'UNAUTHORIZED',
    };
  }

  const title = formData.get('title') as string;
  const company = formData.get('company') as string;
  const location = formData.get('location') as string;
  const description = formData.get('description') as string;
  const startDate = formData.get('startDate') as string;
  const endDate = formData.get('endDate') as string;
  const isCurrentRole = formData.get('isCurrentRole') === 'on';
  const skills = formData.get('skills') as string;

  const file = formData.get('file') as File | null;

  const jobData = {
    title,
    company,
    location,
    description,
    imageAlt: `${title} at ${company}`,
    startDate: new Date(startDate),
    endDate: endDate ? new Date(endDate) : null,
    isCurrent: isCurrentRole,
    skills,
    visible: true,
  };

  try {
    const newJob = await db.orm.public.Job.create({
      ...jobData,
      imageUrl: file ? await saveJobImage(file) : null,
    });

    return {
      success: true,
      data: newJob,
    };
  } catch (error) {
    console.warn('Error creating job:', error);
    return {
      success: false,
      error: 'Failed to create job.',
      type: 'SERVER_ERROR',
    };
  }
}

/**
 * Updates an existing job with the provided form data.
 * @param jobId the unique ID of the job to update
 * @param formData the form data containing updated job details
 * @returns {Promise<ActionState<Models.public_Job>>} the result of the update action
 */
export async function updateJob(
  jobId: string,
  formData: FormData
): Promise<ActionState<Models.public_Job>> {
  const userStatus = await getCurrentUser();
  if (!userStatus) {
    return {
      success: false,
      error: 'User not authenticated.',
      type: 'UNAUTHORIZED',
    };
  }

  const title = formData.get('title') as string;
  const company = formData.get('company') as string;
  const location = formData.get('location') as string;
  const description = formData.get('description') as string;
  const startDate = formData.get('startDate') as string;
  const endDate = formData.get('endDate') as string;
  const isCurrentRole = formData.get('isCurrentRole') === 'on';
  const skills = formData.get('skills') as string;
  const visible = formData.get('visible') === 'on';

  const file = formData.get('file') as File | null;

  const jobData: Partial<Models.public_Job> = {
    title,
    company,
    location,
    description,
    imageAlt: `${title} at ${company}`,
    startDate: new Date(startDate),
    endDate: endDate ? new Date(endDate) : null,
    isCurrent: isCurrentRole,
    skills,
    visible,
  };
  try {
    if (jobData.imageUrl) {
      delete jobData.imageUrl;
    }
    let filePath: string | null = null;
    if (file) {
      filePath = await saveJobImage(file);
      jobData.imageUrl = filePath;
    }

    await db.orm.public.Job.where({ id: jobId }).update({
      ...jobData,
    });

    const refreshedJob = await db.orm.public.Job.where({
      id: jobId,
    }).firstOrThrow();

    return {
      success: true,
      data: refreshedJob,
    };
  } catch (error) {
    console.warn('Error updating job:', error);
    return {
      success: false,
      error: 'Failed to update job.',
      type: 'SERVER_ERROR',
    };
  }
}
