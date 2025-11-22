
"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Fingerprint, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function FacultyBiometricRegisterPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [isRegistering, setIsRegistering] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  const handleRegisterBiometrics = async () => {
    if (!navigator.credentials || !navigator.credentials.create) {
      toast({
        variant: "destructive",
        title: "Biometrics Not Supported",
        description: "Your browser does not support biometric authentication.",
      });
      return;
    }

    setIsRegistering(true);
    toast({
      title: "Registering Biometrics...",
      description: "Please follow your device's instructions for Face ID or fingerprint.",
    });

    try {
      // In a real application, these values would come from a server
      // to ensure security and prevent replay attacks.
      const challenge = new Uint8Array(32);
      window.crypto.getRandomValues(challenge);

      const userId = new Uint8Array(16);
      window.crypto.getRandomValues(userId);

      const publicKeyCredentialCreationOptions: CredentialCreationOptions = {
        publicKey: {
          challenge,
          rp: {
            name: "GEHU Smart Attendance - Faculty",
            id: window.location.hostname,
          },
          user: {
            id: userId,
            name: "faculty@example.com",
            displayName: "Faculty User",
          },
          pubKeyCredParams: [{ type: "public-key", alg: -7 }], // ES256
          authenticatorSelection: {
            authenticatorAttachment: "platform",
            requireResidentKey: true,
            userVerification: "required",
          },
          timeout: 60000,
          attestation: "direct",
        },
      };

      const credential = await navigator.credentials.create(publicKeyCredentialCreationOptions);

      // In a real app, you would send `credential` to your server for verification and storage.
      console.log("Credential Created for Faculty: ", credential);

      setIsRegistered(true);
      toast({
        title: "Biometric Registration Successful!",
        description: "You can now use your device's biometrics to sign in.",
      });

    } catch (error) {
      console.error("Biometric registration error:", error);
      toast({
        variant: "destructive",
        title: "Registration Failed",
        description: error instanceof Error ? error.message : "An unknown error occurred during registration.",
      });
    } finally {
      setIsRegistering(false);
    }
  };

  return (
    <div className="flex justify-center items-center h-full">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary/10 p-3 rounded-lg w-fit">
            <Fingerprint className="w-10 h-10 text-primary" />
          </div>
          <CardTitle className="mt-4">Set up Faculty Biometric Sign-In</CardTitle>
          <CardDescription>
            {isRegistered 
              ? "You have successfully set up biometric authentication."
              : "Enable a faster, more secure sign-in experience using your device's Face ID or fingerprint. This will register your device for passwordless login."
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
            <CardFooter className="flex flex-col gap-2">
                 <p className="text-sm text-muted-foreground text-center w-full">
                    You can now sign in using your biometrics.
                </p>
                <Button className="w-full" onClick={() => router.push('/faculty/login')}>Go to Login</Button>
            </CardFooter>
        )}
      </Card>
    </div>
  );
}
