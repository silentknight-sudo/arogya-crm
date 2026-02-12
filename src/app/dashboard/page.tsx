'use client';

import {
  Activity,
  ArrowUpRight,
  CircleDollarSign,
  Handshake,
  Loader2,
  Users,
} from 'lucide-react';
import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { StatCard } from '@/app/components/stat-card';
import { SalesChart } from '@/app/components/sales-chart';
import { formatCurrency, formatDate } from '@/lib/utils';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { Order, Lead, Deal } from '@/lib/types';
import { useAppUser } from '@/hooks/use-app-user';
import { useMemo } from 'react';

export default function Dashboard() {
    const { user } = useAppUser();
    const firestore = useFirestore();

    // Fetch recent 5 orders (global collection)
    const ordersQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'orders'), orderBy('createdAt', 'desc'), limit(5));
    }, [firestore]);
    const { data: recentOrders, isLoading: isLoadingOrders } = useCollection<Order>(ordersQuery);

    // Fetch user-specific data for stats
    const leadsQuery = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        return query(collection(firestore, 'users', user.uid, 'leads'));
    }, [firestore, user]);
    const { data: leads, isLoading: isLoadingLeads } = useCollection<Lead>(leadsQuery);

    const dealsQuery = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        return query(collection(firestore, 'users', user.uid, 'deals'));
    }, [firestore, user]);
    const { data: deals, isLoading: isLoadingDeals } = useCollection<Deal>(dealsQuery);

    const allOrdersQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'orders'));
    }, [firestore]);
    const { data: allOrders, isLoading: isLoadingAllOrders } = useCollection<Order>(allOrdersQuery);

    const totalRevenue = useMemo(() => {
        if (!allOrders) return 0;
        return allOrders.reduce((sum, order) => sum + order.totalAmount, 0);
    }, [allOrders]);

    const dealsClosed = useMemo(() => {
      if (!deals) return 0;
      return deals.filter(deal => deal.stage === 'Closed').length;
    }, [deals]);

    const dealStageData = useMemo(() => {
        if (!deals || deals.length === 0) return [];
        const stageOrder = ['Inquiry', 'Consultation', 'Negotiation', 'Closed'];
        const stageCounts = deals.reduce((acc, deal) => {
            acc[deal.stage] = (acc[deal.stage] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        return stageOrder.map(stage => ({
            stage: stage,
            value: stageCounts[stage] || 0,
        }));
    }, [deals]);

    const isLoading = isLoadingLeads || isLoadingDeals || isLoadingAllOrders || isLoadingOrders;

  return (
    <div className="flex flex-1 flex-col gap-4 md:gap-8">
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value={isLoading ? "..." : formatCurrency(totalRevenue)}
          description="All-time revenue"
          icon={<CircleDollarSign className="h-4 w-4 text-muted-foreground" />}
        />
        <StatCard
          title="New Leads"
          value={isLoading ? "..." : String(leads?.length ?? 0)}
          description="Your total leads"
          icon={<Users className="h-4 w-4 text-muted-foreground" />}
        />
        <StatCard
          title="Deals Closed"
          value={isLoading ? "..." : String(dealsClosed)}
          description="Your closed deals"
          icon={<Handshake className="h-4 w-4 text-muted-foreground" />}
        />
        <StatCard
          title="Active Campaigns"
          value="5"
          description="This is a static value"
          icon={<Activity className="h-4 w-4 text-muted-foreground" />}
        />
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle className="font-headline">Recent Transactions</CardTitle>
              <CardDescription>
                Most recent sales across the company.
              </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="/dashboard/orders">
                View All
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead className="hidden xl:table-cell">
                    Status
                  </TableHead>
                  <TableHead className="hidden md:table-cell lg:table-cell">Date</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading && (
                    <TableRow>
                        <TableCell colSpan={4} className="text-center">
                            <Loader2 className="mx-auto h-6 w-6 animate-spin"/>
                        </TableCell>
                    </TableRow>
                )}
                {!isLoading && recentOrders && recentOrders.length > 0 ? (
                    recentOrders.map(order => (
                        <TableRow key={order.id}>
                            <TableCell>
                                <div className="font-medium">{order.customerName}</div>
                                <div className="hidden text-sm text-muted-foreground md:inline">
                                {order.customerEmail}
                                </div>
                            </TableCell>
                            <TableCell className="hidden xl:table-cell">
                                <Badge className="text-xs" variant="outline">
                                {order.status}
                                </Badge>
                            </TableCell>
                            <TableCell className="hidden md:table-cell lg:table-cell">
                                {formatDate(order.createdAt)}
                            </TableCell>
                            <TableCell className="text-right">{formatCurrency(order.totalAmount)}</TableCell>
                        </TableRow>
                    ))
                ) : (
                    !isLoading && (
                        <TableRow>
                            <TableCell colSpan={4} className="h-24 text-center">
                                No recent transactions found.
                            </TableCell>
                        </TableRow>
                    )
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Your Sales Pipeline</CardTitle>
            <CardDescription>
              Distribution of your personal deals.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
                <div className="flex h-[250px] w-full items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin" />
                </div>
            ) : (
                <SalesChart data={dealStageData} />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
