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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { FilePlus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  drills: z.string().min(10, 'Please describe your drills in at least 10 characters.'),
  rounds: z.coerce.number().min(1, 'Please enter at least 1 round.'),
  duration: z.coerce.number().min(1, 'Duration must be at least 1 minute.'),
  rpe: z.array(z.number()).min(1).max(1),
});

export default function WorkoutLogPage() {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      drills: '',
      rounds: 1,
      duration: 30,
      rpe: [5],
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Workout Logged!",
      description: "Your session has been successfully saved.",
    });
    form.reset();
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
             <FilePlus className="w-8 h-8 text-primary"/>
            <div>
              <CardTitle className="text-2xl font-bold">Log Workout</CardTitle>
              <CardDescription>Record your training session details.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="drills"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Drills / Exercises</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Jab-cross combos, roundhouse kicks, sparring..."
                        className="min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField
                  control={form.control}
                  name="rounds"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Rounds</FormLabel>
                      <FormControl>
                        <Input type="number" min="1" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="duration"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Duration (minutes)</FormLabel>
                      <FormControl>
                        <Input type="number" min="1" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="rpe"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Rate of Perceived Exertion (RPE): {field.value?.[0] ?? ''}</FormLabel>
                    <FormControl>
                      <Slider
                        min={1}
                        max={10}
                        step={1}
                        defaultValue={[5]}
                        onValueChange={(value) => field.onChange(value)}
                      />
                    </FormControl>
                     <FormDescription>
                       1 = Very Light Activity, 10 = Max Effort Activity.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" size="lg">Log Workout</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
