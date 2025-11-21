
"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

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

const studentsData = [
    { id: "1", name: "Ravi Kumar", status: "present" },
    { id: "2", name: "Sunita Sharma", status: "present" },
    { id: "3", name: "Anil Singh", status: "absent" },
    { id: "4", name: "Priya Patel", status: "present" },
    { id: "5", name: "Vikram Rathore", status: "present" },
];


export default function ViewAttendancePage() {
  const [selectedSubject, setSelectedSubject] = useState("");
  const [students, setStudents] = useState(studentsData);

  const handleStatusChange = (studentId: string, newStatus: boolean) => {
    setStudents(prevStudents => 
        prevStudents.map(student => 
            student.id === studentId ? { ...student, status: newStatus ? "present" : "absent" } : student
        )
    );
  };
  
  const getSubjectName = (subjectId: string) => {
    return subjects.find(s => s.id === subjectId)?.name || "the class";
  }

  return (
    <div className="space-y-8">
       <div className="text-center">
        <h1 className="text-3xl font-bold font-headline">View/Edit Attendance</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Select a subject to view and modify student attendance for the latest session.
        </p>
      </div>

      <Card className="max-w-4xl mx-auto">
        <CardHeader>
            <div className="space-y-2">
                <Label htmlFor="subject-select">Select Subject</Label>
                <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                  <SelectTrigger id="subject-select" className="w-full md:w-1/2">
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
        </CardHeader>
        <CardContent>
            {selectedSubject ? (
                <div>
                    <h2 className="text-xl font-semibold mb-4">Attendance for {getSubjectName(selectedSubject)}</h2>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Student Name</TableHead>
                                <TableHead className="text-center">Status</TableHead>
                                <TableHead className="text-right">Mark as Present</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {students.map((student) => (
                                <TableRow key={student.id}>
                                    <TableCell className="font-medium">{student.name}</TableCell>
                                    <TableCell className="text-center">
                                        <Badge variant={student.status === 'present' ? 'default' : 'destructive'}>
                                            {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex items-center justify-end">
                                            <Switch
                                                id={`status-${student.id}`}
                                                checked={student.status === "present"}
                                                onCheckedChange={(checked) => handleStatusChange(student.id, checked)}
                                                aria-label={`Mark ${student.name} as present`}
                                            />
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            ) : (
                <div className="text-center text-muted-foreground py-12">
                    <p>Please select a subject to view attendance records.</p>
                </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
