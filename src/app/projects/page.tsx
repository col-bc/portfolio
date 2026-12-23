import ProjectCard from '@/components/projectCard';
import { buttonVariants } from '@/components/ui/button';
import { getProjects } from '@/lib/project/projectDAL';
import { cn } from '@/lib/utils';
import { Metadata } from 'next';
import Link from 'next/link';
import { TbMessages } from 'react-icons/tb';

export const metadata: Metadata = {
  title: 'Projects',
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <section className="flex flex-col gap-16 px-4 py-6 sm:py-12 md:gap-20 md:pb-20 lg:gap-24 lg:pb-24">
      <div className="flex flex-col gap-6 md:gap-8">
        <h1 className="font-heading text-3xl font-black tracking-tight text-balance sm:text-4xl">
          Projects
        </h1>
        <div className="flex flex-col gap-4">
          <p className="text-base leading-loose text-pretty text-foreground">
            A collection of my personal and professional projects, showcasing my
            skills and experience in software development. Each project includes
            a brief description, the technologies used, and links to the live
            demo or source code.
          </p>
        </div>
      </div>

      {projects.map(
        (project, index) =>
          project.visible && (
            <ProjectCard
              key={project.id}
              project={project}
              reverse={index % 2 === 1}
              compact
            />
          )
      )}

      <div className="w-full space-y-4 rounded-lg bg-muted p-8 text-center">
        <h3 className="text-lg font-bold">Got an idea for a project?</h3>
        <p className="mx-auto max-w-xl text-base text-muted-foreground">
          If you have an idea for a project or want to collaborate, feel free to
          reach out. I&apos;m always open to new opportunities and exciting
          challenges. Contact me to discuss your ideas and potential
          collaborations.
        </p>
        <Link
          href="/contact"
          className={cn(
            buttonVariants({
              className: 'px-6',
              size: 'lg',
              variant: 'outline',
            })
          )}
        >
          <TbMessages />
          Let&apos;s Talk
        </Link>
      </div>
    </section>
  );
}
