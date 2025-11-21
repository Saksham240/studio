
"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Database,
  Users,
  Activity,
  CloudCog,
  Server,
  QrCode,
  Download,
} from "lucide-react";

const features = [
  {
    title: "Authentication",
    description: "User sign-up and login.",
    href: "/auth",
    icon: Users,
  },
  {
    title: "Data Storage",
    description: "Cloud-native NoSQL database.",
    href: "/firestore",
    icon: Database,
  },
  {
    title: "Realtime Updates",
    description: "Sync data in realtime.",
    href: "/realtime",
    icon: Activity,
  },
  {
    title: "Cloud Functions",
    description: "Run serverless backend code.",
    href: "/functions",
    icon: CloudCog,
  },
  {
    title: "Hosting",
    description: "Deploy web apps fast.",
    href: "/hosting",
    icon: Server,
  },
  {
    title: "Dynamic QR Codes",
    description: "Generate and track QR codes.",
    href: "/qrcode",
    icon: QrCode,
  },
];

export default function DashboardPage() {
  const [appQrCodeUrl, setAppQrCodeUrl] = useState("");

  useEffect(() => {
    const generateQrCode = () => {
        if (typeof window !== 'undefined') {
            const currentUrl = window.location.origin;
            const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(currentUrl)}`;
            setAppQrCodeUrl(qrUrl);
        }
    };
    generateQrCode();
  }, []);


  return (
    <div className="space-y-8">
      <div className="p-8 rounded-lg bg-card border shadow-sm flex justify-between items-center">
        <div>
            <h1 className="font-headline text-3xl font-bold tracking-tight text-primary">
              Welcome to GEHU Smart Attendance System
            </h1>
            <p className="mt-2 text-muted-foreground">
              This is a smart attendance system built with Firebase and Next.js.
            </p>
        </div>
        {appQrCodeUrl && (
            <div className="text-center p-4 border rounded-lg ml-8 hidden lg:block">
                <Image src={appQrCodeUrl} alt="App QR Code" width={100} height={100} />
                <p className="text-xs text-muted-foreground mt-2">Scan to open on mobile</p>
            </div>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Card key={feature.title} className="flex flex-col">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription>{feature.description}</CardDescription>
            </CardContent>
            <CardFooter>
              <Button asChild variant="secondary" className="w-full">
                <Link href={feature.href}>
                  Explore <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
