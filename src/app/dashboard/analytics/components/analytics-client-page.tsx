'use client';

import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { useAppUser } from '@/hooks/use-app-user';
import { collection, query } from 'firebase/firestore';
import { Lead, Deal, Order, Contact } from '@/lib/types';
import { StatCard } from '@/app/components/stat-card';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartTooltipContent } from '@/components/ui/chart';
import { PieChart, Pie, Cell, Legend, FunnelChart, Funnel, LabelList, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, Handshake, ShoppingCart, BookUser, Loader2 } from 'lucide-react';
import { useMemo } from 'react';

export function AnalyticsClientPage() {
    const { user } = useAppUser();
    const firestore = useFirestore();

    // Note: For non-admin roles, these queries will only return data they have access to,
    // which might be limited to their own documents. The charts will reflect this.
    // A true multi-tenant analytics view would require more complex queries or data aggregation.

    const leadsQuery = useMemoFirebase(() => !firestore || !user ? null : query(collection(firestore, 'users', user.uid, 'leads')), [firestore, user]);
    const dealsQuery = useMemoFirebase(() => !firestore || !user ? null : query(collection(firestore, 'users', user.uid, 'deals')), [firestore, user]);
    const contactsQuery = useMemoFirebase(() => !firestore || !user ? null : query(collection(firestore, 'users', user.uid, 'contacts')), [firestore, user]);
    const ordersQuery = useMemoFirebase(() => !firestore ? null : query(collection(firestore, 'orders')), [firestore]);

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
        if (!deals) return [];
        const stageOrder = ['Inquiry', 'Consultation', 'Negotiation', 'Closed'];
        return stageOrder.map((stage, i) => ({
            value: deals.filter(d => d.stage === stage).length,
            name: stage,
            fill: `var(--color-chart-${i + 1})`,
        })).filter(d => d.value > 0);
    }, [deals]);

    const totalRevenue = useMemo(() => {
        if (!orders) return 0;
        return orders.reduce((acc, order) => acc + order.totalAmount, 0);
    }, [orders]);

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
    }
    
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

    