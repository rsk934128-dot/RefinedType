'use server';
/**
 * @fileOverview This file defines a Genkit flow for rephrasing existing text to improve clarity, style, and overall quality.
 *
 * - rephraseText - A function that takes input text and rephrases it using AI.
 * - RephraseTextInput - The input type for the rephraseText function.
 * - RephraseTextOutput - The return type for the rephraseText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RephraseTextInputSchema = z.object({
  text: z.string().describe('The text to be rephrased.'),
  tone: z.string().optional().describe('The desired tone for the rephrased text.'),
});
export type RephraseTextInput = z.infer<typeof RephraseTextInputSchema>;

const RephraseTextOutputSchema = z.object({
  rephrasedText: z.string().describe('The rephrased text.'),
});
export type RephraseTextOutput = z.infer<typeof RephraseTextOutputSchema>;

const shouldRephraseTool = ai.defineTool({
  name: 'shouldRephraseTool',
  description: 'Determines whether a given segment of text should be rephrased to improve clarity, style, and overall quality.',
  inputSchema: z.object({
    textSegment: z.string().describe('The segment of text to evaluate for rephrasing.'),
  }),
  outputSchema: z.boolean().describe('True if the text segment should be rephrased, false otherwise.'),
}, async (input) => {
  // In a real application, this would involve a more sophisticated analysis.
  // For this example, we'll just return true if the text segment is longer than 20 words.
  return input.textSegment.split(/\s+/).length > 20;
});

const rephraseTextPrompt = ai.definePrompt({
  name: 'rephraseTextPrompt',
  input: {schema: RephraseTextInputSchema},
  output: {schema: RephraseTextOutputSchema},
  tools: [shouldRephraseTool],
  prompt: `You are an AI writing assistant. Rephrase the text below to improve clarity and flow while preserving original meaning. Use the shouldRephraseTool to decide if the text needs to be rephrased.
{{#if tone}}
Adopt a {{{tone}}} tone for the rephrased text.
{{else}}
Preserve the original tone of the text.
{{/if}}

Original Text: {{{text}}}

Rephrased Text:`,
});


const rephraseTextFlow = ai.defineFlow({
  name: 'rephraseTextFlow',
  inputSchema: RephraseTextInputSchema,
  outputSchema: RephraseTextOutputSchema,
}, async (input) => {
  const {output} = await rephraseTextPrompt(input);
  return output!;
});

export async function rephraseText(input: RephraseTextInput): Promise<RephraseTextOutput> {
  return rephraseTextFlow(input);
}
