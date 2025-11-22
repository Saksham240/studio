
"use client";

import { useRef, useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Camera, CheckCircle, XCircle, Loader2 } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import Image from "next/image";
import { useAuth } from "@/firebase";
import { signInAnonymously } from "firebase/auth";

export default function FacultyLoginPage() {
  const { toast } = useToast();
  const auth = useAuth();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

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
          toast({
            variant: "destructive",
            title: "Camera Access Denied",
            description: "Please enable camera permissions in your browser settings.",
          });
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
  }, [hasCameraPermission, toast]);

  const captureAndVerify = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setCapturedImage(dataUrl);
        setIsVerifying(true);
        
        // Simulate a server request for face verification and login
        setTimeout(() => {
          // For demo, using anonymous sign-in. In a real app, this would be a custom token.
          signInAnonymously(auth).then(() => {
            setIsVerifying(false);
            setIsAuthenticated(true);
            toast({
              title: "Face ID Verified!",
              description: "You have been successfully signed in.",
            });
          }).catch((error) => {
            console.error("Sign-in error:", error);
            setIsVerifying(false);
            toast({
              variant: "destructive",
              title: "Login Failed",
              description: "Could not sign you in. Please try again.",
            });
          });
        }, 2000);

      }
    } else {
        toast({
            variant: "destructive",
            title: "Could not capture photo",
            description: "Please ensure your camera is working and permissions are enabled.",
        });
    }
  };

  const renderCameraContent = () => {
    if (hasCameraPermission === null) {
      return <div className="flex items-center justify-center h-[240px]"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>;
    }
    if (hasCameraPermission === false) {
      return (
        <Alert variant="destructive" className="mt-4">
          <XCircle className="h-4 w-4" />
          <AlertTitle>Camera Access Denied</AlertTitle>
          <AlertDescription>
            Please enable camera permissions in your browser to sign in.
          </AlertDescription>
        </Alert>
      );
    }

    if (capturedImage) {
        return (
             <div className="flex flex-col items-center space-y-4">
                <Image src={capturedImage} alt="Your captured photo" width={320} height={240} className="rounded-md" />
                <p className="text-sm text-muted-foreground">Verifying your identity...</p>
             </div>
        )
    }

    return (
       <div className="relative w-full aspect-video bg-muted rounded-md overflow-hidden">
         <video ref={videoRef} className="w-full h-full object-cover scale-x-[-1]" autoPlay muted playsInline />
         <canvas ref={canvasRef} className="hidden"></canvas>
       </div>
    );
  };

  return (
    <div className="flex justify-center items-center h-full">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
           <div className="mx-auto bg-primary/10 p-3 rounded-lg w-fit">
            <Camera className="w-10 h-10 text-primary" />
          </div>
          <CardTitle className="mt-4">Faculty Portal Sign-In</CardTitle>
          <CardDescription>
            {isAuthenticated
              ? "You are signed in."
              : "Position your face in the camera frame to sign in with Face ID."
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isAuthenticated ? (
              <Alert className="mt-4 border-green-500 text-green-700">
                  <CheckCircle className="h-4 w-4 text-green-500"/>
                  <AlertTitle>Sign-In Successful</AlertTitle>
                  <AlertDescription>
                      Redirecting to your dashboard...
                  </AlertDescription>
              </Alert>
          ) : (
             renderCameraContent()
          )}
        </CardContent>
        {!isAuthenticated && (
            <CardFooter>
            <Button
                className="w-full"
                onClick={captureAndVerify}
                disabled={isVerifying || !hasCameraPermission || !!capturedImage}
            >
                {isVerifying ? (
                <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Verifying...
                </>
                ) : (
                  "Sign In with Face ID"
                )}
            </Button>
            </CardFooter>
        )}
      </Card>
    </div>
  );
}
