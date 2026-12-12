import { buttonVariants } from '@/components/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';
import Link from 'next/link';
import { TbHome, TbMap2 } from 'react-icons/tb';

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] flex-col items-center justify-center px-4 py-12">
      <div className="flex w-full max-w-md flex-col items-center gap-6">
        <Empty>
          <EmptyMedia variant="icon">
            <TbMap2 className="size-16 text-muted-foreground" />
          </EmptyMedia>
          <EmptyHeader>
            <EmptyTitle>404 - Page Not Found</EmptyTitle>
            <EmptyDescription>
              The page you are looking for does not exist. Please check the URL
              and try again. Please{' '}
              <Link href="/contact" className="underline hover:text-foreground">
                contact me
              </Link>{' '}
              if you believe this is an error.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Link
              href="/"
              className={buttonVariants({
                size: 'default',
                variant: 'default',
                className: 'w-full',
              })}
            >
              <TbHome className="h-4 w-4" />
              <span>GoBack Home</span>
            </Link>
          </EmptyContent>
        </Empty>
      </div>
    </section>
  );
}
