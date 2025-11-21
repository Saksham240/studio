
"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Image from "next/image";
import { QrCode, Loader2 } from "lucide-react";
import { Label } from "@/components/ui/label";
import { useFirestore, useUser } from "@/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";

const subjects = [
  { id: "ds", name: "Design Thinking" },
  { id: "bee", name: "Basic Electrical Engineering" },
  { id: "mai", name: "Mathematics for AI" },
  { id: "pc", name: "Professional Communication" },
  { id: "beel", name: "Basic Electrical Engineering Lab" },
  { id: "pl", name: "Physics Lab" },
  { id: "ep", name: "Engineering Physics" },
  { id: "ipp", name: "Introduction to Python Programming" },
  { id: "ppl", name: "Python Programming Lab" },
];

export default function MarkAttendancePage() {
  const [selectedSubject, setSelectedSubject] = useState("");
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [session, setSession] = useState<{ id: string; subject: string } | null>(null);
  
  const firestore = useFirestore();
  const { user } = useUser();
  const { toast } = useToast();

  const generateQrCode = async () => {
    if (selectedSubject && user) {
      setIsLoading(true);
      try {
        const sessionData = {
          facultyId: user.uid,
          subjectId: selectedSubject,
          createdAt: serverTimestamp(),
          // Session expires in 15 minutes
          expiresAt: new Date(Date.now() + 15 * 60 * 1000), 
        };
        
        const sessionsCollection = collection(firestore, 'attendanceSessions');
        const docRef = await addDoc(sessionsCollection, sessionData);

        const urlToEncode = `${window.location.origin}/student/mark-attendance?sessionId=${docRef.id}`;
        const newQrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${urlToEncode}`;
        
        const img = new window.Image();
        img.src = newQrCodeUrl;
        img.onload = () => {
          setQrCodeUrl(newQrCodeUrl);
          setIsLoading(false);
          setSession({ id: docRef.id, subject: selectedSubject });
        };
        img.onerror = () => {
          setIsLoading(false);
          toast({ variant: 'destructive', title: 'Error', description: 'Could not generate QR code image.' });
        };
      } catch (error) {
        console.error("Error creating attendance session:", error);
        setIsLoading(false);
        toast({ variant: 'destructive', title: 'Error', description: 'Could not create attendance session.' });
      }
    }
  };

  const endSession = () => {
    setSession(null);
    setQrCodeUrl("");
    setSelectedSubject("");
  }

  return (
    <div className="flex justify-center items-center h-full">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary/10 p-3 rounded-lg w-fit">
            <QrCode className="w-10 h-10 text-primary" />
          </div>
          <CardTitle className="mt-4">Mark Attendance</CardTitle>
          <CardDescription>
            {session 
              ? "An attendance session is active. Students can now scan the QR code."
              : "Generate a unique QR code for a class session. Students will scan this to mark their attendance."
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!session ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="subject-select">Select Subject</Label>
                <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                  <SelectTrigger id="subject-select">
                    <SelectValue placeholder="Choose a subject..." />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map((subject) => (
                      <SelectItem key={subject.id} value={subject.id}>
                        {subject.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={generateQrCode} className="w-full" disabled={!selectedSubject || isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  "Start Attendance Session"
                )}
              </Button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center p-6 space-y-4">
                {qrCodeUrl && (
                    <Image src={qrCodeUrl} alt="Attendance QR Code" width={300} height={300} className="rounded-lg shadow-md" />
                )}
                <p className="text-sm text-muted-foreground">Session for <strong>{subjects.find(s=>s.id === session.subject)?.name}</strong></p>
            </div>
          )}
        </CardContent>
        {session && (
            <CardFooter>
                 <Button variant="destructive" className="w-full" onClick={endSession}>End Session</Button>
            </CardFooter>
        )}
      </Card>
    </div>
  );
}
