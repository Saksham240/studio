import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const users = [
  { id: 'user-001', name: 'Alice', email: 'alice@example.com', role: 'Admin' },
  { id: 'user-002', name: 'Bob', email: 'bob@example.com', role: 'User' },
  { id: 'user-003', name: 'Charlie', email: 'charlie@example.com', role: 'User' },
  { id: 'user-004', name: 'Diana', email: 'diana@example.com', role: 'Editor' },
];

export default function FirestorePage() {
    return (
        <div className="space-y-8">
            <div className="text-center">
                <h1 className="text-3xl font-bold font-headline">Firestore Data Storage</h1>
                <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                    A flexible, scalable NoSQL cloud database to store and sync data for client- and server-side development.
                </p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>User Data</CardTitle>
                    <CardDescription>This is a sample table showing user data that could be stored in Firestore.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>User ID</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Role</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {users.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell className="font-mono">{user.id}</TableCell>
                                    <TableCell>{user.name}</TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>
                                        <Badge variant={user.role === 'Admin' ? 'default' : 'secondary'}>{user.role}</Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
