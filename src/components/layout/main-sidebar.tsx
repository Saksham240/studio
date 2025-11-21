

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
  Camera,
  ClipboardList,
  UserCheck,
  LayoutDashboard,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/attendance", label: "Attendance", icon: CalendarCheck },
  { href: "/auth", label: "Authentication", icon: Users },
  { href: "/firestore", label: "Data Storage", icon: Database },
  { href: "/realtime", label: "Realtime Updates", icon: Activity },
  { href: "/functions", label: "Cloud Functions", icon: CloudCog },
  { href: "/hosting", label: "Hosting", icon: Server },
  { href: "/qrcode", label: "QR Codes", icon: QrCode },
];

const studentNavItems = [
    { href: "/student/login", label: "Student Login", icon: User },
    { href: "/student/mark-attendance", label: "Mark Attendance", icon: Camera },
    { href: "/auth/face-id-setup", label: "Face ID Setup", icon: UserCheck },
]

const facultyNavItems = [
    { href: "/faculty/login", label: "Faculty Login", icon: GraduationCap },
    { href: "/faculty/mark-attendance", label: "Generate QR", icon: QrCode },
    { href: "/faculty/view-attendance", label: "View Attendance", icon: ClipboardList },
]

const authNavItems = [
    { href: "/auth/biometric-register", label: "Biometric Setup", icon: Fingerprint },
]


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
          <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === "/"}
                tooltip="Home"
              >
                <Link href="/">
                  <Home />
                  <span>Home</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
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
        
        <SidebarMenu>
            <p className="text-xs text-muted-foreground px-4 py-2 font-medium">Student</p>
             {studentNavItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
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
        
        <SidebarMenu>
            <p className="text-xs text-muted-foreground px-4 py-2 font-medium">Faculty</p>
             {facultyNavItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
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
        
        <SidebarMenu>
            <p className="text-xs text-muted-foreground px-4 py-2 font-medium">Authentication</p>
             {authNavItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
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
