import { ProductsClientPage } from './components/products-client-page';

export default function ProductsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">
          Products
        </h1>
        <p className="text-muted-foreground">
          Manage your Ayurvedic supplement catalog.
        </p>
      </div>
      <ProductsClientPage />
    </div>
  );
}

    