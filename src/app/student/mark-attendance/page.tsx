
"use client";

import { useRef, useState, useEffect, Suspense } from "react";
import { useSearchParams } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Camera, CheckCircle, XCircle, Loader2 } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import Image from "next/image";
import { useFirestore, useUser } from "@/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

function MarkAttendanceComponent() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const { user } = useUser();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('sessionId');

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isAttendanceMarked, setIsAttendanceMarked] = useState(false);


  useEffect(() => {
    const getCameraPermission = async () => {
      if (hasCameraPermission === null) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
          setHasCameraPermission(true);
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (error) {
          console.error("Error accessing camera:", error);
          setHasCameraPermission(false);
        }
      }
    };
    getCameraPermission();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [hasCameraPermission]);
  
  const captureAndMarkAttendance = async () => {
    if (!sessionId || !user) {
      toast({ variant: "destructive", title: "Error", description: "Invalid session or you are not signed in." });
      return;
    }
    if (!videoRef.current || !canvasRef.current) {
        toast({ variant: "destructive", title: "Error", description: "Camera not ready." });
        return;
    }

    setIsProcessing(true);
    
    // Capture photo
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext('2d');
    if (!context) {
        setIsProcessing(false);
        return;
    }
    context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
    const dataUrl = canvas.toDataURL('image/jpeg');
    setCapturedImage(dataUrl);

    // In a real app, you might upload the image to Firebase Storage first
    // For now, we will just simulate success and save a placeholder
    try {
      const attendanceRecord = {
        studentId: user.uid,
        studentName: user.displayName || "Anonymous Student",
        timestamp: serverTimestamp(),
        verificationPhoto: "placeholder_for_image_url" // In a real app, replace with URL from Storage
      };

      const recordsCollection = collection(firestore, `attendanceSessions/${sessionId}/records`);
      await addDoc(recordsCollection, attendanceRecord);

      setIsAttendanceMarked(true);
      toast({
        title: "Attendance Marked!",
        description: "Your attendance has been recorded successfully.",
      });
    } catch (error) {
      console.error("Error marking attendance:", error);
      toast({ variant: "destructive", title: "Error", description: "Could not record your attendance." });
    } finally {
      setIsProcessing(false);
    }
  };
  
  const renderCameraContent = () => {
    if (!sessionId) {
      return (
         <Alert variant="destructive" className="mt-4">
          <XCircle className="h-4 w-4" />
          <AlertTitle>Invalid Session</AlertTitle>
          <AlertDescription>
            No attendance session ID was found. Please scan a valid QR code.
          </AlertDescription>
        </Alert>
      );
    }

    if (hasCameraPermission === null) {
      return <div className="flex items-center justify-center h-full"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>;
    }
    if (hasCameraPermission === false) {
      return (
        <Alert variant="destructive" className="mt-4">
          <XCircle className="h-4 w-4" />
          <AlertTitle>Camera Access Denied</AlertTitle>
          <AlertDescription>
            Please enable camera permissions in your browser settings to mark attendance.
          </AlertDescription>
        </Alert>
      );
    }

    if (capturedImage) {
        return (
             <div className="flex flex-col items-center space-y-4">
                <Image src={capturedImage} alt="Captured photo for verification" width={320} height={240} className="rounded-md" />
                <p className="text-sm text-muted-foreground">This photo will be used for verification.</p>
             </div>
        )
    }

    return (
       <div className="relative w-full aspect-video bg-muted rounded-md overflow-hidden">
         <video ref={videoRef} className="w-full h-full object-cover scale-x-[-1]" autoPlay muted playsInline />
         <canvas ref={canvasRef} className="hidden"></canvas>
       </div>
    );
  }

  return (
    <div className="flex justify-center items-center h-full">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
           <div className="mx-auto bg-primary/10 p-3 rounded-lg w-fit">
            <Camera className="w-10 h-10 text-primary" />
          </div>
          <CardTitle className="mt-4">Mark Your Attendance</CardTitle>
          <CardDescription>
            {isAttendanceMarked 
              ? "Your attendance has been recorded."
              : "Position your face in the camera to mark your attendance. A photo will be taken for verification."
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
            {isAttendanceMarked ? (
                 <Alert className="mt-4 border-green-500 text-green-700">
                    <CheckCircle className="h-4 w-4 text-green-500"/>
                    <AlertTitle>Attendance Marked Successfully</AlertTitle>
                    <AlertDescription>
                        Your attendance has been saved. You can close this page.
                    </AlertDescription>
                </Alert>
            ) : (
                <div className="space-y-4">
                    {renderCameraContent()}
                </div>
            )}
        </CardContent>
        {!isAttendanceMarked && sessionId && (
            <CardFooter>
            <Button 
                className="w-full" 
                onClick={captureAndMarkAttendance}
                disabled={isProcessing || !hasCameraPermission || !!capturedImage}
            >
                {isProcessing ? (
                <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Verifying & Saving...
                </>
                ) : (
                "Mark Attendance & Capture Photo"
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
