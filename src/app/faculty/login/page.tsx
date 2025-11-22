
"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function FacultyLoginPage() {
  const { toast } = useToast();
  const auth = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("gxsaksham@gmail.com");
  const [password, setPassword] = useState("gehu@123");
  const [isLoading, setIsLoading] = useState(false);
  const [isCreatingAccount, setIsCreatingAccount] = useState(false);

  const handleSignIn = async () => {
    if (email !== "gxsaksham@gmail.com") {
      toast({ variant: "destructive", title: "Invalid Email", description: "This email address is not authorized for faculty login." });
      return;
    }
    if (!email || !password) {
      toast({ variant: "destructive", title: "Missing fields", description: "Please enter both email and password." });
      return;
    }
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({ title: "Signed In", description: "Welcome back, faculty member!" });
      router.push('/dashboard');
    } catch (error: any) {
      toast({ variant: "destructive", title: "Sign In Failed", description: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateAccount = async () => {
     if (email !== "gxsaksham@gmail.com") {
      toast({ variant: "destructive", title: "Unauthorized", description: "This email cannot be used to create a faculty account." });
      return;
    }
    if (!email || !password) {
      toast({ variant: "destructive", title: "Missing fields", description: "Please enter both email and password." });
      return;
    }
    setIsCreatingAccount(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      toast({ title: "Account Created", description: "You have been signed in." });
      router.push('/dashboard');
    } catch (error: any) {
      toast({ variant: "destructive", title: "Sign Up Failed", description: error.message });
    } finally {
      setIsCreatingAccount(false);
    }
  };

  return (
    <div className="flex justify-center items-center h-full">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="mt-4">Faculty Portal</CardTitle>
          <CardDescription>
            Please sign in to manage attendance.
          </CardDescription>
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
              disabled={isLoading || isCreatingAccount}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading || isCreatingAccount}
            />
          </div>
          <div className="flex flex-col space-y-2">
            <Button onClick={handleSignIn} disabled={isLoading || isCreatingAccount}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Sign In
            </Button>
            <Button onClick={handleCreateAccount} variant="secondary" disabled={isLoading || isCreatingAccount}>
                {isCreatingAccount && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Create Account
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
