import { OrdersClientPage } from './components/orders-client-page';

export default function OrdersPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">
          Orders
        </h1>
        <p className="text-muted-foreground">
          Track and manage all customer orders.
        </p>
      </div>
      <OrdersClientPage />
    </div>
  );
}

    