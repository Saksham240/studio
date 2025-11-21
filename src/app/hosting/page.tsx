import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Image from "next/image";
import placeholderData from "@/lib/placeholder-images.json";

export default function HostingPage() {
    const worldMapImage = placeholderData.placeholderImages.find(p => p.id === "world-map");

    return (
        <div className="space-y-8">
            <div className="text-center">
                <h1 className="text-3xl font-bold font-headline">Firebase Hosting</h1>
                <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                    Production-grade web content hosting. With a single command, you can quickly deploy web apps and serve both static and dynamic content to a global CDN.
                </p>
            </div>
            <Card className="overflow-hidden border-0 shadow-lg">
                <CardContent className="p-0">
                    {worldMapImage && 
                        <Image
                            src={worldMapImage.imageUrl}
                            alt={worldMapImage.description}
                            width={1200}
                            height={600}
                            className="w-full object-cover aspect-[2/1]"
                            data-ai-hint={worldMapImage.imageHint}
                        />
                    }
                </CardContent>
            </Card>
            <div className="grid md:grid-cols-2 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Fast and Secure</CardTitle>
                    </CardHeader>
                    <CardContent className="text-muted-foreground">
                        <p>Serve your content over a secure connection from data centers around the world. Firebase Hosting automatically provisions and configures an SSL certificate for your custom domains.</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>One-Command Deploys</CardTitle>
                    </CardHeader>
                    <CardContent className="text-muted-foreground">
                        <p>Using the Firebase CLI, you can deploy your web app with a single command: <code className="font-code bg-muted px-1.5 py-1 rounded-md text-foreground">firebase deploy</code>. This makes deployments simple, fast, and reliable.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
