import JobForm from '@/components/forms/jobForm';
import { getJobById } from '@/lib/job/jobDAL';
import { notFound } from 'next/navigation';

export default async function ManageJobDetail({
  params,
}: {
  params: { slug: string };
}) {
  const resolvedParams = await params;
  const jobId = resolvedParams.slug;

  const job = await getJobById(jobId);

  if (!job) {
    notFound();
  }

  return (
    <div className="flex w-full flex-col gap-8 md:gap-12 lg:gap-16">
      <h1 className="font-heading text-3xl font-black tracking-tight text-balance sm:text-4xl">
        {job.title} at {job.company}
      </h1>
      <JobForm job={job} />
    </div>
  );
}
