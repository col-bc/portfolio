import CurrentTime from '@/components/currentTime';
import ContactForm from '@/components/forms/contactForm';
import { buttonVariants } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { IconExternalLink, IconMail, IconShare } from '@tabler/icons-react';
import { cn } from 'cn';
import { Metadata } from 'next';
import Link from 'next/link';
import { TbBrandGithub, TbBrandLinkedin, TbMapPin } from 'react-icons/tb';

export const metadata: Metadata = {
  title: 'Contact',
};

export default function ContactPage() {
  return (
    <section className="flex flex-col gap-16 px-4 py-6 sm:py-12 md:gap-20 md:pb-20 lg:gap-24 lg:pb-24">
      <div className="flex flex-col gap-6 md:gap-8">
        <h1 className="font-heading text-4xl font-black tracking-tight text-balance md:text-5xl">
          Get in Touch
        </h1>
        <div className="flex flex-col gap-4">
          <p className="text-base leading-loose text-pretty text-foreground">
            Whether you&apos;re looking to collaborate on a new project or want
            to discuss an open role, I&apos;d love to connect. Fill out the form
            below and I&apos;ll be in touch shortly.
          </p>
        </div>
      </div>

      <div className="mb-8 grid w-full grid-cols-1 gap-8 md:grid-cols-2">
        <ContactForm />
        <div className="hidden md:block">
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
              <CardDescription>
                You can reach out via email or connect with me on these
                platforms.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <h4 className="text-md font-heading font-medium text-muted-foreground">
                Email
              </h4>
              <div className="flex items-center text-muted-foreground">
                <Link
                  href="mailto:contact@colbyc.com"
                  target="_blank"
                  className={cn(
                    buttonVariants({
                      variant: 'link',
                      className: 'w-fit justify-start',
                    })
                  )}
                >
                  <IconMail className="mr-2 size-5 text-primary" />
                  contact@colbyc.com
                </Link>
              </div>

              <hr className="border-border" />

              <h4 className="text-md font-heading font-medium text-muted-foreground">
                Location
              </h4>
              <div className="flex items-center pl-3 text-muted-foreground">
                <TbMapPin className="mr-2 h-5 w-5 text-primary" />
                <p>
                  Kennesaw, GA (EST <CurrentTime />)
                </p>
              </div>

              <hr className="border-border" />

              <h3 className="text-md font-heading font-medium text-muted-foreground">
                Connect
              </h3>
              <div className="grid grid-cols-1 gap-2 text-muted-foreground sm:grid-cols-2">
                <Link
                  href="https://github.com/col-bc"
                  target="_blank"
                  className={cn(
                    buttonVariants({
                      variant: 'link',
                      className: 'w-fit justify-start',
                    })
                  )}
                >
                  <TbBrandGithub className="mr-2 h-5 w-5" />
                  GitHub Repositories
                </Link>
                <Link
                  href="https://www.linkedin.com/in/colbycooper/"
                  target="_blank"
                  className={cn(
                    buttonVariants({
                      variant: 'link',
                      className: 'w-fit justify-start',
                    })
                  )}
                >
                  <TbBrandLinkedin className="mr-2 h-5 w-5" />
                  LinkedIn Profile
                </Link>
                <Link
                  href="https://app.joinhandshake.com/profiles/acca2t"
                  target="_blank"
                  className={cn(
                    buttonVariants({
                      variant: 'link',
                      className: 'w-fit justify-start',
                    })
                  )}
                >
                  <IconExternalLink className="mr-2 h-5 w-5" />
                  Handshake Profile
                </Link>
              </div>

              <hr className="border-border" />

              <h3 className="text-md font-heading font-medium text-muted-foreground">
                Share
              </h3>
              <div className="grid grid-cols-1 gap-2 text-muted-foreground sm:grid-cols-2">
                <Link
                  href="https://www.colbc.com/"
                  target="_blank"
                  className={cn(
                    buttonVariants({
                      variant: 'link',
                      className: 'w-fit justify-start',
                    })
                  )}
                >
                  <IconShare className="mr-2 h-5 w-5" />
                  Share My Portfolio
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
