
"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, XCircle, Loader2, QrCode } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { useFirestore, useUser } from "@/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

function MarkAttendanceComponent() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const { user } = useUser();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('sessionId');

  const [isProcessing, setIsProcessing] = useState(false);
  const [isAttendanceMarked, setIsAttendanceMarked] = useState(false);

  const markAttendance = async () => {
    if (!sessionId || !user) {
      toast({ variant: "destructive", title: "Error", description: "Invalid session or you are not signed in." });
      return;
    }

    setIsProcessing(true);
    
    try {
      const attendanceRecord = {
        studentId: user.uid,
        studentName: user.displayName || user.email || "Anonymous Student",
        timestamp: serverTimestamp(),
      };

      const recordsCollection = collection(firestore, `attendanceSessions/${sessionId}/records`);
      await addDoc(recordsCollection, attendanceRecord);

      setIsAttendanceMarked(true);
      toast({
        title: "Attendance Marked!",
        description: "Your attendance has been recorded successfully.",
      });
    } catch (error: any) {
      console.error("Error marking attendance:", error);
      let description = "Could not record your attendance.";
      if (error.message.includes("permission-denied")) {
        description = "Permission denied. The session may have expired or is invalid.";
      }
      toast({ variant: "destructive", title: "Error", description });
    } finally {
      setIsProcessing(false);
    }
  };
  
  const renderContent = () => {
    if (isAttendanceMarked) {
      return (
         <Alert className="mt-4 border-green-500 text-green-700">
            <CheckCircle className="h-4 w-4 text-green-500"/>
            <AlertTitle>Attendance Marked Successfully</AlertTitle>
            <AlertDescription>
                Your attendance has been saved. You can close this page.
            </AlertDescription>
        </Alert>
      )
    }

    if (!sessionId) {
      return (
         <Alert variant="destructive" className="mt-4">
          <XCircle className="h-4 w-4" />
          <AlertTitle>Invalid Session</AlertTitle>
          <AlertDescription>
            No attendance session ID was found. Please scan a valid QR code from your faculty.
          </AlertDescription>
        </Alert>
      );
    }

    return (
        <div className="text-center text-muted-foreground">
            <p>Ready to mark your attendance for this session?</p>
        </div>
    );
  }

  return (
    <div className="flex justify-center items-center h-full">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
           <div className="mx-auto bg-primary/10 p-3 rounded-lg w-fit">
            <QrCode className="w-10 h-10 text-primary" />
          </div>
          <CardTitle className="mt-4">Mark Your Attendance</CardTitle>
          <CardDescription>
            {isAttendanceMarked 
              ? "Your attendance has been recorded."
              : "Confirm to mark your attendance for the current session."
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
            {renderContent()}
        </CardContent>
        {!isAttendanceMarked && sessionId && (
            <CardFooter>
            <Button 
                className="w-full" 
                onClick={markAttendance}
                disabled={isProcessing}
            >
                {isProcessing ? (
                <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                </>
                ) : (
                "Confirm Attendance"
                )}
            </Button>
            </CardFooter>
        )}
      </Card>
    </div>
  );
}

export default function StudentMarkAttendancePage() {
    return (
        <Suspense fallback={<div className="flex justify-center items-center h-full"><Loader2 className="h-16 w-16 animate-spin text-primary" /></div>}>
            <MarkAttendanceComponent />
        </Suspense>
    )
}
