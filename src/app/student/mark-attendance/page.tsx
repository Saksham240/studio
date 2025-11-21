
"use client";

import { useRef, useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Camera, CheckCircle, XCircle, Loader2 } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";

// In a real app, you'd use a proper QR scanning library like 'react-qr-scanner'
// This is a simplified simulation.

export default function StudentMarkAttendancePage() {
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    const getCameraPermission = async () => {
      // Initially, we don't know the permission status
      if (hasCameraPermission === null) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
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

    // Cleanup function to stop camera stream
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [hasCameraPermission]);

  const handleScan = () => {
    setIsScanning(true);
    // Simulate a scan after 2 seconds
    setTimeout(() => {
      // In a real app, the QR scanner would provide this result.
      // We are simulating a successful scan.
      const fakeScanData = JSON.stringify({
        subject: "ds",
        timestamp: new Date().toISOString(),
      });
      setScanResult(fakeScanData);
      setIsScanning(false);
      toast({
        title: "Attendance Marked!",
        description: "Your attendance for Design Thinking has been recorded.",
      });
    }, 2000);
  };
  
  const renderCameraContent = () => {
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
    return (
       <div className="relative w-full aspect-video bg-muted rounded-md overflow-hidden">
         <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
         <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
            <div className="w-60 h-60 border-4 border-white/50 rounded-lg"/>
         </div>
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
          <CardTitle className="mt-4">Scan QR Code</CardTitle>
          <CardDescription>
            Point your camera at the QR code displayed by the faculty to mark your attendance.
          </CardDescription>
        </CardHeader>
        <CardContent>
            {renderCameraContent()}
             {scanResult && (
                <Alert className="mt-4">
                    <CheckCircle className="h-4 w-4"/>
                    <AlertTitle>Scan Successful</AlertTitle>
                    <AlertDescription>
                        Attendance recorded. You can now close this page.
                    </AlertDescription>
                </Alert>
            )}
        </CardContent>
        <CardFooter>
          <Button 
            className="w-full" 
            onClick={handleScan}
            disabled={isScanning || !hasCameraPermission || !!scanResult}
          >
            {isScanning ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Scanning...
              </>
            ) : scanResult ? (
                <>
                <CheckCircle className="mr-2 h-4 w-4" />
                Attendance Marked
                </>
            ): (
              "Simulate Scan"
            )}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
