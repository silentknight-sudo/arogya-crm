'use client';

import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { useAppUser } from '@/hooks/use-app-user';
import { collection, query, where } from 'firebase/firestore';
import { Lead, Deal, Order, Contact } from '@/lib/types';
import { StatCard } from '@/app/components/stat-card';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartTooltipContent } from '@/components/ui/chart';
import { PieChart, Pie, Cell, Legend, FunnelChart, Funnel, LabelList, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, Handshake, ShoppingCart, BookUser, Loader2 } from 'lucide-react';
import { useMemo } from 'react';
import { formatCurrency } from '@/lib/utils';

export function AnalyticsClientPage() {
    const { user } = useAppUser();
    const firestore = useFirestore();

    const canSeeAll = user?.role === 'Admin' || user?.role === 'Super Admin' || user?.role === 'Sales Manager' || user?.role === 'Finance Manager';

    // For managers/admins, we might want to show all data.
    // The current rules are user-scoped, so this will only show their own data unless rules are changed.
    // For now, we will query based on role. If they can see all, we remove the user-specific 'where' clause.
    const leadsQuery = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        const leadsCollection = collection(firestore, 'leads');
        if (canSeeAll) return query(leadsCollection);
        return query(leadsCollection, where('assignedTo', '==', user.uid));
    }, [firestore, user, canSeeAll]);

    const dealsQuery = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        const dealsCollection = collection(firestore, 'deals');
        if (canSeeAll) return query(dealsCollection);
        return query(dealsCollection, where('assignedTo', '==', user.uid));
    }, [firestore, user, canSeeAll]);

    const contactsQuery = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        const contactsCollection = collection(firestore, 'contacts');
        if (canSeeAll) return query(contactsCollection);
        return query(contactsCollection, where('assignedTo', '==', user.uid));
    }, [firestore, user, canSeeAll]);

    const ordersQuery = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        const ordersCollection = collection(firestore, 'orders');
        if (canSeeAll || user.role === 'Sales Executive') return query(ordersCollection);
        return query(ordersCollection, where('createdBy', '==', user.uid));
    }, [firestore, user, canSeeAll]);


    const { data: leads, isLoading: isLoadingLeads } = useCollection<Lead>(leadsQuery);
    const { data: deals, isLoading: isLoadingDeals } = useCollection<Deal>(dealsQuery);
    const { data: contacts, isLoading: isLoadingContacts } = useCollection<Contact>(contactsQuery);
    const { data: orders, isLoading: isLoadingOrders } = useCollection<Order>(ordersQuery);

    const isLoading = isLoadingLeads || isLoadingDeals || isLoadingContacts || isLoadingOrders;

    const leadSourceData = useMemo(() => {
        if (!leads) return [];
        const sourceCounts = leads.reduce((acc, lead) => {
            acc[lead.source] = (acc[lead.source] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        return Object.entries(sourceCounts).map(([name, value]) => ({ name, value }));
    }, [leads]);
    
    const dealStageData = useMemo(() => {
        if (!deals || deals.length === 0) return [];
        const stageOrder = ['Inquiry', 'Consultation', 'Negotiation', 'Closed'];
        const stageCounts = deals.reduce((acc, deal) => {
            acc[deal.stage] = (acc[deal.stage] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        return stageOrder.map((stage, i) => ({
            value: stageCounts[stage] || 0,
            name: stage,
            fill: `var(--color-chart-${i + 1})`,
        }));
    }, [deals]);

    const totalRevenue = useMemo(() => {
        if (!orders) return 0;
        return orders.reduce((acc, order) => acc + order.totalAmount, 0);
    }, [orders]);
    
    const COLORS = ["var(--color-chart-1)", "var(--color-chart-2)", "var(--color-chart-3)", "var(--color-chart-4)", "var(--color-chart-5)"];

    if (isLoading) {
        return (
            <div className="flex h-64 w-full items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin" />
                <span className="ml-2">Loading analytics...</span>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatCard title="Total Leads" value={String(leads?.length ?? 0)} description="All potential customers" icon={<Users className="h-4 w-4 text-muted-foreground" />} />
                <StatCard title="Total Contacts" value={String(contacts?.length ?? 0)} description="Qualified individuals" icon={<BookUser className="h-4 w-4 text-muted-foreground" />} />
                <StatCard title="Open Deals" value={String(deals?.filter(d => d.stage !== 'Closed').length ?? 0)} description="Active sales opportunities" icon={<Handshake className="h-4 w-4 text-muted-foreground" />} />
                <StatCard title="Total Revenue" value={formatCurrency(totalRevenue)} description="From all successful orders" icon={<ShoppingCart className="h-4 w-4 text-muted-foreground" />} />
            </div>
            
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-7">
                <Card className="lg:col-span-3">
                    <CardHeader>
                        <CardTitle>Lead Sources</CardTitle>
                        <CardDescription>Where your leads are coming from.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {leadSourceData.length > 0 ? (
                            <ResponsiveContainer width="100%" height={300}>
                                <PieChart>
                                    <Pie data={leadSourceData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                                        {leadSourceData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip content={<ChartTooltipContent hideLabel />} />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="flex h-[300px] items-center justify-center text-muted-foreground">No lead data available.</div>
                        )}
                    </CardContent>
                </Card>

                <Card className="lg:col-span-4">
                    <CardHeader>
                        <CardTitle>Sales Funnel</CardTitle>
                        <CardDescription>Your deal progression pipeline.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {dealStageData.length > 0 ? (
                            <ResponsiveContainer width="100%" height={300}>
                                <FunnelChart>
                                    <Tooltip />
                                    <Funnel dataKey="value" data={dealStageData} isAnimationActive>
                                        <LabelList position="right" fill="hsl(var(--foreground))" stroke="none" dataKey="name" />
                                    </Funnel>
                                </FunnelChart>
                            </ResponsiveContainer>
                        ) : (
                             <div className="flex h-[300px] items-center justify-center text-muted-foreground">No deal data available.</div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
