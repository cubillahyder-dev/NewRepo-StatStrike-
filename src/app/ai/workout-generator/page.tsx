import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GitBranch } from "lucide-react";
import { WorkoutGeneratorForm } from "@/components/ai/workout-generator-form";

export default function AIWorkoutGeneratorPage() {
  return (
    <div className="max-w-3xl mx-auto">
        <Card>
            <CardHeader>
                <div className="flex items-center gap-4">
                    <GitBranch className="w-10 h-10 text-primary" />
                    <div>
                        <CardTitle className="text-2xl font-bold">AI Workout Generator</CardTitle>
                        <CardDescription>Tell our AI your goals, and get a personalized training plan.</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <WorkoutGeneratorForm />
            </CardContent>
        </Card>
    </div>
  );
}
