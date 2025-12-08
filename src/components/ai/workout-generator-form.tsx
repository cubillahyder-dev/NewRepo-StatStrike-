'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import {
  PersonalizedWorkoutPlanInput,
  generatePersonalizedWorkoutPlan,
} from '@/ai/flows/generate-personalized-workout-plans';
import { useAiAction } from '@/hooks/use-ai-action';
import { Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

const formSchema = z.object({
  workoutHistory: z.string().min(1, 'Please provide some workout history.'),
  goals: z.string().min(1, 'Please state your fitness goals.'),
  preferredMartialArtsStyle: z.string().min(1, 'Please enter a preferred style.'),
  otherParameters: z.string().optional(),
});

export function WorkoutGeneratorForm() {
  const { execute, data, isLoading, error } = useAiAction(generatePersonalizedWorkoutPlan);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      workoutHistory: '3 times a week, focus on cardio and boxing drills.',
      goals: 'Improve stamina and footwork.',
      preferredMartialArtsStyle: 'Boxing',
      otherParameters: 'Limited access to heavy bag.',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    // Ensure `otherParameters` is always a string to match the server input schema
    execute({ ...(values as PersonalizedWorkoutPlanInput), otherParameters: values.otherParameters ?? '' });
  }

  return (
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="goals"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fitness Goals</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Improve stamina, learn new combos" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="preferredMartialArtsStyle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Preferred Martial Arts Style</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Boxing, Muay Thai, BJJ" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="workoutHistory"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Workout History</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Describe your recent workout activities..."
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  e.g., Frequency, types of exercises, duration.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="otherParameters"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Other Considerations</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="e.g., Available equipment, time constraints, injuries"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Generate Workout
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
                    <p className="font-semibold">Generating your personalized plan...</p>
                    <p className="text-sm text-muted-foreground">The AI is crafting the perfect workout for you.</p>
                </div>
            </CardContent>
        </Card>
      )}

      {data && (
        <Card className="mt-8">
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-4">Your Personalized Workout Plan:</h3>
            <div className="prose prose-invert prose-sm max-w-none whitespace-pre-wrap rounded-md bg-input/50 p-4">
              {data.workoutPlan}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
