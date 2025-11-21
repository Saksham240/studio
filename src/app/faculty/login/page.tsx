
"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Fingerprint } from "lucide-react";
import Link from "next/link";

export default function FacultyLoginPage() {

  return (
    <div className="flex justify-center items-center h-full">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle>Faculty Login</CardTitle>
          <CardDescription>Enter your credentials or use biometrics to access your account.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="faculty@example.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" />
          </div>
          <Button className="w-full">Sign In</Button>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or continue with
              </span>
            </div>
          </div>
          <Button variant="outline" className="w-full" asChild>
            <Link href="/auth/biometric-login">
                <Fingerprint className="mr-2 h-4 w-4" />
                Sign in with Biometrics
            </Link>
          </Button>
           <div className="text-center text-sm">
              Don't have biometrics set up?{' '}
              <Link href="/auth/biometric-register" className="underline">
                Register here
              </Link>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
