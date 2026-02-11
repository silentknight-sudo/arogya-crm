'use client';

import { AppSidebar } from "@/app/components/sidebar";
import { AppHeader } from "@/app/components/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { useAppUser } from "@/hooks/use-app-user";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";
import { useUser } from "@/firebase";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user: appUser } = useAppUser();
  const { user: authUser, isUserLoading: isAuthLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    // Redirect logic should ONLY depend on the authentication state.
    // If auth check is done and there's no user, then redirect.
    if (!isAuthLoading && !authUser) {
      router.replace("/");
    }
  }, [authUser, isAuthLoading, router]);

  // We are "loading" if the auth state is loading, OR if we are authenticated
  // but the app user profile (which includes the role) hasn't been resolved yet.
  // We determine this by checking for the existence of `appUser`.
  const isLoading = isAuthLoading || !appUser;

  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  // If we have a user, render the dashboard.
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
