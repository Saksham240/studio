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
import {
  ArrowRight,
  Database,
  Users,
  Activity,
  CloudCog,
  Server,
  QrCode,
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

export default function Home() {
  return (
    <div className="space-y-8">
      <div className="p-8 rounded-lg bg-card border shadow-sm">
        <h1 className="font-headline text-3xl font-bold tracking-tight text-primary">
          Welcome to FirebaseZen
        </h1>
        <p className="mt-2 text-muted-foreground">
          Explore the power of Firebase. This application is a demonstration of
          various Firebase features integrated seamlessly with Next.js.
        </p>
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
