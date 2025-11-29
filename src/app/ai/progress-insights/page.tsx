import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart } from "lucide-react";
import { ProgressInsightsForm } from "@/components/ai/progress-insights-form";

export default function AIProgressInsightsPage() {
  return (
    <div className="max-w-3xl mx-auto">
        <Card>
            <CardHeader>
                <div className="flex items-center gap-4">
                    <BarChart className="w-10 h-10 text-primary" />
                    <div>
                        <CardTitle className="text-2xl font-bold">AI Progress Insights</CardTitle>
                        <CardDescription>Get AI-driven feedback on your training data to accelerate your growth.</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <ProgressInsightsForm />
            </CardContent>
        </Card>
    </div>
  );
}
