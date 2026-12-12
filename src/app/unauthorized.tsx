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
import { TbArrowRight, TbBarrierBlock, TbHome } from 'react-icons/tb';

export default function Unauthorized() {
  return (
    <section className="flex min-h-[75vh] flex-col items-center justify-center px-4 py-12">
      <div className="flex w-full max-w-md flex-col items-center gap-6">
        <Empty>
          <EmptyMedia variant="icon">
            <TbBarrierBlock className="size-16 text-muted-foreground" />
          </EmptyMedia>
          <EmptyHeader>
            <EmptyTitle>401 - Unauthorized Access</EmptyTitle>
            <EmptyDescription>
              The page you are trying to access is restricted. This event has
              been logged for security purposes. Please{' '}
              <Link href="/contact" className="underline hover:text-foreground">
                contact me
              </Link>{' '}
              if you believe this is an error.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent className="grid grid-cols-2 gap-4">
            <Link
              href="/auth"
              className={buttonVariants({
                size: 'default',
                variant: 'secondary',
              })}
            >
              <span>Login</span>
              <TbArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/"
              className={buttonVariants({
                size: 'default',
                variant: 'default',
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
