import ProjectForm from '@/components/forms/projectForm';
import { getProject } from '@/lib/project/projectDAL';
import { TbFolderCode } from 'react-icons/tb';

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    console.error('Error fetching project:', slug);
    return (
      <div className="flex w-full flex-col items-center justify-center gap-4 rounded-lg border border-dashed bg-muted p-8 text-center">
        <TbFolderCode className="h-12 w-12 text-muted-foreground" />
        <h2 className="font-heading text-2xl font-black tracking-tight text-balance sm:text-3xl">
          Project not found
        </h2>
        <p className="text-sm text-muted-foreground">
          The project you are looking for does not exist. Please check the URL
          or return to the projects list.
        </p>
      </div>
    );
  } else {
    return (
      <div className="flex w-full flex-col gap-8 md:gap-12 lg:gap-16">
        <div className="flex w-full flex-col justify-between gap-4 md:flex-row md:items-center">
          <h1 className="font-heading text-3xl font-black tracking-tight text-balance sm:text-4xl">
            Manage Projects
          </h1>
        </div>
        <ProjectForm project={project} />
      </div>
    );
  }
}
