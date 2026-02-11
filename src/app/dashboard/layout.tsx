'use client';

import { AppSidebar } from "@/app/components/sidebar";
import { AppHeader } from "@/app/components/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { useAppUser } from "@/hooks/use-app-user";
import { useUser as useAuthUser } from '@/firebase'; // Import the auth user hook
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user: appUser, isLoading: isAppUserLoading } = useAppUser();
  const { user: authUser, isUserLoading: isAuthUserLoading } = useAuthUser();
  const router = useRouter();

  useEffect(() => {
    // We are no longer loading the initial auth state, and there is no authenticated user.
    // This is a definitive "logged out" state, so we redirect to the login page.
    if (!isAuthUserLoading && !authUser) {
      router.replace("/");
    }
  }, [authUser, isAuthUserLoading, router]);

  // We are in a loading state if the initial auth check is running, OR if we have an
  // authenticated user but are still fetching their complete profile from the database.
  const isLoading = isAuthUserLoading || isAppUserLoading;

  // While loading, show a spinner.
  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }
  
  // If loading is complete but we still don't have the full `appUser` object,
  // it means the profile is likely being created for the first time. We continue
  // to show a loader to prevent the UI from flashing or looping. The `useEffect`
  // above will handle the redirect if the user is truly unauthenticated.
  if (!appUser) {
      return (
          <div className="flex h-screen w-full items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin" />
          </div>
      );
  }

  // If we have a user and are not loading, render the full dashboard.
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
