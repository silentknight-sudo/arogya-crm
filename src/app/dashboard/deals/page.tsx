import { DealsClientPage } from './components/deals-client-page';

export default function DealsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">
          Deals
        </h1>
        <p className="text-muted-foreground">
          Manage your sales deals and track their progress.
        </p>
      </div>
      <DealsClientPage />
    </div>
  );
}
