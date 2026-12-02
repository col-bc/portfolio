import { db } from '@/prisma/db';
import { cache } from 'react';
import 'server-only';

export const getLeads = cache(async () => {
  const leads = await db.orm.public.Lead.orderBy((lead) =>
    lead.createdAt.desc()
  ).all();
  return leads;
});

export const getLeadById = cache(async (id: string) => {
  const lead = await db.orm.public.Lead.where({ id }).first();
  return lead;
});

export const getLeadsByStatus = cache(async (status: string) => {
  const leads = await db.orm.public.Lead.where({ status })
    .orderBy((lead) => lead.createdAt.desc())
    .all();
  return leads;
});
