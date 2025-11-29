'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating shadow boxing drills.
 *
 * The flow takes user preferences and workout history as input and generates a sequence of punch combinations
 * for a shadow boxing workout.
 *
 * @interface ShadowBoxingDrillCoachInput - Defines the input schema for the shadow boxing drill coach flow.
 * @interface ShadowBoxingDrillCoachOutput - Defines the output schema for the shadow boxing drill coach flow.
 * @function generateShadowBoxingDrill - The main function to generate a shadow boxing drill.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ShadowBoxingDrillCoachInputSchema = z.object({
  experienceLevel: z
    .enum(['beginner', 'intermediate', 'advanced'])
    .describe('The experience level of the user in martial arts.'),
  workoutDurationMinutes: z
    .number()
    .describe('The duration of the workout in minutes.'),
  preferredPunches: z
    .string()
    .describe(
      'The punches the user prefers to practice, separated by commas (e.g., jab, cross, hook).'
    ),
  focusArea: z
    .string()
    .describe(
      'The focus area for the workout (e.g., speed, power, technique).'
    ),
});
export type ShadowBoxingDrillCoachInput = z.infer<typeof ShadowBoxingDrillCoachInputSchema>;

const ShadowBoxingDrillCoachOutputSchema = z.object({
  drill: z
    .string()
    .describe(
      'A sequence of punch combinations for the shadow boxing workout, with instructions and timing cues.'
    ),
});
export type ShadowBoxingDrillCoachOutput = z.infer<typeof ShadowBoxingDrillCoachOutputSchema>;

export async function generateShadowBoxingDrill(input: ShadowBoxingDrillCoachInput): Promise<ShadowBoxingDrillCoachOutput> {
  return shadowBoxingDrillCoachFlow(input);
}

const shadowBoxingDrillCoachPrompt = ai.definePrompt({
  name: 'shadowBoxingDrillCoachPrompt',
  input: {schema: ShadowBoxingDrillCoachInputSchema},
  output: {schema: ShadowBoxingDrillCoachOutputSchema},
  prompt: `You are a martial arts trainer, and you generate specific shadow boxing drills. 

  Consider the user's experience level, workout duration, preferred punches, and focus area to create a tailored workout plan. 

  Experience Level: {{{experienceLevel}}}
  Workout Duration: {{{workoutDurationMinutes}}} minutes
  Preferred Punches: {{{preferredPunches}}}
  Focus Area: {{{focusArea}}}

  Generate a series of punch combinations, including instructions and timing cues, suitable for the user. The drill should be structured with warm up, active shadow boxing and cool down sections. The active section should include a variety of different combinations involving preferred punches.
  `,
});

const shadowBoxingDrillCoachFlow = ai.defineFlow(
  {
    name: 'shadowBoxingDrillCoachFlow',
    inputSchema: ShadowBoxingDrillCoachInputSchema,
    outputSchema: ShadowBoxingDrillCoachOutputSchema,
  },
  async input => {
    const {output} = await shadowBoxingDrillCoachPrompt(input);
    return output!;
  }
);
