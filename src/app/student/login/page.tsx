
"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/firebase";
import { signInAnonymously } from "firebase/auth";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

const STUDENT_PASSWORD = "student123";

export default function StudentLoginPage() {
    const [password, setPassword] = useState("");
    const auth = useAuth();
    const { toast } = useToast();
    const router = useRouter();

    const handleSignIn = () => {
        if (password === STUDENT_PASSWORD) {
            signInAnonymously(auth)
                .then(() => {
                    toast({
                        title: "Signed In",
                        description: "You have successfully signed in as a student.",
                    });
                    router.push('/dashboard');
                })
                .catch((error) => {
                    console.error("Anonymous sign in error", error);
                    toast({
                        variant: "destructive",
                        title: "Sign In Failed",
                        description: error.message || "Could not sign you in.",
                    });
                });
        } else {
             toast({
                variant: "destructive",
                title: "Invalid Password",
                description: "The password you entered is incorrect.",
            });
        }
    };

  return (
    <div className="flex justify-center items-center h-full">
      <Card className="w-full max-w-md">
        <CardHeader>
            <CardTitle>Student Login</CardTitle>
            <CardDescription>Enter the student password to continue.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input 
                    id="password" 
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter student password"
                />
            </div>
        </CardContent>
        <CardFooter className="flex-col gap-4">
            <Button className="w-full" onClick={handleSignIn}>Sign In</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
