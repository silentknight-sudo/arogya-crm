import { LeadsClientPage } from './components/leads-client-page';

export default function LeadsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">
          Leads
        </h1>
        <p className="text-muted-foreground">
          Manage your potential customers and track their journey.
        </p>
      </div>
      <LeadsClientPage />
    </div>
  );
}
