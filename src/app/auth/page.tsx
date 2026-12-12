import LoginForm from '@/components/forms/loginForm';
import { getCurrentUser } from '@/lib/auth/session';
import { Metadata } from 'next';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Authentication',
};

export default async function AuthPage() {
  const user = await getCurrentUser();
  if (user) {
    redirect('/auth/manage');
  }

  return (
    <section className="flex min-h-[75vh] flex-col items-center justify-center px-4 py-12">
      <div className="flex w-full max-w-md flex-col items-center gap-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="font-heading text-3xl font-bold tracking-tight">
            Authorized Access Only
          </h1>
          <p className="max-w-sm text-center text-[10px] tracking-wider text-muted-foreground/60 uppercase">
            Access is restricted to authorized personnel only. Unauthorized
            access is strictly prohibited and will be prosecuted to the fullest
            extent of the law.
          </p>
        </div>

        <div className="w-full">
          <LoginForm />
        </div>
      </div>
    </section>
  );
}
