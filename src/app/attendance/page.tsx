import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, XCircle } from "lucide-react";

type Subject = {
  name: string;
  attended: number;
  total: number;
};

const subjects: Subject[] = [
  { name: "Design Thinking", attended: 25, total: 30 },
  { name: "Basic Electrical Engineering", attended: 28, total: 30 },
  { name: "Mathematics for AI", attended: 30, total: 30 },
  { name: "Professional Communication", attended: 22, total: 25 },
  { name: "Basic Electrical Engineering Lab", attended: 14, total: 15 },
  { name: "Physics Lab", attended: 15, total: 15 },
  { name: "Engineering Physics", attended: 27, total: 30 },
  { name: "Introduction to Python Programming", attended: 29, total: 30 },
  { name: "Python Programming Lab", attended: 15, total: 15 },
];

const AttendanceStatus = ({ attended, total }: { attended: number; total: number }) => {
  const percentage = (attended / total) * 100;
  const isAboveThreshold = percentage >= 75;

  return (
    <div className="flex items-center gap-2">
      {isAboveThreshold ? (
        <CheckCircle className="h-5 w-5 text-green-500" />
      ) : (
        <XCircle className="h-5 w-5 text-destructive" />
      )}
      <span className={isAboveThreshold ? "text-green-500" : "text-destructive"}>
        {isAboveThreshold ? "On Track" : "Low"}
      </span>
    </div>
  );
};


export default function AttendancePage() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold font-headline">Student Attendance</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Track your attendance for all subjects. A minimum of 75% attendance is required.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Attendance Record</CardTitle>
          <CardDescription>
            Here is your current attendance status for each subject.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-1/3">Subject</TableHead>
                <TableHead className="text-center">Classes Attended</TableHead>
                <TableHead className="w-1/3 text-center">Attendance Progress</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {subjects.map((subject) => {
                const attendancePercentage = (subject.attended / subject.total) * 100;
                return (
                  <TableRow key={subject.name}>
                    <TableCell className="font-medium">{subject.name}</TableCell>
                    <TableCell className="text-center">{subject.attended} / {subject.total}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                         <Progress value={attendancePercentage} className="w-full" />
                         <span>{attendancePercentage.toFixed(0)}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                        <AttendanceStatus attended={subject.attended} total={subject.total} />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
