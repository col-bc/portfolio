'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { Turnstile, TurnstileInstance } from '@marsidev/react-turnstile';
import { IconArrowRight } from '@tabler/icons-react';
import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import z from 'zod';
import { Alert, AlertDescription } from '../ui/alert';
import { Button } from '../ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../ui/card';
import { Field, FieldError, FieldLabel } from '../ui/field';
import { Input } from '../ui/input';

const recoverySchema = z.object({
  email: z.string().min(1, 'Invalid email address'),
  password: z.string().min(1, 'Password is required'),
  recoveryCode: z.string().min(1, 'Recovery code is required'),
  turnstileToken: z.string().min(1, 'Turnstile token is required'),
});
type RecoveryFormPayload = z.infer<typeof recoverySchema>;

function TwoFactorRecoveryForm() {
  const turnstileRef = useRef<TurnstileInstance | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<RecoveryFormPayload>({
    resolver: zodResolver(recoverySchema),
  });

  const onFormSubmit = handleSubmit((data: RecoveryFormPayload) => {
    setServerError('ERROR 501 Not Implemented');
    // Handle form submission logic here
  });

  return (
    <form onSubmit={onFormSubmit} className="w-full">
      <Card className="mx-auto w-full max-w-sm border">
        <CardHeader>
          <CardTitle>Two-Factor Recovery</CardTitle>
          <CardDescription>
            This form allows you to bypass two-factor authentication one time by
            using a recovery code.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          {serverError && (
            <Alert variant="destructive">
              <AlertDescription>{serverError}</AlertDescription>
            </Alert>
          )}

          <Field data-invalid={errors.email ? true : false}>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              required
              placeholder="Enter your email address"
              {...register('email')}
              aria-invalid={errors.email ? true : false}
            />
            {errors.email && <FieldError>{errors.email.message}</FieldError>}
          </Field>
          <Field data-invalid={errors.password ? true : false}>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              placeholder="Enter your password"
              {...register('password')}
              aria-invalid={errors.password ? true : false}
            />
            {errors.password && (
              <FieldError>{errors.password.message}</FieldError>
            )}
          </Field>
          <Field data-invalid={errors.recoveryCode ? true : false}>
            <FieldLabel htmlFor="recoveryCode">Recovery Code</FieldLabel>
            <Input
              id="recoveryCode"
              type="password"
              required
              placeholder="Enter your recovery code"
              {...register('recoveryCode')}
              aria-invalid={errors.recoveryCode ? true : false}
            />
            {errors.recoveryCode && (
              <FieldError>{errors.recoveryCode.message}</FieldError>
            )}
          </Field>
          <Field data-invalid={!!errors.turnstileToken}>
            <Turnstile
              ref={turnstileRef}
              siteKey="0x4AAAAAACrt5VbunM62aYIZ"
              options={{
                theme: 'auto',
                size: 'flexible',
                feedbackEnabled: true,
                appearance: 'interaction-only',
              }}
              onSuccess={(token) => {
                setValue('turnstileToken', token, {
                  shouldValidate: true,
                  shouldDirty: true,
                });
              }}
            />
            {errors.turnstileToken && (
              <FieldError>{errors.turnstileToken.message}</FieldError>
            )}
          </Field>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="ml-auto">
            Authenticate <IconArrowRight />
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}

export { TwoFactorRecoveryForm };
