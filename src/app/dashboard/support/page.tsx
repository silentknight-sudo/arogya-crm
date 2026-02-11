import { SupportClientPage } from './components/support-client-page';

export default function SupportPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">
          Support Tickets
        </h1>
        <p className="text-muted-foreground">
          Manage and resolve customer support inquiries.
        </p>
      </div>
      <SupportClientPage />
    </div>
  );
}
