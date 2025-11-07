'use server';

/**
 * @fileOverview Compares two images and returns a similarity score.
 *
 * - determineImageSimilarity - A function that compares two images and returns a similarity score.
 * - DetermineImageSimilarityInput - The input type for the determineImageSimilarity function.
 * - DetermineImageSimilarityOutput - The return type for the determineImageSimilarity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetermineImageSimilarityInputSchema = z.object({
  image1DataUri: z
    .string()
    .describe(
      "A photo of the first image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  image2DataUri: z
    .string()
    .describe(
      "A photo of the second image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type DetermineImageSimilarityInput = z.infer<typeof DetermineImageSimilarityInputSchema>;

const DetermineImageSimilarityOutputSchema = z.object({
  similarityScore: z
    .number()
    .describe('The similarity score between the two images, ranging from 0 to 1.'),
  areSimilar: z.boolean().describe('Whether the images are similar based on a threshold of 0.75.'),
});
export type DetermineImageSimilarityOutput = z.infer<typeof DetermineImageSimilarityOutputSchema>;

export async function determineImageSimilarity(
  input: DetermineImageSimilarityInput
): Promise<DetermineImageSimilarityOutput> {
  return determineImageSimilarityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'determineImageSimilarityPrompt',
  input: {schema: DetermineImageSimilarityInputSchema},
  output: {schema: DetermineImageSimilarityOutputSchema},
  prompt: `You are an AI that compares two images and determines their similarity.

  Provide a similarity score between 0 and 1. A score of 1 indicates that the images are identical, while a score of 0 indicates that the images are completely different.

  Based on the similarity score, determine if the images are similar. If the similarity score is greater than or equal to 0.75, then the images are considered similar, and the "areSimilar" field should be set to true.

  Here are the two images to compare:

  Image 1: {{media url=image1DataUri}}
  Image 2: {{media url=image2DataUri}}

  Ensure that the similarityScore is a valid number between 0 and 1, and areSimilar is a boolean value.
  `,
});

const determineImageSimilarityFlow = ai.defineFlow(
  {
    name: 'determineImageSimilarityFlow',
    inputSchema: DetermineImageSimilarityInputSchema,
    outputSchema: DetermineImageSimilarityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
