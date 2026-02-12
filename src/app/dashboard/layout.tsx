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
  const { user: authUser, isUserLoading: isAuthUserLoadingFromAuth } = useAuthUser();
  const router = useRouter();

  useEffect(() => {
    // Redirect if the initial auth check is complete and there's no user.
    if (!isAuthUserLoadingFromAuth && !authUser) {
      router.replace("/");
    }
  }, [authUser, isAuthUserLoadingFromAuth, router]);

  // isAppUserLoading from useAppUser already combines auth and profile loading states.
  // We also need to ensure we don't render until we have a role, which indicates a complete profile.
  if (isAppUserLoading || !appUser?.role) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  // If loading is complete, we must have an appUser with a role, so render the dashboard.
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
