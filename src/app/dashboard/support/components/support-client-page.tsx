'use client';

import { useState } from 'react';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { useAppUser } from '@/hooks/use-app-user';
import { collection, query, orderBy, where } from 'firebase/firestore';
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
import { AddTicketDialog } from './add-ticket-dialog';
import { Ticket, Contact } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';

export function SupportClientPage() {
  const { user } = useAppUser();
  const firestore = useFirestore();
  const [isAddTicketDialogOpen, setIsAddTicketDialogOpen] = useState(false);

  // Support Agents and Admins can see all tickets.
  // Other roles (if they could access this page) would see tickets they created.
  const ticketsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    const canSeeAll = user.role === 'Customer Support Agent' || user.role === 'Admin' || user.role === 'Super Admin';
    
    if (canSeeAll) {
      return query(collection(firestore, 'tickets'), orderBy('createdAt', 'desc'));
    }
    // Fallback for other roles, though sidebar should prevent access.
    return query(collection(firestore, 'tickets'), where('createdBy', '==', user.uid), orderBy('createdAt', 'desc'));

  }, [firestore, user]);

  const contactsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    // Querying all contacts might be necessary for a support agent to find a customer.
    // However, this would require different rules. For now, we stick to the user's own contacts.
    // A better implementation might involve a global search function for contacts.
    return query(collection(firestore, 'users', user.uid, 'contacts'), orderBy('firstName', 'asc'));
  }, [firestore, user]);

  const { data: tickets, isLoading: isLoadingTickets, error: ticketsError } = useCollection<Ticket>(ticketsQuery);
  const { data: contacts, isLoading: isLoadingContacts, error: contactsError } = useCollection<Contact>(contactsQuery);
  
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

  const getPriorityBadgeVariant = (priority: 'High' | 'Medium' | 'Low') => {
    switch (priority) {
      case 'High':
        return 'destructive';
      case 'Medium':
        return 'secondary';
      case 'Low':
      default:
        return 'outline';
    }
  }

  const isLoading = isLoadingTickets || isLoadingContacts;
  const error = ticketsError || contactsError;
  const canAdd = user?.role === 'Customer Support Agent' || user?.role === 'Admin' || user?.role === 'Super Admin';

  return (
    <>
      <div className="flex justify-end">
        {canAdd && (
          <Button onClick={() => setIsAddTicketDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Ticket
          </Button>
        )}
      </div>
      
      <AddTicketDialog 
        open={isAddTicketDialogOpen} 
        onOpenChange={setIsAddTicketDialogOpen}
        contacts={contacts || []}
      />

      <Card>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Subject</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead className="hidden md:table-cell">Created At</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {isLoading && (
                <TableRow>
                    <TableCell colSpan={5} className="text-center">
                    <div className="flex justify-center items-center p-4">
                        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                        <span className="ml-2">Loading tickets...</span>
                    </div>
                    </TableCell>
                </TableRow>
                )}
                {!isLoading && tickets && tickets.length > 0 ? (
                tickets.map((ticket) => (
                    <TableRow key={ticket.id}>
                    <TableCell>
                        <div className="font-medium">{ticket.subject}</div>
                    </TableCell>
                    <TableCell>{getContactName(ticket.customerId)}</TableCell>
                    <TableCell>
                        <Badge variant="secondary">{ticket.status}</Badge>
                    </TableCell>
                    <TableCell>
                        <Badge variant={getPriorityBadgeVariant(ticket.priority)}>{ticket.priority}</Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{formatDate(ticket.createdAt)}</TableCell>
                    </TableRow>
                ))
                ) : (
                !isLoading && (
                    <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center">
                        No tickets found.
                    </TableCell>
                    </TableRow>
                )
                )}
                {error && (
                <TableRow>
                    <TableCell colSpan={5} className="text-center text-destructive">
                        There was an issue loading tickets. Ensure you have permission to view this data.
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
