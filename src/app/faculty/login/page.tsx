
"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

export default function FacultyLoginPage() {
    const [email, setEmail] = useState("gxsaksham@gmail.com");
    const [password, setPassword] = useState("gehu@123");
    const auth = useAuth();
    const { toast } = useToast();
    const router = useRouter();

    const handleSignIn = () => {
        signInWithEmailAndPassword(auth, email, password)
          .then((userCredential) => {
            toast({
                title: "Signed In",
                description: "You have successfully signed in.",
            });
            router.push('/dashboard');
          })
          .catch((error) => {
            console.error("Sign in error", error);
            toast({
              variant: "destructive",
              title: "Sign In Failed",
              description: error.message || "Invalid credentials. Please try again.",
            });
        });
    };
    
    const handleCreateAccount = () => {
        if (email !== "gxsaksham@gmail.com") {
            toast({
                variant: "destructive",
                title: "Unauthorized",
                description: "Account creation is restricted to the designated faculty email.",
            });
            return;
        }
        createUserWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                toast({
                    title: "Account Created",
                    description: "You have successfully created your account.",
                });
                router.push('/dashboard');
            })
            .catch((error) => {
                console.error("Create account error", error);
                toast({
                    variant: "destructive",
                    title: "Account Creation Failed",
                    description: error.message || "Could not create account.",
                });
            });
    };

  return (
    <div className="flex justify-center items-center h-full">
        <Card className="w-full max-w-md">
            <CardHeader>
                <CardTitle>Faculty Login</CardTitle>
                <CardDescription>Sign in to your faculty account.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input 
                        id="email" 
                        type="email" 
                        placeholder="gxsaksham@gmail.com" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input 
                        id="password" 
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
            </CardContent>
            <CardFooter className="flex-col gap-4">
                <Button className="w-full" onClick={handleSignIn}>Sign In</Button>
                <Button variant="outline" className="w-full" onClick={handleCreateAccount}>Create Account</Button>
            </CardFooter>
        </Card>
    </div>
  );
}
