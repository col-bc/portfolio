import ApiKeyWrapper from '@/components/apiKeyWrapper';
import { DataTable } from '@/components/data-table';
import ChangePasswordForm from '@/components/forms/changePasswordForm';
import TwoFactorForm from '@/components/forms/twoFactorForm';
import { columns } from '@/components/loginTable/login-datatable-columns';
import { Heading } from '@/components/ui/heading';
import { getApiKeys } from '@/lib/api/apiDAL';
import { getAuthAttemptsForUser } from '@/lib/auth/authAttemptDal';
import { getCurrentUser } from '@/lib/auth/session';
import { getTotpSetupData } from '@/lib/auth/twoFactor';
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Settings',
};

export default async function SecurityPage() {
  const user = await getCurrentUser();
  const loginAttempts = await getAuthAttemptsForUser();
  const keyData = await getApiKeys(user!.id);
  const totpSetupData = await getTotpSetupData();

  return (
    <div className="flex w-full flex-col gap-8 md:gap-12 lg:gap-16">
      <Heading>Security Settings</Heading>

      <div className="flex w-full flex-col gap-8">
        <nav className="w-full max-w-2xs">
          <h5 className="mb-4 font-semibold text-muted-foreground">
            ON THIS PAGE
          </h5>
          <ul className="space-y-0.5 border-l-2 border-border pl-4 text-sm text-muted-foreground">
            <li>
              <Link
                href="#authentication"
                className="text-muted-foreground hover:underline"
              >
                Change Password
              </Link>
            </li>
            <li>
              <Link
                href="#two-step-verification"
                className="text-muted-foreground hover:underline"
              >
                2-Step Verification
              </Link>
            </li>
            <li>
              <Link
                href="#api-keys"
                className="text-muted-foreground hover:underline"
              >
                API Keys
              </Link>
            </li>
            <li>
              <Link
                href="#login-activity"
                className="text-muted-foreground hover:underline"
              >
                Login Activity
              </Link>
            </li>
          </ul>
        </nav>

        <div className="space-y-4" id="authentication">
          <Heading size="sub">Authentication</Heading>
          <ChangePasswordForm />
        </div>

        <div className="space-y-4" id="two-step-verification">
          <Heading size="subSub">2-Step Verification</Heading>
          <TwoFactorForm user={user!} setupData={totpSetupData} />
        </div>

        <div className="space-y-4" id="api-keys">
          <Heading size="sub">API Keys</Heading>
          <ApiKeyWrapper
            keys={keyData.map((key) => {
              const keyUser = { ...key.user, apikeys: [], loginAttempts: [] };
              return {
                ...key,
                user: keyUser,
                apirequests: key.apirequests.map((request) => ({
                  ...request,
                  apiKey: { ...key, user: keyUser, apirequests: [] },
                })),
              };
            })}
            user={user!}
          />
        </div>

        <div className="space-y-4" id="login-activity">
          <Heading size="sub">Login Activity</Heading>
          <DataTable
            columns={columns}
            data={loginAttempts as never}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
}
