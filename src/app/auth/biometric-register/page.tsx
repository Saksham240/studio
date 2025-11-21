
"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Fingerprint, Loader2 } from "lucide-react";

export default function BiometricRegisterPage() {
  const { toast } = useToast();
  const [isRegistering, setIsRegistering] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  const handleRegisterBiometrics = async () => {
    setIsRegistering(true);
    toast({
      title: "Registering Biometrics...",
      description: "Please follow your browser's instructions.",
    });

    // In a real implementation, you would:
    // 1. Fetch a challenge from your server.
    // 2. Call navigator.credentials.create() with the challenge.
    // 3. Send the resulting credential to your server for storage.

    // This is a simulation.
    setTimeout(() => {
      // Simulating a successful registration
      setIsRegistering(false);
      setIsRegistered(true);
      toast({
        title: "Biometric Registration Successful!",
        description: "You can now use biometrics to sign in.",
      });
    }, 3000);
  };

  return (
    <div className="flex justify-center items-center h-full">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary/10 p-3 rounded-lg w-fit">
            <Fingerprint className="w-10 h-10 text-primary" />
          </div>
          <CardTitle className="mt-4">Set up Biometric Sign-In</CardTitle>
          <CardDescription>
            {isRegistered 
              ? "You have successfully set up biometric authentication."
              : "Enable a faster, more secure sign-in experience using your fingerprint or face ID. This will register your device for passwordless login."
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!isRegistered && (
            <Button 
              className="w-full" 
              onClick={handleRegisterBiometrics}
              disabled={isRegistering}
            >
              {isRegistering ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Registering...
                </>
              ) : (
                "Enable Biometric Sign-In"
              )}
            </Button>
          )}
        </CardContent>
        {isRegistered && (
            <CardFooter>
                 <p className="text-sm text-muted-foreground text-center w-full">
                    You can now return to the login page and sign in using your biometrics.
                </p>
            </CardFooter>
        )}
      </Card>
    </div>
  );
}
