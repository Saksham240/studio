
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { GraduationCap, User, Flame } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col justify-center items-center h-full bg-background">
      <div className="text-center mb-12">
         <div className="inline-flex items-center gap-3 mb-4">
            <Flame className="text-accent h-12 w-12" />
            <h1 className="font-headline text-4xl font-bold tracking-tight text-primary">
              GEHU Smart Attendance
            </h1>
         </div>
        <p className="text-muted-foreground text-lg">
          The smart, simple, and secure way to track attendance.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="p-8 flex flex-col items-center justify-center text-center">
            <div className="p-4 bg-primary/10 rounded-full mb-6">
                <GraduationCap className="w-12 h-12 text-primary" />
            </div>
            <h2 className="text-2xl font-semibold mb-2">Faculty</h2>
            <p className="text-muted-foreground mb-6">
              Manage courses, generate attendance QR codes, and view records.
            </p>
            <Button asChild className="w-full" size="lg">
              <Link href="/faculty/login">Faculty Login</Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="p-8 flex flex-col items-center justify-center text-center">
            <div className="p-4 bg-primary/10 rounded-full mb-6">
                <User className="w-12 h-12 text-primary" />
            </div>
            <h2 className="text-2xl font-semibold mb-2">Student</h2>
            <p className="text-muted-foreground mb-6">
              Mark your attendance and view your records.
            </p>
            <Button asChild className="w-full" size="lg">
              <Link href="/student/login">Student Login</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
       <div className="w-full max-w-4xl mt-8">
            <Alert>
              <Info className="h-4 w-4" />
              <AlertTitle>Demo Credentials</AlertTitle>
              <AlertDescription>
                For faculty login, you can create an account with the following credentials:
                <br />
                <strong>Email:</strong> gxsaksham@gmail.com
                <br />
                <strong>Password:</strong> gehu@123
              </AlertDescription>
            </Alert>
        </div>
    </div>
  );
}
