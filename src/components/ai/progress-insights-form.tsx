'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ProgressInsightsInput,
  provideProgressInsights,
} from '@/ai/flows/provide-progress-insights';
import { useAiAction } from '@/hooks/use-ai-action';
import { Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

const formSchema = z.object({
  workoutLogs: z.string().min(1, 'Please provide some workout logs.'),
  fitnessGoals: z.string().min(1, 'Please state your fitness goals.'),
  performanceMetrics: z.string().min(1, 'Please enter performance metrics.'),
});

const defaultWorkoutLogs = JSON.stringify([
    { date: '2024-07-20', type: 'Boxing', duration_min: 45, rpe: 8 },
    { date: '2024-07-22', type: 'Kicking', duration_min: 60, rpe: 7 },
    { date: '2024-07-24', type: 'Sparring', duration_min: 30, rpe: 9 },
], null, 2);

const defaultFitnessGoals = JSON.stringify([
    { goal: 'Increase kick speed', target: '10% faster by next month' },
    { goal: 'Improve cardio for 5-round fights', status: 'ongoing' },
], null, 2);

const defaultPerformanceMetrics = JSON.stringify([
    { metric: 'Max punch speed', value: '25 mph' },
    { metric: 'Average roundhouse kick height', value: 'head level' },
], null, 2);

export function ProgressInsightsForm() {
  const { execute, data, isLoading, error } = useAiAction(provideProgressInsights);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      workoutLogs: defaultWorkoutLogs,
      fitnessGoals: defaultFitnessGoals,
      performanceMetrics: defaultPerformanceMetrics,
    },
  });

  function onSubmit(values: ProgressInsightsInput) {
    execute(values);
  }

  return (
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="workoutLogs"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Workout Logs (JSON)</FormLabel>
                <FormControl>
                  <Textarea className="min-h-[150px] font-code text-xs" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="fitnessGoals"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Fitness Goals (JSON)</FormLabel>
                <FormControl>
                  <Textarea className="min-h-[120px] font-code text-xs" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="performanceMetrics"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Performance Metrics (JSON)</FormLabel>
                <FormControl>
                  <Textarea className="min-h-[120px] font-code text-xs" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Get Insights
          </Button>
        </form>
      </Form>

       {error && (
        <Alert variant="destructive" className="mt-8">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {isLoading && (
         <Card className="mt-8">
            <CardContent className="pt-6">
                <div className="flex flex-col items-center justify-center gap-3 text-center">
                    <Loader2 className="h-10 w-10 animate-spin text-primary"/>
                    <p className="font-semibold">Analyzing your progress...</p>
                    <p className="text-sm text-muted-foreground">The AI is reviewing your data to provide valuable insights.</p>
                </div>
            </CardContent>
        </Card>
      )}

      {data && (
        <div className="mt-8 space-y-6">
            <Card>
                <CardHeader><CardTitle>AI Insights</CardTitle></CardHeader>
                <CardContent><p className="prose prose-invert prose-sm max-w-none">{data.insights}</p></CardContent>
            </Card>
             <Card>
                <CardHeader><CardTitle>Suggested Schedule</CardTitle></CardHeader>
                <CardContent><div className="prose prose-invert prose-sm max-w-none whitespace-pre-wrap rounded-md bg-input/50 p-4">{data.suggestedSchedule}</div></CardContent>
            </Card>
             <Card>
                <CardHeader><CardTitle>Suggested Techniques</CardTitle></CardHeader>
                <CardContent><div className="prose prose-invert prose-sm max-w-none whitespace-pre-wrap rounded-md bg-input/50 p-4">{data.suggestedTechniques}</div></CardContent>
            </Card>
            <Card>
                <CardHeader><CardTitle>Highlighted Metrics</CardTitle></CardHeader>
                <CardContent><div className="prose prose-invert prose-sm max-w-none whitespace-pre-wrap rounded-md bg-input/50 p-4">{data.highlightedMetrics}</div></CardContent>
            </Card>
        </div>
      )}
    </div>
  );
}
