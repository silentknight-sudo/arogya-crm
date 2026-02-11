'use client';

import { useState } from 'react';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { useAppUser } from '@/hooks/use-app-user';
import { collection, query, orderBy } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { PlusCircle, Loader2 } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { AddProductDialog } from './add-product-dialog';
import { Product } from '@/lib/types';
import {
    Card,
    CardContent,
  } from '@/components/ui/card';

export function ProductsClientPage() {
  const firestore = useFirestore();
  const { user } = useAppUser();
  const [isAddProductDialogOpen, setIsAddProductDialogOpen] = useState(false);

  const productsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'products'), orderBy('createdAt', 'desc'));
  }, [firestore]);

  const { data: products, isLoading, error } = useCollection<Product>(productsQuery);
  
  const formatDate = (timestamp: any) => {
    if (!timestamp) return 'N/A';
    try {
      const date = timestamp.toDate();
      return new Intl.DateTimeFormat('en-US').format(date);
    } catch (e) {
      return 'Invalid Date';
    }
  }
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
  }

  const canAdd = user?.role === 'Inventory Manager' || user?.role === 'Admin' || user?.role === 'Super Admin';

  return (
    <>
      <div className="flex justify-end">
        {canAdd && (
          <Button onClick={() => setIsAddProductDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Product
          </Button>
        )}
      </div>
      
      <AddProductDialog open={isAddProductDialogOpen} onOpenChange={setIsAddProductDialogOpen} />

      <Card>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Price</TableHead>
                <TableHead className="hidden md:table-cell">Batch Number</TableHead>
                <TableHead className="hidden md:table-cell">Expiry Date</TableHead>
                <TableHead className="hidden lg:table-cell">Created At</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {isLoading && (
                <TableRow>
                    <TableCell colSpan={5} className="text-center">
                    <div className="flex justify-center items-center p-4">
                        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                        <span className="ml-2">Loading products...</span>
                    </div>
                    </TableCell>
                </TableRow>
                )}
                {!isLoading && products && products.length > 0 ? (
                products.map((product) => (
                    <TableRow key={product.id}>
                    <TableCell>
                        <div className="font-medium">{product.name}</div>
                    </TableCell>
                    <TableCell>{formatCurrency(product.price)}</TableCell>
                    <TableCell className="hidden md:table-cell">{product.batchNumber}</TableCell>
                    <TableCell className="hidden md:table-cell">{formatDate(product.expiryDate)}</TableCell>
                    <TableCell className="hidden lg:table-cell">{formatDate(product.createdAt)}</TableCell>
                    </TableRow>
                ))
                ) : (
                !isLoading && (
                    <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center">
                        No products found. Start by adding a new product.
                    </TableCell>
                    </TableRow>
                )
                )}
                {error && (
                <TableRow>
                    <TableCell colSpan={5} className="text-center text-destructive">
                        There was an issue loading products. Ensure you have permission to view this data.
                    </TableCell>
                    </TableRow>
                )}
            </TableBody>
            </Table>
        </CardContent>
      </Card>
    </>
  );
}

    