import { db } from '@/prisma/db';
import { Project, ProjectImage } from '@/prisma/generated/client';
import { cache } from 'react';
import 'server-only';

export interface ProjectWithImages extends Project {
  id: string;
  featured: unknown;
  images: ProjectImage[];
}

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

      return project;
    } catch (error) {
      console.error('Error fetching project:', error);
      throw error;
    }
  }
);
