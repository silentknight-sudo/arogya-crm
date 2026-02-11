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
  UserCog,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppUser } from '@/hooks/use-app-user';

export function AppSidebar() {
  const pathname = usePathname();
  const { user } = useAppUser();

  const allMenuItems = [
    { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/dashboard/leads', icon: Users, label: 'Leads' },
    { href: '/dashboard/contacts', icon: BookUser, label: 'Contacts' },
    { href: '/dashboard/accounts', icon: Building, label: 'Accounts' },
    { href: '/dashboard/deals', icon: Handshake, label: 'Deals' },
    {
      label: 'Sales & Inventory',
      isGroup: true,
      items: [
        { href: '/dashboard/products', icon: Package, label: 'Products' },
        { href: '/dashboard/orders', icon: ShoppingCart, label: 'Orders' },
        { href: '/dashboard/inventory', icon: Warehouse, label: 'Inventory' },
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
     {
      label: 'Management',
      isGroup: true,
      items: [
          { href: '/dashboard/finance', icon: CircleDollarSign, label: 'Finance' },
      ],
    },
  ];

  const adminMenuItems = [
    {
        label: 'Administration',
        isGroup: true,
        items: [
            { href: '/dashboard/user-management', icon: UserCog, label: 'User Management' },
        ],
    },
  ];

  const rolePermissions: Record<string, string[]> = {
    'Sales Manager': ['/dashboard', '/dashboard/leads', '/dashboard/contacts', '/dashboard/accounts', '/dashboard/deals', '/dashboard/orders', '/dashboard/analytics', '/dashboard/support'],
    'Sales Executive': ['/dashboard', '/dashboard/leads', '/dashboard/contacts', '/dashboard/accounts', '/dashboard/deals', '/dashboard/orders', '/dashboard/support'],
    'Marketing Manager': ['/dashboard', '/dashboard/marketing', '/dashboard/analytics', '/dashboard/leads', '/dashboard/contacts'],
    'Customer Support Agent': ['/dashboard', '/dashboard/support', '/dashboard/contacts', '/dashboard/accounts', '/dashboard/orders'],
    'Finance Manager': ['/dashboard', '/dashboard/finance', '/dashboard/orders', '/dashboard/deals', '/dashboard/analytics'],
    'Inventory Manager': ['/dashboard', '/dashboard/inventory', '/dashboard/products', '/dashboard/orders'],
  };

  const getVisibleMenuItems = (role?: string) => {
      if (!role) return [];
      
      let baseItems: any[] = [];
      if (role === 'Super Admin') {
          baseItems = [...allMenuItems, ...adminMenuItems];
      } else if (role === 'Admin') {
          baseItems = allMenuItems;
      } else {
        const allowedPaths = rolePermissions[role] || [];
        const filterItem = (item: any) => allowedPaths.includes(item.href);

        baseItems = allMenuItems.map((item: any) => {
            if (item.isGroup) {
                const filteredSubItems = item.items?.filter(filterItem);
                if (filteredSubItems && filteredSubItems.length > 0) {
                    return { ...item, items: filteredSubItems };
                }
                return null;
            }
            return filterItem(item) ? item : null;
        }).filter(Boolean);
      }
      return baseItems;
  }

  const menuItems = getVisibleMenuItems(user?.role);


  return (
    <Sidebar>
      <SidebarHeader className="p-2">
        <Link href="/dashboard" className="font-headline text-2xl font-bold p-2 block">
          ArogyaCRM
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) =>
            item.isGroup ? (
              <SidebarGroup key={item.label}>
                <SidebarGroupLabel>{item.label}</SidebarGroupLabel>
                <SidebarGroupContent>
                  {item.items?.map((subItem: any) => (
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
               <SidebarMenuButton asChild isActive={pathname === '/dashboard/settings'} tooltip="Settings">
                  <Link href="/dashboard/settings">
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
