import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function FunctionsPage() {
    return (
        <div className="space-y-8">
            <div className="text-center">
                <h1 className="text-3xl font-bold font-headline">Cloud Functions</h1>
                <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                    Run backend code in response to events triggered by Firebase features and HTTPS requests, without managing servers.
                </p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Example: Resizing Images</CardTitle>
                    <CardDescription>
                        A Cloud Function could automatically resize images upon upload to Firebase Storage, creating thumbnails.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="bg-muted rounded-lg p-4 font-code text-sm overflow-x-auto">
                        <pre><code>
{`
exports.resizeImage = functions.storage.object().onFinalize(async (object) => {
  // ... logic to download, resize, and re-upload image
  console.log('Image resized successfully!');
});
`}
                        </code></pre>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Example: Sending Welcome Emails</CardTitle>
                    <CardDescription>
                        A Cloud Function can be triggered when a new user signs up to send them a welcome email.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="bg-muted rounded-lg p-4 font-code text-sm overflow-x-auto">
                        <pre><code>
{`
exports.sendWelcomeEmail = functions.auth.user().onCreate((user) => {
  // ... logic to send an email using a service like SendGrid
  console.log(\`Welcome email sent to \${user.email}\`);
});
`}
                        </code></pre>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
