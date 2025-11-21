"use client"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import placeholderData from "@/lib/placeholder-images.json";

export default function RealtimePage() {
  const avatar1 = placeholderData.placeholderImages.find(p => p.id === 'avatar1');
  const userAvatar = placeholderData.placeholderImages.find(p => p.id === 'user-avatar');
  const avatar2 = placeholderData.placeholderImages.find(p => p.id === 'avatar2');

  return (
    <div className="space-y-8">
        <div className="text-center">
            <h1 className="text-3xl font-bold font-headline">Realtime Database</h1>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                Store and sync data between your users in realtime, allowing you to build collaborative and engaging applications.
            </p>
        </div>
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>Live Chat Demo</CardTitle>
                <CardDescription>Messages here would appear instantly for all users.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col h-[500px]">
                <ScrollArea className="flex-1 p-4 border rounded-lg mb-4 bg-muted/20">
                    <div className="space-y-4">
                        <div className="flex items-start gap-3">
                            <Avatar>
                                {avatar1 && <AvatarImage src={avatar1.imageUrl} data-ai-hint={avatar1.imageHint}/>}
                                <AvatarFallback>A</AvatarFallback>
                            </Avatar>
                            <div className="bg-card p-3 rounded-lg shadow-sm">
                                <p className="font-semibold text-sm">Alice</p>
                                <p>Hey everyone, this is a cool demo!</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3 flex-row-reverse">
                            <Avatar>
                                {userAvatar && <AvatarImage src={userAvatar.imageUrl} data-ai-hint={userAvatar.imageHint}/>}
                                <AvatarFallback>U</AvatarFallback>
                            </Avatar>
                            <div className="bg-primary text-primary-foreground p-3 rounded-lg shadow-sm">
                                <p className="font-semibold text-sm">You</p>
                                <p>I agree, realtime updates are powerful.</p>
                            </div>
                        </div>
                         <div className="flex items-start gap-3">
                            <Avatar>
                                {avatar2 && <AvatarImage src={avatar2.imageUrl} data-ai-hint={avatar2.imageHint}/>}
                                <AvatarFallback>B</AvatarFallback>
                            </Avatar>
                            <div className="bg-card p-3 rounded-lg shadow-sm">
                                <p className="font-semibold text-sm">Bob</p>
                                <p>Imagine this for a collaborative app.</p>
                            </div>
                        </div>
                    </div>
                </ScrollArea>
                <div className="flex gap-2">
                    <Input placeholder="Type your message..." />
                    <Button>Send</Button>
                </div>
            </CardContent>
        </Card>
    </div>
  )
}
