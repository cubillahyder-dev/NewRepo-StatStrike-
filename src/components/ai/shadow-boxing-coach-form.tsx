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
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  ShadowBoxingDrillCoachInput,
  generateShadowBoxingDrill,
} from '@/ai/flows/shadow-boxing-drill-coach';
import { useAiAction } from '@/hooks/use-ai-action';
import { Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

const formSchema = z.object({
  experienceLevel: z.enum(['beginner', 'intermediate', 'advanced']),
  workoutDurationMinutes: z.coerce.number().min(5, 'Duration must be at least 5 minutes.'),
  preferredPunches: z.string().min(1, 'Please enter at least one punch type.'),
  focusArea: z.string().min(1, 'Please specify a focus area.'),
});

export function ShadowBoxingCoachForm() {
  const { execute, data, isLoading, error } = useAiAction(generateShadowBoxingDrill);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      experienceLevel: 'intermediate',
      workoutDurationMinutes: 15,
      preferredPunches: 'jab, cross, hook, uppercut',
      focusArea: 'speed and accuracy',
    },
  });

  function onSubmit(values: ShadowBoxingDrillCoachInput) {
    execute(values);
  }

  return (
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <FormField
              control={form.control}
              name="experienceLevel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Experience Level</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your experience level" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="workoutDurationMinutes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Duration (minutes)</FormLabel>
                  <FormControl>
                    <Input type="number" min="5" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="preferredPunches"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Preferred Punches</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., jab, cross, hook" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="focusArea"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Focus Area</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., speed, power, footwork" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Generate Drill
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
                    <p className="font-semibold">Generating your drill...</p>
                    <p className="text-sm text-muted-foreground">Your AI coach is preparing your shadow boxing routine.</p>
                </div>
            </CardContent>
        </Card>
      )}

      {data && (
        <Card className="mt-8">
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-4">Your Shadow Boxing Drill:</h3>
            <div className="prose prose-invert prose-sm max-w-none whitespace-pre-wrap rounded-md bg-input/50 p-4">
              {data.drill}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
