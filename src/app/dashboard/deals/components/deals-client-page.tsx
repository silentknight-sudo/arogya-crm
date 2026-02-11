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
import { AddDealDialog } from './add-deal-dialog';
import { Deal, Account } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';

export function DealsClientPage() {
  const { user } = useAppUser();
  const firestore = useFirestore();
  const [isAddDealDialogOpen, setIsAddDealDialogOpen] = useState(false);

  const dealsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, 'users', user.uid, 'deals'), orderBy('createdAt', 'desc'));
  }, [firestore, user]);

  const accountsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, 'users', user.uid, 'accounts'), orderBy('name', 'asc'));
  }, [firestore, user]);

  const { data: deals, isLoading: isLoadingDeals, error: dealsError } = useCollection<Deal>(dealsQuery);
  const { data: accounts, isLoading: isLoadingAccounts, error: accountsError } = useCollection<Account>(accountsQuery);
  
  const getAccountName = (accountId: string) => {
    if (!accounts) return '...';
    return accounts.find(acc => acc.id === accountId)?.name || 'N/A';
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

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
  }

  const isLoading = isLoadingDeals || isLoadingAccounts;
  const error = dealsError || accountsError;
  const canAdd = user?.role === 'Sales Executive' || user?.role === 'Sales Manager' || user?.role === 'Admin' || user?.role === 'Super Admin';

  return (
    <>
      <div className="flex justify-end">
        {canAdd && (
          <Button onClick={() => setIsAddDealDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Deal
          </Button>
        )}
      </div>
      
      <AddDealDialog 
        open={isAddDealDialogOpen} 
        onOpenChange={setIsAddDealDialogOpen}
        accounts={accounts || []}
      />

      <Card>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Deal Name</TableHead>
                <TableHead>Account</TableHead>
                <TableHead>Stage</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead className="hidden md:table-cell">Close Date</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {isLoading && (
                <TableRow>
                    <TableCell colSpan={5} className="text-center">
                    <div className="flex justify-center items-center p-4">
                        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                        <span className="ml-2">Loading deals...</span>
                    </div>
                    </TableCell>
                </TableRow>
                )}
                {!isLoading && deals && deals.length > 0 ? (
                deals.map((deal) => (
                    <TableRow key={deal.id}>
                    <TableCell>
                        <div className="font-medium">{deal.name}</div>
                    </TableCell>
                    <TableCell>{getAccountName(deal.accountId)}</TableCell>
                    <TableCell>
                        <Badge variant="secondary">{deal.stage}</Badge>
                    </TableCell>
                    <TableCell>{formatCurrency(deal.amount)}</TableCell>
                    <TableCell className="hidden md:table-cell">{formatDate(deal.closeDate)}</TableCell>
                    </TableRow>
                ))
                ) : (
                !isLoading && (
                    <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center">
                        No deals found.
                    </TableCell>
                    </TableRow>
                )
                )}
                {error && (
                <TableRow>
                    <TableCell colSpan={5} className="text-center text-destructive">
                        There was an issue loading deals. Ensure you have permission to view this data.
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

    