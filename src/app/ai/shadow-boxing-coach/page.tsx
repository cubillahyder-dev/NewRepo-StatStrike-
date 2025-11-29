import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BotMessageSquare } from "lucide-react";
import { ShadowBoxingCoachForm } from "@/components/ai/shadow-boxing-coach-form";

export default function AIShadowBoxingCoachPage() {
  return (
    <div className="max-w-3xl mx-auto">
        <Card>
            <CardHeader>
                <div className="flex items-center gap-4">
                    <BotMessageSquare className="w-10 h-10 text-primary" />
                    <div>
                        <CardTitle className="text-2xl font-bold">AI Shadow Boxing Coach</CardTitle>
                        <CardDescription>Get a real-time, AI-generated drill to follow for your shadow boxing workout.</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <ShadowBoxingCoachForm />
            </CardContent>
        </Card>
    </div>
  );
}
