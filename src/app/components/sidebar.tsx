'use client';

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Users,
  BookUser,
  Building,
  Handshake,
  Package,
  ShoppingCart,
  Megaphone,
  LifeBuoy,
  Warehouse,
  CircleDollarSign,
  BarChart,
  Settings,
  BotMessageSquare,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function AppSidebar() {
  const pathname = usePathname();

  const menuItems = [
    { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/dashboard/leads', icon: Users, label: 'Leads' },
    { href: '/dashboard/contacts', icon: BookUser, label: 'Contacts' },
    { href: '/dashboard/accounts', icon: Building, label: 'Accounts' },
    { href: '/dashboard/deals', icon: Handshake, label: 'Deals' },
    {
      label: 'Sales',
      isGroup: true,
      items: [
        { href: '/dashboard/products', icon: Package, label: 'Products' },
        { href: '/dashboard/orders', icon: ShoppingCart, label: 'Orders' },
        { href: '/dashboard/inventory', icon: Warehouse, label: 'Inventory' },
        { href: '/dashboard/finance', icon: CircleDollarSign, label: 'Finance' },
      ],
    },
    {
      label: 'Engagement',
      isGroup: true,
      items: [
        { href: '/dashboard/marketing', icon: Megaphone, label: 'Marketing' },
        { href: '/dashboard/support', icon: LifeBuoy, label: 'Support' },
        { href: '/dashboard/analytics', icon: BarChart, label: 'Analytics' },
      ],
    },
  ];

  return (
    <Sidebar>
      <SidebarHeader className="p-2">
        <Link href="/dashboard" className="font-headline text-2xl font-bold p-2 block">
          ArogyaCRM
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item, index) =>
            item.isGroup ? (
              <SidebarGroup key={index}>
                <SidebarGroupLabel>{item.label}</SidebarGroupLabel>
                <SidebarGroupContent>
                  {item.items?.map((subItem) => (
                    <SidebarMenuItem key={subItem.href}>
                      <SidebarMenuButton
                        asChild
                        isActive={pathname === subItem.href}
                        tooltip={subItem.label}
                      >
                        <Link href={subItem.href}>
                          <subItem.icon />
                          <span>{subItem.label}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarGroupContent>
              </SidebarGroup>
            ) : (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <Link href={item.href!}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          )}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
         <SidebarMenu>
            <SidebarMenuItem>
               <SidebarMenuButton asChild isActive={pathname.startsWith('/dashboard/marketing')} tooltip="AI Campaign Generator">
                  <Link href="/dashboard/marketing">
                     <BotMessageSquare />
                     <span>AI Generator</span>
                  </Link>
               </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
               <SidebarMenuButton asChild isActive={pathname.startsWith('/dashboard/settings')} tooltip="Settings">
                  <Link href="#">
                     <Settings />
                     <span>Settings</span>
                  </Link>
               </SidebarMenuButton>
            </SidebarMenuItem>
         </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
