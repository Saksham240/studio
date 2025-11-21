
"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Image from "next/image";
import { QrCode, Loader2 } from "lucide-react";
import { Label } from "@/components/ui/label";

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
  const [sessionActive, setSessionActive] = useState(false);

  const generateQrCode = () => {
    if (selectedSubject) {
      setIsLoading(true);
      const sessionData = {
        subject: selectedSubject,
        timestamp: new Date().toISOString(),
      };
      const encodedData = encodeURIComponent(JSON.stringify(sessionData));
      
      // In a real app, this would be a more secure, short-lived URL.
      const urlToEncode = `${window.location.origin}/student/mark-attendance?session=${encodedData}`;

      const newQrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${urlToEncode}`;
      
      const img = new window.Image();
      img.src = newQrCodeUrl;
      img.onload = () => {
        setQrCodeUrl(newQrCodeUrl);
        setIsLoading(false);
        setSessionActive(true);
      };
      img.onerror = () => {
        setIsLoading(false);
        // Handle error
      };
    }
  };

  const endSession = () => {
    setSessionActive(false);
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
            {sessionActive 
              ? "An attendance session is active. Students can now scan the QR code."
              : "Generate a unique QR code for a class session. Students will scan this to mark their attendance."
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!sessionActive ? (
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
                <p className="text-sm text-muted-foreground">Session for <strong>{subjects.find(s=>s.id === selectedSubject)?.name}</strong></p>
            </div>
          )}
        </CardContent>
        {sessionActive && (
            <CardFooter>
                 <Button variant="destructive" className="w-full" onClick={endSession}>End Session</Button>
            </CardFooter>
        )}
      </Card>
    </div>
  );
}
