'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { seedDatabase } from "@/lib/services";
import { useToast } from "@/hooks/use-toast";

export default function AdminPage() {
    const { toast } = useToast();

    const handleSeed = async () => {
        try {
            const result = await seedDatabase();
            toast({
                title: "Success",
                description: result.message,
            });
        } catch (error) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "There was an error seeding the database.",
            });
            console.error(error);
        }
    };

    return (
        <div className="container mx-auto py-12">
            <Card className="max-w-md mx-auto">
                <CardHeader>
                    <CardTitle>Admin Control Panel</CardTitle>
                    <CardDescription>Use these tools to manage the application data.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col gap-4">
                        <h3 className="font-semibold">Database</h3>
                        <div className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                                <p className="font-medium">Seed Database</p>
                                <p className="text-sm text-muted-foreground">Populate Firestore with initial data.</p>
                            </div>
                            <Button onClick={handleSeed}>Seed</Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
