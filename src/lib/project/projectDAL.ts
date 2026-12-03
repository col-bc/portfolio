import { Models } from '@/prisma/contract';
import { db } from '@/prisma/db';
import { cache } from 'react';
import 'server-only';

export type ProjectWithImages = {
  id: string;
  featured: unknown;
  images: Models.public_ProjectImage[];
} & Models.public_Project;

export const getProjects = cache(async (): Promise<ProjectWithImages[]> => {
  try {
    const projects = await db.orm.public.Project.include('images').all();

    return projects as ProjectWithImages[];
  } catch (error) {
    console.error('Error fetching projects:', error);
    throw error;
  }
});

export const getProject = cache(
  async (projectId: string): Promise<ProjectWithImages | null> => {
    try {
      const project = await db.orm.public.Project.where({ id: projectId })
        .include('images')
        .firstOrThrow();

      return project as unknown as ProjectWithImages;
    } catch (error) {
      console.error('Error fetching project:', error);
      throw error;
    }
  }
);
