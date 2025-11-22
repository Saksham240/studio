
"use client";

import { useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Fingerprint, Loader2, ShieldAlert } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function StudentLoginPage() {
  const { toast } = useToast();

  useEffect(() => {
    const handleLogin = async () => {
      if (!navigator.credentials || !navigator.credentials.get) {
        toast({
          variant: "destructive",
          title: "Biometrics Not Supported",
          description: "Your browser does not support biometric authentication.",
        });
        return;
      }

      toast({
        title: "Waiting for Biometric Scan...",
        description: "Please use Face ID or fingerprint to sign in.",
      });

      try {
        // In a real app, the challenge would come from the server.
        const challenge = new Uint8Array(32);
        window.crypto.getRandomValues(challenge);

        const publicKeyCredentialRequestOptions: CredentialRequestOptions = {
          publicKey: {
            challenge,
            // In a real app, you might specify allowed credentials from your server.
            // allowCredentials: [], 
            timeout: 60000,
            userVerification: "required",
          },
        };

        const assertion = await navigator.credentials.get(publicKeyCredentialRequestOptions);

        // In a real app, you would send this `assertion` to your server
        // for verification. If valid, the server would return a custom Firebase
        // auth token to complete the sign-in.
        console.log("Login Assertion (to be sent to server): ", assertion);

        toast({
          variant: "default",
          title: "Next Step: Server Verification",
          description: "Biometric assertion captured. It must now be verified on the server to complete sign-in.",
        });


      } catch (error) {
        console.error("Biometric login error:", error);
        toast({
          variant: "destructive",
          title: "Login Failed",
          description: error instanceof Error ? error.message : "An unknown error occurred during the biometric scan.",
        });
      }
    };
    
    handleLogin();
  }, [toast]);


  return (
    <div className="flex justify-center items-center h-full">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary/10 p-3 rounded-lg w-fit">
            <Fingerprint className="w-10 h-10 text-primary" />
          </div>
          <CardTitle className="mt-4">Student Sign-In</CardTitle>
          <CardDescription>
            Your device is prompting you to use your Face ID or fingerprint.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col justify-center items-center py-8 space-y-4">
            <Loader2 className="h-12 w-12 animate-spin text-primary"/>
             <Alert variant="destructive" className="border-amber-500 text-amber-700 dark:border-amber-600 dark:text-amber-500">
              <ShieldAlert className="h-4 w-4 !text-amber-500 dark:!text-amber-600" />
              <AlertTitle>Developer Preview</AlertTitle>
              <AlertDescription>
                This is a client-side simulation. A backend is required to securely verify the biometric login and sign the user in.
              </AlertDescription>
            </Alert>
        </CardContent>
        <CardFooter className="flex flex-col gap-2">
            <p className="text-xs text-muted-foreground">
                First time here? You need to register your device.
            </p>
            <Button variant="outline" className="w-full" asChild>
                <Link href="/student/register-biometric">Register Biometrics</Link>
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
