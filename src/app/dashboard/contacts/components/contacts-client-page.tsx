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
import { AddContactDialog } from './add-contact-dialog';
import { Contact, Account } from '@/lib/types';
import {
    Card,
    CardContent,
  } from '@/components/ui/card';

export function ContactsClientPage() {
  const { user } = useAppUser();
  const firestore = useFirestore();
  const [isAddContactDialogOpen, setIsAddContactDialogOpen] = useState(false);

  const contactsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, 'users', user.uid, 'contacts'), orderBy('createdAt', 'desc'));
  }, [firestore, user]);

  const accountsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, 'users', user.uid, 'accounts'), orderBy('name', 'asc'));
  }, [firestore, user]);

  const { data: contacts, isLoading: isLoadingContacts, error: contactsError } = useCollection<Contact>(contactsQuery);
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

  const isLoading = isLoadingContacts || isLoadingAccounts;
  const error = contactsError || accountsError;
  const canAdd = user?.role === 'Sales Executive' || user?.role === 'Sales Manager' || user?.role === 'Admin' || user?.role === 'Super Admin';

  return (
    <>
      <div className="flex justify-end">
        {canAdd && (
          <Button onClick={() => setIsAddContactDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Contact
          </Button>
        )}
      </div>
      
      <AddContactDialog 
        open={isAddContactDialogOpen} 
        onOpenChange={setIsAddContactDialogOpen}
        accounts={accounts || []}
      />

      <Card>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead className="hidden md:table-cell">Phone</TableHead>
                <TableHead className="hidden md:table-cell">Account</TableHead>
                <TableHead className="hidden lg:table-cell">Created At</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {isLoading && (
                <TableRow>
                    <TableCell colSpan={5} className="text-center">
                    <div className="flex justify-center items-center p-4">
                        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                        <span className="ml-2">Loading contacts...</span>
                    </div>
                    </TableCell>
                </TableRow>
                )}
                {!isLoading && contacts && contacts.length > 0 ? (
                contacts.map((contact) => (
                    <TableRow key={contact.id}>
                    <TableCell>
                        <div className="font-medium">{contact.firstName} {contact.lastName}</div>
                    </TableCell>
                    <TableCell>{contact.email}</TableCell>
                    <TableCell className="hidden md:table-cell">{contact.phone || 'N/A'}</TableCell>
                    <TableCell className="hidden md:table-cell">{getAccountName(contact.accountId)}</TableCell>
                    <TableCell className="hidden lg:table-cell">{formatDate(contact.createdAt)}</TableCell>
                    </TableRow>
                ))
                ) : (
                !isLoading && (
                    <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center">
                        No contacts found.
                    </TableCell>
                    </TableRow>
                )
                )}
                {error && (
                <TableRow>
                    <TableCell colSpan={5} className="text-center text-destructive">
                        There was an issue loading contacts. Ensure you have permission to view this data.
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

    