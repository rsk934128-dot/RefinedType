'use server';

/**
 * @fileOverview A grammar and spell check AI agent.
 *
 * - checkGrammarAndSpelling - A function that handles the grammar and spell checking process.
 * - CheckGrammarAndSpellingInput - The input type for the checkGrammarAndSpelling function.
 * - CheckGrammarAndSpellingOutput - The return type for the checkGrammarAndSpelling function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CheckGrammarAndSpellingInputSchema = z.object({
  text: z.string().describe('The text to check for grammar and spelling errors.'),
});
export type CheckGrammarAndSpellingInput = z.infer<typeof CheckGrammarAndSpellingInputSchema>;

const CheckGrammarAndSpellingOutputSchema = z.object({
  correctedText: z.string().describe('The text corrected for grammar and spelling errors.'),
});
export type CheckGrammarAndSpellingOutput = z.infer<typeof CheckGrammarAndSpellingOutputSchema>;

export async function checkGrammarAndSpelling(input: CheckGrammarAndSpellingInput): Promise<CheckGrammarAndSpellingOutput> {
  return checkGrammarAndSpellingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'checkGrammarAndSpellingPrompt',
  input: {schema: CheckGrammarAndSpellingInputSchema},
  output: {schema: CheckGrammarAndSpellingOutputSchema},
  prompt: `You are an expert editor. Correct grammar and spelling only. Do not rephrase or change meaning. If no grammatical errors are found, return the original text unchanged.

Text to correct:
{{{text}}}`,
});

const checkGrammarAndSpellingFlow = ai.defineFlow(
  {
    name: 'checkGrammarAndSpellingFlow',
    inputSchema: CheckGrammarAndSpellingInputSchema,
    outputSchema: CheckGrammarAndSpellingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
