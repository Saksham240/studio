
"use client";

import { useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Fingerprint, Loader2 } from "lucide-react";

export default function BiometricLoginPage() {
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
            // In a real app, you might specify allowed credentials.
            // allowCredentials: [], 
            timeout: 60000,
            userVerification: "preferred",
          },
        };

        const assertion = await navigator.credentials.get(publicKeyCredentialRequestOptions);

        // In a real app, you would send this `assertion` to your server
        // for verification against the stored public key.
        console.log("Login Assertion: ", assertion);

        toast({
          title: "Biometric Login Successful!",
          description: "You have been securely signed in.",
        });

        // Here you would typically redirect the user to the dashboard
        // after your server confirms the login.
        // e.g., router.push('/dashboard');

      } catch (error) {
        console.error("Biometric login error:", error);
        toast({
          variant: "destructive",
          title: "Login Failed",
          description: error instanceof Error ? error.message : "An unknown error occurred during login.",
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
          <CardTitle className="mt-4">Sign in with Biometrics</CardTitle>
          <CardDescription>
            Your device is prompting you to use your Face ID or fingerprint.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center items-center py-8">
            <Loader2 className="h-12 w-12 animate-spin text-primary"/>
        </CardContent>
      </Card>
    </div>
  );
}
