'use server';

/**
 * @fileOverview AI-driven insights on martial arts fitness progress.
 *
 * - provideProgressInsights - A function that provides insights on fitness progress.
 * - ProgressInsightsInput - The input type for the provideProgressInsights function.
 * - ProgressInsightsOutput - The return type for the provideProgressInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProgressInsightsInputSchema = z.object({
  workoutLogs: z.string().describe('A list of previous workout logs, as a JSON string.'),
  fitnessGoals: z.string().describe('A list of current fitness goals, as a JSON string.'),
  performanceMetrics: z
    .string()
    .describe('A list of key performance metrics, as a JSON string.'),
});
export type ProgressInsightsInput = z.infer<typeof ProgressInsightsInputSchema>;

const ProgressInsightsOutputSchema = z.object({
  insights: z.string().describe('AI-driven insights on martial arts fitness progress.'),
  suggestedSchedule: z
    .string()
    .describe('A suggested training schedule based on progress and goals.'),
  suggestedTechniques: z
    .string()
    .describe('Suggested training techniques to improve skills.'),
  highlightedMetrics: z
    .string()
    .describe('Highlighted key performance metrics and their analysis.'),
});
export type ProgressInsightsOutput = z.infer<typeof ProgressInsightsOutputSchema>;

export async function provideProgressInsights(
  input: ProgressInsightsInput
): Promise<ProgressInsightsOutput> {
  return provideProgressInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'progressInsightsPrompt',
  input: {schema: ProgressInsightsInputSchema},
  output: {schema: ProgressInsightsOutputSchema},
  prompt: `You are an AI martial arts training assistant providing progress insights to users based on their workout logs, fitness goals, and performance metrics.

Analyze the following data and provide insights, a suggested training schedule, suggested techniques, and highlighted key performance metrics.

Workout Logs: {{{workoutLogs}}}
Fitness Goals: {{{fitnessGoals}}}
Performance Metrics: {{{performanceMetrics}}}

Provide the output in JSON format.`,
});

const provideProgressInsightsFlow = ai.defineFlow(
  {
    name: 'provideProgressInsightsFlow',
    inputSchema: ProgressInsightsInputSchema,
    outputSchema: ProgressInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
