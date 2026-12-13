import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';
import { Heading } from '@/components/ui/heading';
import { getJobs } from '@/lib/job/jobDAL';
import { formatDate } from '@/lib/util/formats';
import { Models } from '@/prisma/contract';
import { cn } from 'cn';
import { Metadata } from 'next';
import Link from 'next/link';
import {
  TbBriefcase,
  TbBuildingSkyscraper,
  TbCalendar,
  TbEyeOff,
  TbMapPin,
  TbPlus,
} from 'react-icons/tb';

export const metadata: Metadata = {
  title: 'Manage Jobs',
};

export default async function ManageJobsPage() {
  const jobs = await getJobs();
  const currentJobs = jobs.filter((job) => job.isCurrent);
  const sortedJobs = jobs
    ? jobs.sort((a, b) => {
        const endA = a.endDate ? a.endDate.getTime() : Infinity;
        const endB = b.endDate ? b.endDate.getTime() : Infinity;

        if (endA !== endB) {
          return endB - endA; // Current (Infinity) first, then newest endDate
        }
        return b.startDate.getTime() - a.startDate.getTime();
      })
    : [];

  return (
    <div className="flex w-full flex-col gap-8 md:gap-12 lg:gap-16">
      <div className="flex w-full justify-between gap-4">
        <Heading>Manage Jobs</Heading>
        <Link
          href="/auth/manage/jobs/new"
          className={buttonVariants({ size: 'lg', className: 'w-auto shadow' })}
        >
          <TbPlus className="h-4 w-4" />
          <span className="hidden sm:inline-block">Create New Job</span>
        </Link>
      </div>

      {jobs.length === 0 ? (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <TbBriefcase />
            </EmptyMedia>
            <EmptyTitle>No Jobs</EmptyTitle>
            <EmptyDescription>
              You haven&apos;t created any jobs yet. Get started by adding your
              first job.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent className="flex-row justify-center gap-2">
            <Button>Create Job</Button>
          </EmptyContent>
        </Empty>
      ) : (
        <>
          <div className="flex w-full flex-col gap-4 md:gap-6">
            <div className="flex items-center gap-2">
              <Heading size="sub">
                Current Job{currentJobs.length !== 1 ? 's' : ''}
              </Heading>
              <Badge variant="secondary" className="font-mono text-lg">
                {currentJobs.length}
              </Badge>
            </div>
            <div className="flex w-full flex-col">
              {currentJobs.map((job, idx) => (
                <JobItem
                  key={`current-${job.id}`}
                  job={job}
                  last={idx === currentJobs.length - 1}
                />
              ))}
            </div>
          </div>

          <div className="flex w-full flex-col gap-4 md:gap-6">
            <div className="flex items-center gap-2">
              <Heading size="sub">All Jobs</Heading>
              <Badge variant="secondary" className="font-mono text-lg">
                {sortedJobs.length}
              </Badge>
            </div>
            <div className="flex w-full flex-col">
              {sortedJobs.map((job, idx) => (
                <JobItem
                  key={job.id}
                  job={job}
                  last={idx === sortedJobs.length - 1}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function JobItem({ job, last }: { job: Models.public_Job; last: boolean }) {
  return (
    <Link
      href={`/auth/manage/jobs/${job.id}`}
      className="flex flex-col gap-2 transition-all hover:bg-muted/20"
    >
      <div
        className={cn(
          'flex w-full flex-col justify-between gap-1 p-4 md:flex-row md:items-center',
          !last && 'border-b border-border'
        )}
      >
        <Avatar className="mr-4 h-12 w-12 border-2 border-muted">
          <AvatarImage
            className="rounded-full object-cover"
            src={job.imageUrl || '/default-job-image.png'}
            alt={job.imageAlt || `${job.title} at ${job.company}`}
          />
          <AvatarFallback className="rounded-full bg-muted text-muted-foreground">
            {job.company
              .split(' ')
              .map((word: string) => word[0])
              .join('')
              .toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-1 flex-col gap-1">
          <h2 className="text-lg leading-snug font-semibold">{job.title}</h2>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <TbBuildingSkyscraper className="h-4 w-4" />
              {job.company}
            </div>
            <span className="text-xs text-muted-foreground">•</span>
            <div className="flex items-center gap-1">
              <TbMapPin className="h-4 w-4" />
              {job.location}
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-end gap-1 self-start md:items-end">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <TbCalendar />
            {formatDate(job.startDate)} -{' '}
            {job.endDate ? formatDate(job.endDate) : 'Present'}
          </div>
          {!job.visible && (
            <Badge variant="outline">
              <TbEyeOff className="h-4 w-4" />
              Hidden
            </Badge>
          )}
        </div>
      </div>
    </Link>
  );
}
