import { CampaignGenerator } from './components/campaign-generator';

export default function MarketingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">
          AI Marketing Campaign Generator
        </h1>
        <p className="text-muted-foreground">
          Create compelling marketing content for your campaigns using AI.
        </p>
      </div>
      <CampaignGenerator />
    </div>
  );
}
