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
import { AddLeadDialog } from './add-lead-dialog';
import { Lead } from '@/lib/types';

export function LeadsClientPage() {
  const { user } = useAppUser();
  const firestore = useFirestore();
  const [isAddLeadDialogOpen, setIsAddLeadDialogOpen] = useState(false);

  const leadsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, 'users', user.uid, 'leads'), orderBy('createdAt', 'desc'));
  }, [firestore, user]);

  const { data: leads, isLoading, error } = useCollection<Lead>(leadsQuery);
  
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
          <Button onClick={() => setIsAddLeadDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Lead
          </Button>
        )}
      </div>
      
      <AddLeadDialog open={isAddLeadDialogOpen} onOpenChange={setIsAddLeadDialogOpen} />

      <div className="border rounded-lg bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead className="hidden md:table-cell">Phone</TableHead>
              <TableHead className="hidden md:table-cell">Source</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden lg:table-cell">Created At</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading && (
              <TableRow>
                <TableCell colSpan={6} className="text-center">
                  <div className="flex justify-center items-center p-4">
                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                    <span className="ml-2">Loading leads...</span>
                  </div>
                </TableCell>
              </TableRow>
            )}
            {!isLoading && leads && leads.length > 0 ? (
              leads.map((lead) => (
                <TableRow key={lead.id}>
                  <TableCell>
                    <div className="font-medium">{lead.firstName} {lead.lastName}</div>
                  </TableCell>
                  <TableCell>{lead.email}</TableCell>
                  <TableCell className="hidden md:table-cell">{lead.phone || 'N/A'}</TableCell>
                  <TableCell className="hidden md:table-cell">{lead.source}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{lead.status}</Badge>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">{formatDate(lead.createdAt)}</TableCell>
                </TableRow>
              ))
            ) : (
              !isLoading && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center h-24">
                    No leads found.
                  </TableCell>
                </TableRow>
              )
            )}
            {error && (
               <TableRow>
                  <TableCell colSpan={6} className="text-center text-destructive">
                    There was an issue loading leads. Ensure you have permission to view this data.
                  </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </>
  );
}

    