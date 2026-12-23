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
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from '@/components/ui/item';
import { getJobs } from '@/lib/job/jobDAL';
import { formatDate } from '@/lib/util/formats';
import { Models } from '@/prisma/contract';
import { cn } from 'cn';
import { Metadata } from 'next';
import Link from 'next/link';
import { TbBriefcase, TbPlus } from 'react-icons/tb';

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
        <h1 className="font-heading text-3xl font-black tracking-tight text-balance sm:text-4xl">
          Manage Jobs
        </h1>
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
            <div className="flex w-full flex-col gap-4 md:gap-6">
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

function JobItem({ job }: { job: Models.public_Job; last: boolean }) {
  return (
    <Item
      variant="outline"
      className={cn(
        'relative shadow-xs hover:bg-muted/20',
        !job.visible && 'opacity-50'
      )}
    >
      <ItemMedia variant="image">
        <Avatar className="h-12 w-12 border-2 border-muted">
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
      </ItemMedia>
      <ItemContent>
        <ItemTitle>{job.title}</ItemTitle>
        <ItemDescription>{job.company}</ItemDescription>
      </ItemContent>
      <ItemActions>
        <span className="text-sm text-muted-foreground">
          {job.startDate ? formatDate(job.startDate) : 'N/A'} -{' '}
          {job.endDate ? formatDate(job.endDate) : 'Present'}
        </span>
      </ItemActions>
      <Link
        href={`/auth/manage/jobs/${job.id}`}
        className="absolute inset-0 z-20"
      />
    </Item>
  );
}
