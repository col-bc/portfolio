'use server';

import { db } from '@/prisma/db';
import { ActionState } from '@/types';
import { revalidatePath } from 'next/cache';
import { getCurrentUser } from '../auth/session';
import { saveProjectImage } from '../util/fileSystemService';
import { getProject } from './projectDAL';

export interface CreateProjectDTO {
  title: string;
  description: string;
  tags: string;
  visible?: boolean;
  featured?: boolean;
  link?: string | null;
  repository?: string | null;
}

export interface CreateProjectImageDTO {
  url: string;
  altText: string;
}

export async function createProject(formData: FormData) {
  const userStatus = await getCurrentUser();
  if (!userStatus) {
    return {
      success: false,
      error: 'User not authenticated.',
      type: 'UNAUTHORIZED',
    };
  }
  try {
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const tags = formData.get('tags') as string;
    const visible = formData.get('visible') === 'true';
    const featured = formData.get('featured') === 'true';
    const link = formData.get('link') as string;
    const repository = formData.get('repository') as string;
    const imageFiles = formData.getAll('images') as File[];

    const validFiles = imageFiles.filter(
      (file) => file.size > 0 && file.name !== 'undefined'
    );

    const projectImagesDTO = [];
    for (const file of validFiles) {
      const savedUrl = await saveProjectImage(file);

      projectImagesDTO.push({
        url: savedUrl,
        altText: `${title} screenshot`,
      });
    }
    const project = await db.orm.public.Project.create({
      title,
      description,
      tags,
      visible,
      featured,
      link,
      repository,
    });

    if (projectImagesDTO.length > 0) {
      await db.orm.public.ProjectImage.createAll(
        projectImagesDTO.map((image) => ({
          ...image,
          projectId: project.id,
        }))
      );
    }

    const refreshedProject = await getProject(project.id);

    return { success: true, data: refreshedProject };
  } catch (error) {
    console.warn('Failed to create project:', error);
    return { success: false, error: 'Failed to process project and images.' };
  }
}

export interface UpdateProjectDTO {
  title: string;
  description: string;
  tags: string;
  visible: boolean;
  featured: boolean;
  link?: string | null;
  repository?: string | null;
}

export async function updateProject(formData: FormData) {
  const userStatus = await getCurrentUser();
  if (!userStatus) {
    return {
      success: false,
      error: 'User not authenticated.',
      type: 'UNAUTHORIZED',
    };
  }
  try {
    const id = formData.get('id') as string;
    if (!id) {
      return { success: false, error: 'Project ID is missing.' };
    }

    // Extract text fields
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const tags = formData.get('tags') as string;
    const link = formData.get('link') as string;
    const repository = formData.get('repository') as string;
    const visible = formData.get('visible') === 'true';
    const featured = formData.get('featured') === 'true';
    const imagesToDelete = formData.getAll('imagesToDelete') as string[];
    const imageFiles = formData.getAll('images') as File[];

    // Filter out invalid files (size 0 or name 'undefined')
    const validFiles = imageFiles.filter(
      (file) => file.size > 0 && file.name !== 'undefined'
    );

    // Delete images marked for deletion
    for (const url of imagesToDelete) {
      await db.orm.public.ProjectImage.where({ url }).delete();
    }

    const newImagesDTO: CreateProjectImageDTO[] = [];
    for (const file of validFiles) {
      const savedUrl = await saveProjectImage(file);
      newImagesDTO.push({
        url: savedUrl,
        altText: `${title} screenshot`,
      });
    }

    const projectDTO: UpdateProjectDTO = {
      title,
      description,
      tags,
      visible,
      featured,
      link: link || null,
      repository: repository || null,
    };

    await db.orm.public.Project.where({ id }).update({
      ...projectDTO,
    });

    for (const imageDTO of newImagesDTO) {
      await db.orm.public.ProjectImage.create({
        ...imageDTO,
        projectId: id,
      });
    }

    const refreshedProject = await getProject(id);

    revalidatePath('/auth/manage/projects');
    revalidatePath(`/auth/manage/projects/${id}`);
    revalidatePath('/');

    return { success: true, data: refreshedProject };
  } catch (error) {
    console.warn('Failed to update project:', error);
    return {
      success: false,
      error: 'Failed to update the project and images.',
    };
  }
}

export async function deleteProject(
  projectId: string
): Promise<ActionState<null>> {
  const userStatus = await getCurrentUser();
  if (!userStatus) {
    return {
      success: false,
      error: 'User not authenticated.',
      type: 'UNAUTHORIZED',
    };
  }
  try {
    const project = await getProject(projectId);
    if (!project) {
      return {
        success: false,
        error: 'Project not found',
        type: 'NOT_FOUND',
      };
    }

    await db.orm.public.Project.where({ id: projectId }).delete();
    await db.orm.public.ProjectImage.where({ projectId }).delete();

    revalidatePath('/');
    revalidatePath('/auth/manage/projects');
    return { success: true, data: null };
  } catch (error) {
    console.warn('[ProjectActions] Failed to delete project:', error);
    return {
      success: false,
      error: 'Failed to delete project',
      type: 'SERVER_ERROR',
    };
  }
}

export async function deleteProjectImage(
  projectId: string,
  imageId: string
): Promise<ActionState<null>> {
  const userStatus = await getCurrentUser();
  if (!userStatus) {
    return {
      success: false,
      error: 'User not authenticated.',
      type: 'UNAUTHORIZED',
    };
  }
  try {
    const project = await getProject(projectId);
    if (!project) {
      return {
        success: false,
        error: 'Project not found',
        type: 'NOT_FOUND',
      };
    }
    await db.orm.public.ProjectImage.where({ id: imageId }).delete();

    revalidatePath(`/auth/manage/projects/${projectId}`);
    revalidatePath('/auth/manage/projects');
    revalidatePath('/');
    return { success: true, data: null };
  } catch (error) {
    console.warn('[ProjectActions] Failed to delete project image:', error);
    return {
      success: false,
      error: 'Failed to delete project image',
      type: 'SERVER_ERROR',
    };
  }
}
