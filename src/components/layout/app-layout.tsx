"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { SidebarProvider, Sidebar, SidebarInset } from "@/components/ui/sidebar";
import { MainSidebar } from "@/components/layout/main-sidebar";
import { MainHeader } from "@/components/layout/main-header";
import { useUser } from "@/firebase";
import { Loader2 } from "lucide-react";

const publicRoutes = [
  "/",
  "/student/login",
  "/faculty/login",
  "/auth/biometric-register",
  "/auth/face-id-setup",
];

function AuthProvider({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (isUserLoading) {
      return; // Wait for user status to be determined
    }

    const isPublicRoute = publicRoutes.includes(pathname);

    if (!user && !isPublicRoute) {
      router.push("/"); // Redirect to landing if not logged in and not on a public page
    } else if (user && isPublicRoute && pathname !== "/") {
       router.push("/dashboard"); // Redirect logged-in users from login pages to dashboard
    }

  }, [user, isUserLoading, pathname, router]);

  if (isUserLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  const isPublicRoute = publicRoutes.includes(pathname);
  if (!user && !isPublicRoute) {
    // While redirecting, show a loader
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }
  
  if (isPublicRoute && !user) {
    return <>{children}</>;
  }


  return (
      <SidebarProvider>
        <Sidebar>
          <MainSidebar />
        </Sidebar>
        <SidebarInset>
          <div className="flex flex-col h-svh">
            <MainHeader />
            <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
              {children}
            </main>
          </div>
        </SidebarInset>
      </SidebarProvider>
  );
}


export function AppLayout({ children }: { children: React.ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>;
}
