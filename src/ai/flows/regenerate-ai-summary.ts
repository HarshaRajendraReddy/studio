'use server';

/**
 * @fileOverview A flow to regenerate the AI summary for an event.
 *
 * - regenerateAiSummary - A function that regenerates the AI summary for an event.
 * - RegenerateAiSummaryInput - The input type for the regenerateAiSummary function.
 * - RegenerateAiSummaryOutput - The return type for the regenerateAiSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RegenerateAiSummaryInputSchema = z.object({
  eventId: z.string().describe('The ID of the event to regenerate the summary for.'),
  eventTitle: z.string().describe('The title of the event.'),
  eventDescription: z.string().describe('The description of the event.'),
});
export type RegenerateAiSummaryInput = z.infer<typeof RegenerateAiSummaryInputSchema>;

const RegenerateAiSummaryOutputSchema = z.object({
  summaryAI: z.string().describe('The AI-generated summary of the event.'),
});
export type RegenerateAiSummaryOutput = z.infer<typeof RegenerateAiSummaryOutputSchema>;

export async function regenerateAiSummary(input: RegenerateAiSummaryInput): Promise<RegenerateAiSummaryOutput> {
  return regenerateAiSummaryFlow(input);
}

const summarizeEventPrompt = ai.definePrompt({
  name: 'summarizeEventPrompt',
  input: {schema: RegenerateAiSummaryInputSchema},
  output: {schema: RegenerateAiSummaryOutputSchema},
  prompt: `You are an expert at creating concise and engaging summaries of volunteer events.

  Please generate a summary of the following event:

  Title: {{{eventTitle}}}
  Description: {{{eventDescription}}}
  `,
});

const regenerateAiSummaryFlow = ai.defineFlow(
  {
    name: 'regenerateAiSummaryFlow',
    inputSchema: RegenerateAiSummaryInputSchema,
    outputSchema: RegenerateAiSummaryOutputSchema,
  },
  async input => {
    const {output} = await summarizeEventPrompt(input);
    return output!;
  }
);
