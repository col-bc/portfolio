import { TwoFactorRecoveryForm } from '@/components/forms/twoFactorRecoveryForm';

export default function RecoveryPage() {
  return (
    <section className="flex min-h-[75vh] flex-col items-center justify-center px-4 py-12">
      <div className="flex w-full max-w-md flex-col items-center gap-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <h1 className="font-heading text-3xl font-bold tracking-tight text-balance">
            Account Recovery
          </h1>
          <p className="max-w-sm text-center text-[10px] tracking-wider text-pretty text-muted-foreground/60 uppercase">
            Access is restricted to authorized personnel only. Unauthorized
            access is strictly prohibited and will be prosecuted to the fullest
            extent of the law.
          </p>
        </div>

        <TwoFactorRecoveryForm />
      </div>
    </section>
  );
}
