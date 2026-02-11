import {
  Activity,
  ArrowUpRight,
  CircleDollarSign,
  Handshake,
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
import { formatCurrency } from '@/lib/utils';

export default function Dashboard() {
  return (
    <div className="flex flex-1 flex-col gap-4 md:gap-8">
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(45231.89)}
          description="+20.1% from last month"
          icon={<CircleDollarSign className="h-4 w-4 text-muted-foreground" />}
        />
        <StatCard
          title="New Leads"
          value="+2,350"
          description="+180.1% from last month"
          icon={<Users className="h-4 w-4 text-muted-foreground" />}
        />
        <StatCard
          title="Deals Closed"
          value="+12,234"
          description="+19% from last month"
          icon={<Handshake className="h-4 w-4 text-muted-foreground" />}
        />
        <StatCard
          title="Active Campaigns"
          value="5"
          description="+2 since last week"
          icon={<Activity className="h-4 w-4 text-muted-foreground" />}
        />
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle className="font-headline">Recent Transactions</CardTitle>
              <CardDescription>
                Recent transactions from your store.
              </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="#">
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
                    Type
                  </TableHead>
                  <TableHead className="hidden xl:table-cell">
                    Status
                  </TableHead>
                  <TableHead className="hidden md:table-cell lg:table-cell">Date</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <div className="font-medium">Liam Johnson</div>
                    <div className="hidden text-sm text-muted-foreground md:inline">
                      liam@example.com
                    </div>
                  </TableCell>
                  <TableCell className="hidden xl:table-cell">Sale</TableCell>
                  <TableCell className="hidden xl:table-cell">
                    <Badge className="text-xs" variant="outline">
                      Approved
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell lg:table-cell">
                    2023-06-23
                  </TableCell>
                  <TableCell className="text-right">{formatCurrency(250.00)}</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>
                        <div className="font-medium">Olivia Smith</div>
                        <div className="hidden text-sm text-muted-foreground md:inline">
                        olivia@example.com
                        </div>
                    </TableCell>
                    <TableCell className="hidden xl:table-cell">
                        Refund
                    </TableCell>
                    <TableCell className="hidden xl:table-cell">
                        <Badge className="text-xs" variant="destructive">
                        Declined
                        </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell lg:table-cell">
                        2023-06-24
                    </TableCell>
                    <TableCell className="text-right">{formatCurrency(150.00)}</TableCell>
                </TableRow>
                 <TableRow>
                    <TableCell>
                        <div className="font-medium">Noah Williams</div>
                        <div className="hidden text-sm text-muted-foreground md:inline">
                        noah@example.com
                        </div>
                    </TableCell>
                    <TableCell className="hidden xl:table-cell">
                        Sale
                    </TableCell>
                    <TableCell className="hidden xl:table-cell">
                        <Badge className="text-xs" variant="outline">
                        Approved
                        </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell lg:table-cell">
                        2023-06-25
                    </TableCell>
                    <TableCell className="text-right">{formatCurrency(350.00)}</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>
                        <div className="font-medium">Emma Brown</div>
                        <div className="hidden text-sm text-muted-foreground md:inline">
                        emma@example.com
                        </div>
                    </TableCell>
                    <TableCell className="hidden xl:table-cell">
                        Subscription
                    </TableCell>
                    <TableCell className="hidden xl:table-cell">
                        <Badge className="text-xs" variant="outline">
                        Approved
                        </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell lg:table-cell">
                        2023-06-26
                    </TableCell>
                    <TableCell className="text-right">{formatCurrency(450.00)}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Sales Pipeline</CardTitle>
            <CardDescription>
              Your sales funnel for this quarter.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SalesChart />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
