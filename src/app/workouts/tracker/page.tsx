import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Video } from "lucide-react";

export default function MotionTrackerPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] text-center">
        <Card className="w-full max-w-2xl">
            <CardHeader>
                <div className="flex flex-col items-center gap-4">
                    <Video className="w-12 h-12 text-primary" />
                    <CardTitle className="text-3xl font-bold">Motion Tracker</CardTitle>
                    <CardDescription className="text-lg">Track your punches, kicks, and movements in real-time.</CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                <div className="aspect-video bg-input rounded-lg flex flex-col items-center justify-center p-8">
                     <h3 className="text-2xl font-bold text-primary-foreground mb-2">Coming Soon!</h3>
                     <p className="text-muted-foreground">Our advanced AI motion capture feature is under development. Get ready to analyze your form like never before!</p>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
