import CurrentTime from '@/components/currentTime';
import ContactForm from '@/components/forms/contactForm';
import { buttonVariants } from '@/components/ui/button';
import { cn } from 'cn';
import { Metadata } from 'next';
import Link from 'next/link';
import {
  TbBrandGithub,
  TbBrandLinkedin,
  TbMail,
  TbMapPin,
} from 'react-icons/tb';

export const metadata: Metadata = {
  title: 'Contact',
};

export default function ContactPage() {
  return (
    <section className="flex flex-col gap-16 px-4 py-12 md:gap-20 lg:gap-24">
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
        <div className="flex h-full w-full flex-col justify-center space-y-8 rounded-xl bg-muted/50 p-8 lg:p-12">
          <div>
            <h3 className="font-heading text-xl font-semibold">
              Direct Contact
            </h3>
            <p className="mt-2 text-muted-foreground">
              Prefer to send an email directly? Reach out at:
            </p>
            <a
              href="mailto:contact@colbyc.com"
              className="mt-4 flex items-center text-primary hover:underline"
            >
              <TbMail className="mr-2 h-5 w-5" />
              contact@colbyc.com
            </a>
          </div>

          <hr className="border-border" />

          <div>
            <h3 className="font-heading text-xl font-semibold">Location</h3>
            <div className="mt-4 flex items-center text-muted-foreground">
              <TbMapPin className="mr-2 h-5 w-5 text-primary" />
              <p>
                Kennesaw, GA (EST <CurrentTime />)
              </p>
            </div>
          </div>

          <hr className="border-border" />

          <div>
            <h3 className="font-heading text-xl font-semibold">Connect</h3>
            <div className="mt-4 flex flex-col gap-3">
              <Link
                href="https://github.com/col-bc"
                target="_blank"
                className={cn(
                  buttonVariants({
                    variant: 'link',
                    className: 'w-fit justify-start text-primary/80',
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
                Handshake Profile
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
