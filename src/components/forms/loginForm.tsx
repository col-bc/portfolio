'use client';

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from '@/components/ui/input-otp';
import { login, verifyOtp } from '@/lib/auth/sessionActions';
import { zodResolver } from '@hookform/resolvers/zod';
import { Turnstile, TurnstileInstance } from '@marsidev/react-turnstile';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import {
  TbArrowLeft,
  TbCheck,
  TbEye,
  TbEyeOff,
  TbLockOpen,
} from 'react-icons/tb';
import z from 'zod/v3';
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
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '../ui/field';
import { Input } from '../ui/input';
import {
  InputGroup,
  InputGroupButton,
  InputGroupInput,
} from '../ui/input-group';
import { Spinner } from '../ui/spinner';

export const credentialsSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
  turnstileToken: z.string().min(1, 'Security challenge is required'),
});

export const otpSchema = z.object({
  otp: z.string().length(6, 'Code must be 6 digits'),
});

export type CredentialsPayload = z.infer<typeof credentialsSchema>;
export type TwoFactorPayload = z.infer<typeof otpSchema>;

export default function LoginForm({ onSuccess }: { onSuccess?: () => void }) {
  const router = useRouter();
  const turnstileRef = React.useRef<TurnstileInstance | null>(null);

  const [step, setStep] = React.useState<'password' | 'otp'>('password');
  const [showPassword, setShowPassword] = React.useState(false);
  const [serverError, setServerError] = React.useState<string | null>(null);

  const credentialsForm = useForm<CredentialsPayload>({
    resolver: zodResolver(credentialsSchema),
    defaultValues: { email: '', password: '', turnstileToken: '' },
  });
  const tsToken = useWatch({
    control: credentialsForm.control,
    name: 'turnstileToken',
  });

  const otpForm = useForm<TwoFactorPayload>({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp: '' },
  });

  const handleSuccessRedirect = () => {
    if (onSuccess) onSuccess();
    else router.push('/auth/manage');
  };

  const toggleShowPassword = () => setShowPassword((prev) => !prev);

  const onCredentialsSubmit = async (data: CredentialsPayload) => {
    setServerError(null);
    const status = await login({
      username: data.email,
      password: data.password,
      turnstileToken: data.turnstileToken,
    });

    if (status.success) {
      if (status.data?.twoFactorEnabled) {
        setStep('otp');
      } else {
        handleSuccessRedirect();
      }
    } else {
      setServerError(status.error || 'Username or password is incorrect.');
      credentialsForm.setValue('password', '');
      credentialsForm.setValue('turnstileToken', '');
      turnstileRef.current?.reset();
    }
  };

  const onOtpSubmit = async (data: TwoFactorPayload) => {
    setServerError(null);
    const status = await verifyOtp(data.otp);

    if (status.success) {
      handleSuccessRedirect();
    } else {
      setServerError(
        status.error ||
          '2-Step Verification failed. Please check your code generator and try again.'
      );
      otpForm.reset();
    }
  };

  const onFormSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    if (step === 'password') {
      void credentialsForm.handleSubmit(onCredentialsSubmit)(event);
    } else {
      void otpForm.handleSubmit(onOtpSubmit)(event);
    }
  };

  return (
    <form onSubmit={onFormSubmit} className="w-full">
      <Card className="mx-auto w-full max-w-sm border">
        <CardHeader>
          <CardTitle>
            {step === 'password'
              ? 'Enter Your Credentials'
              : '2-Step Verification'}
          </CardTitle>
          <CardDescription>
            {step === 'password'
              ? 'Please enter your credentials to log in.'
              : 'Enter the code from your authenticator app.'}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          {serverError && (
            <Alert variant="destructive">
              <AlertDescription>{serverError}</AlertDescription>
            </Alert>
          )}

          <Field
            hidden={step !== 'password'}
            data-invalid={!!credentialsForm.formState.errors.email}
          >
            <FieldLabel htmlFor="email">
              Email Address <span className="text-xs text-destructive">*</span>
            </FieldLabel>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              required
              placeholder="Enter your email address"
              {...credentialsForm.register('email')}
              aria-invalid={!!credentialsForm.formState.errors.email}
            />
            {credentialsForm.formState.errors.email && (
              <FieldError>
                {credentialsForm.formState.errors.email.message}
              </FieldError>
            )}
          </Field>

          <Field
            hidden={step !== 'password'}
            data-invalid={!!credentialsForm.formState.errors.password}
          >
            <FieldLabel htmlFor="password">
              Password <span className="text-xs text-destructive">*</span>
            </FieldLabel>
            <InputGroup>
              <InputGroupInput
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                {...credentialsForm.register('password')}
                aria-invalid={!!credentialsForm.formState.errors.password}
                placeholder="Enter your password"
              />
              <InputGroupButton onClick={toggleShowPassword}>
                {showPassword ? (
                  <TbEye className="h-5 w-5" />
                ) : (
                  <TbEyeOff className="h-5 w-5" />
                )}
              </InputGroupButton>
            </InputGroup>
            {credentialsForm.formState.errors.password && (
              <FieldError>
                {credentialsForm.formState.errors.password.message}
              </FieldError>
            )}
          </Field>

          <Field
            hidden={step !== 'otp'}
            data-invalid={!!otpForm.formState.errors.otp}
          >
            <div className="flex items-center justify-between">
              <FieldLabel htmlFor="otp">
                One-Time Password{' '}
                <span className="text-xs text-destructive">*</span>
              </FieldLabel>
              <Link
                href="/auth/2fa/recovery"
                className="text-sm text-primary hover:underline"
              >
                Use Recovery Code
              </Link>
            </div>
            <FieldDescription>
              Enter the 6-digit code from your authenticator app or email.
            </FieldDescription>
            <FieldContent>
              <Controller
                control={otpForm.control}
                name="otp"
                render={({ field }) => (
                  <InputOTP
                    maxLength={6}
                    value={field.value ?? ''}
                    onChange={field.onChange}
                    aria-invalid={!!otpForm.formState.errors.otp}
                    autoComplete="one-time-code"
                    autoFocus
                  >
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                    </InputOTPGroup>
                    <InputOTPSeparator />
                    <InputOTPGroup>
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                )}
              />
            </FieldContent>
            {otpForm.formState.errors.otp && (
              <FieldError>{otpForm.formState.errors.otp.message}</FieldError>
            )}
          </Field>

          <Field
            hidden={step !== 'password'}
            data-invalid={!!credentialsForm.formState.errors.turnstileToken}
          >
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
                credentialsForm.setValue('turnstileToken', token, {
                  shouldValidate: true,
                  shouldDirty: true,
                });
              }}
            />
            {credentialsForm.formState.errors.turnstileToken && (
              <FieldError>
                {credentialsForm.formState.errors.turnstileToken.message}
              </FieldError>
            )}
          </Field>
        </CardContent>
        <CardFooter>
          <div className="flex w-full gap-2 md:gap-4">
            {step === 'otp' && (
              <Button
                variant="secondary"
                size="icon"
                onClick={() => setStep('password')}
                aria-label="Go back to password step"
              >
                <TbArrowLeft className="h-5 w-5" />
              </Button>
            )}
            <Button
              type="submit"
              className="flex-1"
              disabled={step === 'password' && !tsToken}
            >
              {step === 'password' && !tsToken ? (
                <>
                  <Spinner />
                  Verifying Session
                </>
              ) : step === 'password' ? (
                <>
                  <TbLockOpen className="h-4 w-4" />
                  Secure Login
                </>
              ) : (
                <>
                  <TbCheck className="h-4 w-4" />
                  Verify Code
                </>
              )}
            </Button>
          </div>
        </CardFooter>
      </Card>
    </form>
  );
}
