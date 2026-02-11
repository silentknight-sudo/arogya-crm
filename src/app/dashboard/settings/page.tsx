import { ProfileSettingsForm } from './components/profile-settings-form';

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">
          Settings
        </h1>
        <p className="text-muted-foreground">
          Manage your account and profile settings.
        </p>
      </div>
      <ProfileSettingsForm />
    </div>
  );
}
