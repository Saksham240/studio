
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import {
  Database,
  Users,
  Activity,
  CloudCog,
  Server,
  QrCode,
  Home,
  Flame,
  User,
  GraduationCap,
  CalendarCheck,
  Fingerprint,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/attendance", label: "Attendance", icon: CalendarCheck },
  { href: "/auth", label: "Authentication", icon: Users },
  { href: "/firestore", label: "Data Storage", icon: Database },
  { href: "/realtime", label: "Realtime Updates", icon: Activity },
  { href: "/functions", label: "Cloud Functions", icon: CloudCog },
  { href: "/hosting", label: "Hosting", icon: Server },
  { href: "/qrcode", label: "QR Codes", icon: QrCode },
  { href: "/student/login", label: "Student Login", icon: User },
  { href: "/faculty/login", label: "Faculty Login", icon: GraduationCap },
  { href: "/auth/biometric-register", label: "Biometric Setup", icon: Fingerprint },
];

export function MainSidebar() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <Link
          href="/"
          className="flex items-center gap-2.5 font-headline text-lg font-semibold text-primary"
        >
          <Flame className="text-accent h-7 w-7" />
          <span className="font-bold">GEHU Smart Attendance</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
