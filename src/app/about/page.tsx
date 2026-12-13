import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { getJobs } from '@/lib/job/jobDAL';
import { durationFormat, formatDate } from '@/lib/util/formats';
import { cn } from '@/lib/utils';
import { Metadata } from 'next';
import Link from 'next/link';
import { TbCertificate, TbDownload, TbFileText } from 'react-icons/tb';

export const metadata: Metadata = {
  title: 'About',
};

export default async function AboutPage() {
  const jobs = await getJobs();
  const sortedJobs = jobs
    ? jobs
        .filter((job) => job.visible)
        .sort((a, b) => {
          const endA = a.endDate ? a.endDate.getTime() : Infinity;
          const endB = b.endDate ? b.endDate.getTime() : Infinity;

          if (endA !== endB) {
            return endB - endA; // Current (Infinity) first, then newest endDate
          }
          return b.startDate.getTime() - a.startDate.getTime();
        })
    : [];
  return (
    <div className="flex flex-col items-start gap-10 px-4 py-8 md:gap-16 lg:gap-20">
      <section className="flex flex-col-reverse items-start justify-between gap-8 md:flex-row md:gap-8">
        <div className="flex flex-col gap-6 md:gap-8">
          <h1 className="font-heading text-4xl font-black tracking-tight text-balance md:text-5xl">
            About Me
          </h1>

          <div className="flex flex-col gap-4">
            <p className="text-base leading-loose text-pretty text-foreground">
              I&apos;m a software engineer with a passion for building scalable
              and efficient applications. With over 5 years of experience in the
              industry, I have a strong background in full-stack development,
              cloud computing, and AI integration.
            </p>
            <p className="text-base leading-loose text-pretty text-foreground">
              I thrive in collaborative environments and enjoy working on
              projects that challenge me to learn new technologies and improve
              my skills. I am always eager to take on new challenges and
              contribute to innovative projects that make a positive impact.
            </p>
          </div>
        </div>
        <Avatar className="size-48 border-6 border-primary shadow">
          <AvatarImage
            src="/avatar.jpg"
            alt="Profile Picture"
            className="object-cover object-center"
          />
          <AvatarFallback>CC</AvatarFallback>
        </Avatar>
      </section>

      {/* Education */}
      <section className="flex flex-col gap-6 md:gap-8">
        <Heading size="sub">Education</Heading>

        <Card>
          <CardHeader className="relative flex flex-col">
            <div className="flex items-start gap-2">
              <Avatar className="size-12 border-2 border-muted">
                <AvatarImage
                  src="/ksu.svg"
                  alt="Kennesaw State University Logo"
                  className="object-contain object-center"
                />
                <AvatarFallback>KSU</AvatarFallback>
              </Avatar>

              <div className="flex flex-1 flex-col">
                <CardTitle>
                  Bachelor of Science in Software Engineering
                </CardTitle>
                <CardDescription className="text-base text-foreground">
                  College of Computing and Software Engineering,{' '}
                  <em>Kennesaw State University</em>,{' '}
                </CardDescription>
              </div>
            </div>
            <div>
              <Badge variant="secondary">In Progress</Badge>
              <Badge variant="secondary" className="ml-2">
                3.8 GPA
              </Badge>
            </div>
            <span className="text-base text-muted-foreground">
              Estimated Graduation: August 2027
            </span>
          </CardHeader>

          <CardContent className="flex flex-col">
            <p className="text-base leading-loose text-pretty text-foreground">
              I am currently pursuing a Bachelor of Science in Software
              Engineering at Kennesaw State University. My coursework has
              provided me with a strong foundation in software development
              principles, data structures, algorithms, and software design
              patterns. I have also gained practical experience through various
              projects and internships, allowing me to apply my knowledge in
              real-world scenarios.
            </p>

            <h5 className="mt-4 text-base font-semibold">
              Relevant Coursework
            </h5>
            <ul className="list-disc pl-4">
              <div className="my-2 grid grid-cols-1 gap-1 md:grid-cols-2">
                <li>Data Structures and Algorithms</li>
                <li>Software Design Patterns</li>
                <li>Database Systems</li>
                <li>Cloud Computing</li>
                <li>Artificial Intelligence</li>
                <li>Web Development</li>
                <li>User-Centered Design</li>
                <li>Software Testing and Quality Assurance</li>
                <li>Computer Architecture</li>
                <li>Operating Systems</li>
              </div>
            </ul>
            <h6 className="mt-4 text-base font-semibold">
              Additional Coursework
            </h6>
            <ul className="list-disc pl-4">
              <div className="my-2 grid grid-cols-1 gap-1 md:grid-cols-2">
                <li>Calculus I & II</li>
                <li>Physics I & II</li>
                <li>Linear Algebra</li>
                <li>Discrete Mathematics</li>
                <li>Probability and Statistics</li>
                <li>Ethics in Technology</li>
                <li>Technical Communication</li>
              </div>
            </ul>
          </CardContent>
          <CardFooter className="flex flex-wrap gap-4">
            <Link
              href="https://www.kennesaw.edu/degrees-programs/bachelor-degrees/software-engineering.php?major=Bachelor+of+Science+in+Software+Engineering+&url=https%3A%2F%2Fwww.kennesaw.edu%2Fdegrees-programs%2Fbachelor-degrees%2Fsoftware-engineering.php"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: 'default' }))}
            >
              <TbCertificate /> View Program Details
            </Link>
            <Tooltip>
              <TooltipTrigger>
                <Link
                  href="#"
                  aria-disabled="true"
                  role="link"
                  className={cn(
                    buttonVariants({
                      variant: 'link',
                      className: 'pointer-events-none opacity-50',
                    })
                  )}
                >
                  <TbDownload />
                  View Credential
                </Link>
              </TooltipTrigger>

              <TooltipContent>
                Credential will be available after graduation
              </TooltipContent>
            </Tooltip>
          </CardFooter>
        </Card>
      </section>

      {/* Employment */}
      <section className="flex w-full flex-col gap-6 md:gap-8">
        <Heading size="sub">Employment</Heading>

        {sortedJobs.length !== 0
          ? sortedJobs.map((job, index) => (
              <Card key={index}>
                <CardHeader className="relative flex flex-col">
                  <div className="flex items-start gap-2">
                    <Avatar className="size-12 border-2 border-muted">
                      <AvatarImage src={job.imageUrl!} alt={job.imageAlt!} />
                      <AvatarFallback>
                        {job.company
                          .split(' ')
                          .map((word: string) => word[0])
                          .join('')
                          .toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-1 flex-col">
                      <CardTitle>{job.title}</CardTitle>
                      <p className="text-base text-muted-foreground">
                        {job.company},{' '}
                        <em className="text-sm">{job.location}</em>
                      </p>
                    </div>
                  </div>
                  <CardDescription>
                    <p className="text-sm leading-loose text-pretty text-muted-foreground">
                      {formatDate(job.startDate)} -{' '}
                      {job.endDate ? formatDate(job.endDate) : 'Present'}{' '}
                      <span className="text-xs text-muted-foreground">
                        (
                        {durationFormat(
                          job.startDate,
                          job.endDate || undefined
                        )}
                        )
                      </span>
                    </p>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-loose text-pretty text-foreground">
                    {job.description}
                  </p>
                  <h6 className="mt-4 mb-2 font-semibold">Key Skills</h6>
                  <div className="flex flex-wrap items-center gap-2">
                    {job.skills
                      .split(',')
                      .map((skill: string, skillIndex: number) => (
                        <Badge key={skillIndex} variant="secondary">
                          {skill.trim()}
                        </Badge>
                      ))}
                  </div>
                </CardContent>
              </Card>
            ))
          : Array.from({ length: 2 }).map((_, index) => (
              <Skeleton key={index} className="h-60 w-full" />
            ))}
      </section>

      {/* Certifications */}
      <section className="flex flex-col gap-6 md:gap-8">
        <Heading size="sub">Certifications</Heading>

        <Card>
          <CardHeader className="relative flex flex-col">
            <div className="flex items-start gap-2">
              <Avatar className="size-12 border-2 border-muted">
                <AvatarImage src="/wz.png" alt="Woz U Logo" />
                <AvatarFallback>WZ</AvatarFallback>
              </Avatar>
              <div className="flex flex-1 flex-col">
                <CardTitle>Non-Confrontational Interview Techniques</CardTitle>
                <p className="text-base text-muted-foreground">
                  Wicklander-Zulawski & Associates
                </p>
              </div>
            </div>
            <CardDescription>
              <div className="flex flex-row">
                <p className="text-sm text-muted-foreground">
                  Completed August - September, 2018
                </p>
              </div>
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col">
            <p className="text-sm leading-relaxed text-pretty text-foreground">
              Completed intensive training in advanced interview and
              interrogation techniques, focusing on non-confrontational methods
              to elicit accurate and reliable information from subjects.
              Developed expertise in behavioral analysis, rapport-building, and
              ethical interviewing practices, enhancing investigative outcomes
              and ensuring compliance with legal standards. Applied learned
              techniques in real-world scenarios, contributing to successful
              investigations and improved security outcomes.
            </p>
          </CardContent>
          <CardFooter className="flex flex-wrap gap-4">
            <Link
              href="https://www.w-z.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: 'default' }))}
            >
              <TbCertificate /> Course Details
            </Link>
            <Link
              href="/api/wz-certificate"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: 'link' }))}
            >
              <TbDownload />
              View Certification
            </Link>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader className="relative flex flex-col">
            <div className="flex items-start gap-2">
              <Avatar className="size-12 border-2 border-muted">
                <AvatarImage src="/avade.png" alt="Avade Logo" />
                <AvatarFallback>AV</AvatarFallback>
              </Avatar>
              <div className="flex flex-1 flex-col">
                <CardTitle>AVADE® Retail Loss Prevention™</CardTitle>
                <p className="text-base text-muted-foreground">Avade®</p>
              </div>
            </div>
            <CardDescription>
              <div className="flex flex-row">
                <p className="text-sm text-muted-foreground">
                  Completed July 2025
                </p>
              </div>
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col">
            <p className="text-sm leading-relaxed text-pretty text-foreground">
              Mastered advanced verbal de-escalation strategies to identify,
              prevent, and mitigate workplace aggression and violence. Trained
              in the use of reasonable and appropriate force, including physical
              restraints, blocking, and disengaging techniques to ensure
              personal and customer safety. Proficient in legal and safe
              handcuffing procedures and suspect apprehension according to
              established retail security standards.
            </p>
          </CardContent>
          <CardFooter className="flex flex-wrap gap-4">
            <Link
              href="https://avadetraining.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: 'default' }))}
            >
              <TbCertificate /> Course Details
            </Link>
            <Link
              href="/api/avade-certificate"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: 'link' }))}
            >
              <TbDownload />
              View Certification
            </Link>
          </CardFooter>
        </Card>
      </section>

      {/* Summary */}
      <section className="flex flex-col gap-6 md:gap-8">
        <Heading size="sub">Summary</Heading>
        <p className="text-base leading-relaxed text-pretty text-foreground">
          I am a dedicated and results-driven software engineer with a strong
          foundation in full-stack development, cloud computing, and AI
          integration. My passion for technology and continuous learning drives
          me to stay updated with the latest industry trends and best practices.
          I am committed to delivering high-quality solutions that meet the
          needs of modern businesses and contribute to their success. With a
          collaborative mindset and a focus on innovation, I strive to make a
          positive impact in every project I undertake, ensuring that my work
          not only meets but exceeds expectations.
        </p>

        <div className="w-full p-4 text-center">
          <Link
            href="/resume"
            className={cn(
              buttonVariants({
                variant: 'secondary',
                size: 'lg',
                className: 'w-full max-w-xs! justify-center md:max-w-none',
              })
            )}
          >
            <TbFileText />
            View My Resume
          </Link>
        </div>
      </section>
    </div>
  );
}
