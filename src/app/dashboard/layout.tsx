'use client';

import { AppSidebar } from "@/app/components/sidebar";
import { AppHeader } from "@/app/components/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { useAppUser } from "@/hooks/use-app-user";
import { useUser as useAuthUser } from '@/firebase';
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
    // This effect handles definitively logged-out users.
    // If the initial auth check is done AND there is no authUser,
    // then we are certain the user is logged out.
    if (!isAuthUserLoading && !authUser) {
      router.replace("/");
    }
  }, [authUser, isAuthUserLoading, router]);

  // Determine the overall loading state. We are loading if:
  // 1. The initial Firebase Auth check is running.
  // 2. We have an authenticated user, but we are still fetching their profile from Firestore.
  const isLoading = isAuthUserLoading || isAppUserLoading;

  // While loading, or if we have an authUser but are still waiting for the
  // full appUser profile (which includes the role), show a full-screen spinner.
  // This prevents the redirect loop by ensuring we don't try to render the dashboard
  // with incomplete user data.
  if (isLoading || !appUser || !appUser.role) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  // If loading is complete and we have the full `appUser` object, render the dashboard.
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
