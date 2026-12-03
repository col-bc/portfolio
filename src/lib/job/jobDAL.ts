import { Models } from '@/prisma/contract';
import { db } from '@/prisma/db';
import { cache } from 'react';
import 'server-only';

/**
 * Fetches all jobs ordered by their start date in descending order.
 * @returns {Promise<Models.public_Job[]>} a list of jobs
 */
export const getJobs = cache(async (): Promise<Models.public_Job[]> => {
  try {
    const jobs = await db.orm.public.Job.orderBy((job) =>
      job.startDate.desc()
    ).all();

    return jobs;
  } catch (error) {
    console.warn('Error fetching jobs:', error);
    return [] as Models.public_Job[];
  }
});

/**
 * Fetches a job by its unique ID.
 * @param id the unique ID of the job to fetch
 * @returns {Promise<Models.public_Job | null>} the job if found, otherwise null
 */
export const getJobById = cache(
  async (id: string): Promise<Models.public_Job | null> => {
    try {
      const job = await db.orm.public.Job.where({ id }).firstOrThrow();

      return job;
    } catch (error) {
      console.error('Error fetching job by ID:', error);
      return null;
    }
  }
);
