'use server';

/**
 * @fileOverview Generates personalized workout plans based on user data.
 *
 * - generatePersonalizedWorkoutPlan - A function that generates a personalized workout plan.
 * - PersonalizedWorkoutPlanInput - The input type for the generatePersonalizedWorkoutPlan function.
 * - PersonalizedWorkoutPlanOutput - The return type for the generatePersonalizedWorkoutPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedWorkoutPlanInputSchema = z.object({
  workoutHistory: z.string().describe('The user workout history.'),
  goals: z.string().describe('The fitness goals of the user.'),
  preferredMartialArtsStyle: z.string().describe('The preferred martial arts style of the user.'),
  otherParameters: z.string().describe('Any other parameters that need to be consider.'),
});
export type PersonalizedWorkoutPlanInput = z.infer<typeof PersonalizedWorkoutPlanInputSchema>;

const PersonalizedWorkoutPlanOutputSchema = z.object({
  workoutPlan: z.string().describe('The workout plan generated based on the input parameters.'),
});
export type PersonalizedWorkoutPlanOutput = z.infer<typeof PersonalizedWorkoutPlanOutputSchema>;

export async function generatePersonalizedWorkoutPlan(input: PersonalizedWorkoutPlanInput): Promise<PersonalizedWorkoutPlanOutput> {
  return generatePersonalizedWorkoutPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedWorkoutPlanPrompt',
  input: {schema: PersonalizedWorkoutPlanInputSchema},
  output: {schema: PersonalizedWorkoutPlanOutputSchema},
  prompt: `You are an expert martial arts trainer. You will generate a personalized workout plan based on the user's workout history, goals, preferred martial arts style, and other parameters.

Workout History: {{{workoutHistory}}}
Goals: {{{goals}}}
Preferred Martial Arts Style: {{{preferredMartialArtsStyle}}}
Other Parameters: {{{otherParameters}}}

Generate a workout plan that is efficient and helps the user reach their fitness objectives. Return only workout plan details.`, 
});

const generatePersonalizedWorkoutPlanFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedWorkoutPlanFlow',
    inputSchema: PersonalizedWorkoutPlanInputSchema,
    outputSchema: PersonalizedWorkoutPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
