import ProjectCard from '@/components/projectCard';
import { getProjects } from '@/lib/project/projectDAL';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects',
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <section className="flex flex-col gap-16 px-4 py-12 md:gap-20 lg:gap-24">
      <div className="flex flex-col gap-6 md:gap-8">
        <h1 className="font-heading text-4xl font-black tracking-tight text-balance md:text-5xl">
          Projects
        </h1>
        <p className="text-base leading-loose text-pretty text-muted-foreground">
          A collection of my personal and professional projects, showcasing my
          skills and experience in software development. Each project includes a
          brief description, the technologies used, and links to the live demo
          or source code.
        </p>
      </div>

      {projects.map(
        (project, index) =>
          project.visible && (
            <ProjectCard
              key={project.id}
              project={project}
              reverse={index % 2 === 1}
            />
          )
      )}
    </section>
  );
}
