import { AccountsClientPage } from './components/accounts-client-page';

export default function AccountsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">
          Accounts
        </h1>
        <p className="text-muted-foreground">
          Manage your customer accounts and organizations.
        </p>
      </div>
      <AccountsClientPage />
    </div>
  );
}
