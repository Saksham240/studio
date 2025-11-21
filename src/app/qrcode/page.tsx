"use client";

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { QrCode as QrCodeIcon } from "lucide-react";
import Image from "next/image";

export default function QrCodePage() {
  const [url, setUrl] = useState("https://firebase.google.com");
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const generateQrCode = () => {
    if (url) {
      setIsLoading(true);
      // In a real app, this would call Firebase Dynamic Links.
      // For this demo, we use a public QR code generator API.
      const newQrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(url)}`;
      // Preload the image to make the transition smoother
      const img = new window.Image();
      img.src = newQrCodeUrl;
      img.onload = () => {
        setQrCodeUrl(newQrCodeUrl);
        setIsLoading(false);
      }
      img.onerror = () => {
        setIsLoading(false);
        // Handle error if needed
      }
    }
  };
  
  // Generate a QR code on initial load
  useEffect(() => {
    generateQrCode();
  }, []);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold font-headline">Dynamic QR Code Generation</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Leverage Firebase Dynamic Links to create powerful QR codes that survive app installs and can be updated on the fly.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        <Card>
          <CardHeader>
            <CardTitle>Generate a QR Code</CardTitle>
            <CardDescription>Enter a URL to generate a QR code. In a real application, this would create a Firebase Dynamic Link.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="url">URL</Label>
              <Input
                id="url"
                placeholder="https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </div>
            <Button onClick={generateQrCode} className="w-full" disabled={isLoading}>
              <QrCodeIcon className="mr-2 h-4 w-4" />
              {isLoading ? 'Generating...' : 'Generate'}
            </Button>
          </CardContent>
        </Card>

        <Card className="flex items-center justify-center p-6 min-h-[358px] aspect-square w-full max-w-sm mx-auto">
          {qrCodeUrl ? (
            <Image src={qrCodeUrl} alt="Generated QR Code" width={250} height={250} className="rounded-lg shadow-md" />
          ) : (
            <div className="text-center text-muted-foreground space-y-2">
              <QrCodeIcon className="mx-auto h-12 w-12" />
              <p>Your generated QR code will appear here.</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
