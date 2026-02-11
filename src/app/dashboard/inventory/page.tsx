import { InventoryClientPage } from './components/inventory-client-page';

export default function InventoryPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">
          Inventory
        </h1>
        <p className="text-muted-foreground">
          Track and manage product stock levels.
        </p>
      </div>
      <InventoryClientPage />
    </div>
  );
}
    