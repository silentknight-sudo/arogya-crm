import { UserManagementClientPage } from './components/user-management-client-page';

export default function UserManagementPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">
          User Management
        </h1>
        <p className="text-muted-foreground">
          Manage user accounts, roles, and permissions.
        </p>
      </div>
      <UserManagementClientPage />
    </div>
  );
}
