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
import { AddAccountDialog } from './add-account-dialog';
import { Account } from '@/lib/types';
import {
    Card,
    CardContent,
  } from '@/components/ui/card';

export function AccountsClientPage() {
  const { user } = useAppUser();
  const firestore = useFirestore();
  const [isAddAccountDialogOpen, setIsAddAccountDialogOpen] = useState(false);

  const accountsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, 'users', user.uid, 'accounts'), orderBy('createdAt', 'desc'));
  }, [firestore, user]);

  const { data: accounts, isLoading, error } = useCollection<Account>(accountsQuery);
  
  const formatDate = (timestamp: any) => {
    if (!timestamp) return 'N/A';
    try {
      const date = timestamp.toDate();
      return new Intl.DateTimeFormat('en-US').format(date);
    } catch (e) {
      return 'Invalid Date';
    }
  }
  
  const canAdd = user?.role === 'Sales Executive' || user?.role === 'Sales Manager' || user?.role === 'Admin' || user?.role === 'Super Admin';

  return (
    <>
      <div className="flex justify-end">
        {canAdd && (
          <Button onClick={() => setIsAddAccountDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Account
          </Button>
        )}
      </div>
      
      <AddAccountDialog open={isAddAccountDialogOpen} onOpenChange={setIsAddAccountDialogOpen} />

      <Card>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="hidden md:table-cell">Website</TableHead>
                <TableHead className="hidden md:table-cell">Phone</TableHead>
                <TableHead className="hidden lg:table-cell">Created At</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {isLoading && (
                <TableRow>
                    <TableCell colSpan={5} className="text-center">
                    <div className="flex justify-center items-center p-4">
                        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                        <span className="ml-2">Loading accounts...</span>
                    </div>
                    </TableCell>
                </TableRow>
                )}
                {!isLoading && accounts && accounts.length > 0 ? (
                accounts.map((account) => (
                    <TableRow key={account.id}>
                    <TableCell>
                        <div className="font-medium">{account.name}</div>
                    </TableCell>
                    <TableCell>{account.type}</TableCell>
                    <TableCell className="hidden md:table-cell">
                        <a href={account.website} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                            {account.website}
                        </a>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{account.phone || 'N/A'}</TableCell>
                    <TableCell className="hidden lg:table-cell">{formatDate(account.createdAt)}</TableCell>
                    </TableRow>
                ))
                ) : (
                !isLoading && (
                    <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center">
                        No accounts found. Start by adding a new account.
                    </TableCell>
                    </TableRow>
                )
                )}
                {error && (
                <TableRow>
                    <TableCell colSpan={5} className="text-center text-destructive">
                        There was an issue loading accounts. Ensure you have permission to view this data.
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

    