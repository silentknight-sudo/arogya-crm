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
import { Badge } from '@/components/ui/badge';
import { AddOrderDialog } from './add-order-dialog';
import { Order, Contact, Product } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';

export function OrdersClientPage() {
  const { user } = useAppUser();
  const firestore = useFirestore();
  const [isAddOrderDialogOpen, setIsAddOrderDialogOpen] = useState(false);

  const ordersQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'orders'), orderBy('createdAt', 'desc'));
  }, [firestore]);

  const contactsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    // Admins may need to see all contacts to create orders for any customer
    // For now, we limit to the user's own contacts. This could be expanded.
    return query(collection(firestore, 'users', user.uid, 'contacts'), orderBy('firstName', 'asc'));
  }, [firestore, user]);

  const productsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'products'), orderBy('name', 'asc'));
  }, [firestore]);

  const { data: orders, isLoading: isLoadingOrders, error: ordersError } = useCollection<Order>(ordersQuery);
  const { data: contacts, isLoading: isLoadingContacts, error: contactsError } = useCollection<Contact>(contactsQuery);
  const { data: products, isLoading: isLoadingProducts, error: productsError } = useCollection<Product>(productsQuery);

  const getContactName = (contactId: string) => {
    if (!contacts) return '...';
    const contact = contacts.find(c => c.id === contactId);
    return contact ? `${contact.firstName} ${contact.lastName}` : 'N/A';
  }

  const formatDate = (timestamp: any) => {
    if (!timestamp) return 'N/A';
    try {
      const date = timestamp.toDate();
      return new Intl.DateTimeFormat('en-US').format(date);
    } catch (e) {
      return 'Invalid Date';
    }
  }

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: currency }).format(amount);
  }

  const isLoading = isLoadingOrders || isLoadingContacts || isLoadingProducts;
  const error = ordersError || contactsError || productsError;
  const canAdd = user?.role === 'Sales Executive' || user?.role === 'Sales Manager' || user?.role === 'Admin' || user?.role === 'Super Admin';

  return (
    <>
      <div className="flex justify-end">
        {canAdd && (
          <Button onClick={() => setIsAddOrderDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Order
          </Button>
        )}
      </div>
      
      <AddOrderDialog 
        open={isAddOrderDialogOpen} 
        onOpenChange={setIsAddOrderDialogOpen}
        contacts={contacts || []}
        products={products || []}
      />

      <Card>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {isLoading && (
                <TableRow>
                    <TableCell colSpan={5} className="text-center">
                    <div className="flex justify-center items-center p-4">
                        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                        <span className="ml-2">Loading orders...</span>
                    </div>
                    </TableCell>
                </TableRow>
                )}
                {!isLoading && orders && orders.length > 0 ? (
                orders.map((order) => (
                    <TableRow key={order.id}>
                    <TableCell>
                        <div className="font-medium text-xs">{order.id}</div>
                    </TableCell>
                    <TableCell>{getContactName(order.customerId)}</TableCell>
                    <TableCell>{formatDate(order.orderDate)}</TableCell>
                    <TableCell>
                        <Badge variant="secondary">{order.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">{formatCurrency(order.totalAmount, order.currency)}</TableCell>
                    </TableRow>
                ))
                ) : (
                !isLoading && (
                    <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center">
                        No orders found.
                    </TableCell>
                    </TableRow>
                )
                )}
                {error && (
                <TableRow>
                    <TableCell colSpan={5} className="text-center text-destructive">
                        There was an issue loading orders. Please check your permissions.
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

    