import ProjectForm from '@/components/forms/projectForm';

export default function CreateNewProjectPage() {
  return (
    <div className="flex w-full flex-col gap-8 md:gap-12 lg:gap-16">
      <h1 className="font-heading text-3xl font-black tracking-tight text-balance sm:text-4xl">
        Create New Project
      </h1>

      <ProjectForm project={null} />
    </div>
  );
}
