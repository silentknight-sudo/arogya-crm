import { AnalyticsClientPage } from './components/analytics-client-page';

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">
          Analytics
        </h1>
        <p className="text-muted-foreground">
          Visualize your CRM data and gain insights.
        </p>
      </div>
      <AnalyticsClientPage />
    </div>
  );
}
