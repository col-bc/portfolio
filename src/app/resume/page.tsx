import InteractiveResume from '@/components/interactiveResume';
import ResumeViewer from '@/components/resumeViewer';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { getJobs } from '@/lib/job/jobDAL';
import { getResume } from '@/lib/resume/resumeDAL';
import { Metadata } from 'next';
import Link from 'next/link';
import { TbCloudDown, TbRotate } from 'react-icons/tb';

export const metadata: Metadata = {
  title: 'Resume',
};

export default async function ResumePage() {
  const resume = await getResume();
  const jobs = await getJobs();

  return (
    <section className="flex flex-col gap-16 px-4 py-6 sm:py-12 md:gap-20 md:pb-20 lg:gap-24 lg:pb-24">
      <div className="flex flex-col gap-6 md:gap-8">
        <h1 className="font-heading text-4xl font-black tracking-tight text-balance md:text-5xl">
          Resume
        </h1>
        <div className="flex flex-col gap-4">
          <p className="text-base leading-loose text-pretty text-foreground">
            Review my traditional document below, or chat with my custom AI
            assistant to quickly find specific details about my engineering
            background, technical skills, and education.
          </p>
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-8 md:flex-row lg:items-start lg:gap-12">
        <div className="flex w-full min-w-0 flex-col gap-3 md:w-1/2 lg:w-3/5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">
              Document View
            </h3>

            <Link
              href="/api/resume"
              target="_blank"
              className={buttonVariants({ variant: 'secondary', size: 'sm' })}
            >
              <TbCloudDown className="mr-2 h-4 w-4" /> Download PDF
            </Link>
          </div>

          <ResumeViewer resumeFile={resume} />
        </div>

        <div className="sticky top-24 flex w-full flex-col gap-3 md:w-1/2 lg:w-2/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">
                Interactive Copilot
              </h3>
              <Badge variant="secondary" className="bg-primary/15 text-primary">
                BETA
              </Badge>
            </div>
            <Button variant="secondary" size="icon-sm">
              <TbRotate className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex h-[75vh] min-h-150 w-full flex-col overflow-hidden">
            <InteractiveResume jobs={jobs!} resumeFile={resume} />
          </div>
        </div>
      </div>
    </section>
  );
}
