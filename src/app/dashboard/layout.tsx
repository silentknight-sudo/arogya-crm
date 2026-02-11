'use client';

import { AppSidebar } from "@/app/components/sidebar";
import { AppHeader } from "@/app/components/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { useAppUser } from "@/hooks/use-app-user";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user: appUser, isLoading } = useAppUser();
  const router = useRouter();

  useEffect(() => {
    // If auth/profile loading is finished and there's still no user,
    // it means they are not logged in or don't have a profile.
    // In either case, redirect to the login page.
    if (!isLoading && !appUser) {
      router.replace("/");
    }
  }, [appUser, isLoading, router]);

  // Show a loader while we are verifying auth and fetching the user profile.
  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }
  
  // This is an extra guard. If loading is done and there's no user,
  // we're about to redirect. Show a loader to prevent flashing of any content.
  if (!appUser) {
      return (
          <div className="flex h-screen w-full items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin" />
          </div>
      );
  }

  // If we have a user and are not loading, render the dashboard.
  return (
    <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
            <AppHeader />
            <main className="p-4 sm:p-6 lg:p-8 bg-background">
                {children}
            </main>
        </SidebarInset>
    </SidebarProvider>
  );
}
