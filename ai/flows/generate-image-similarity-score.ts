'use server';
/**
 * @fileOverview AI flow to generate a similarity score between two images.
 *
 * - generateImageSimilarityScore - Compares two images and returns a similarity score.
 * - ImageSimilarityInput - The input type for the generateImageSimilarityScore function.
 * - ImageSimilarityOutput - The return type for the generateImageSimilarityScore function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImageSimilarityInputSchema = z.object({
  image1DataUri: z
    .string()
    .describe(
      "The first image as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  image2DataUri: z
    .string()
    .describe(
      "The second image as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ImageSimilarityInput = z.infer<typeof ImageSimilarityInputSchema>;

const ImageSimilarityOutputSchema = z.object({
  similarityScore: z
    .number()
    .describe('The similarity score between the two images, ranging from 0 to 1.'),
});
export type ImageSimilarityOutput = z.infer<typeof ImageSimilarityOutputSchema>;

export async function generateImageSimilarityScore(
  input: ImageSimilarityInput
): Promise<ImageSimilarityOutput> {
  return imageSimilarityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'imageSimilarityPrompt',
  input: {schema: ImageSimilarityInputSchema},
  output: {schema: ImageSimilarityOutputSchema},
  prompt: `You are an AI expert in image analysis. Your task is to compare two images and provide a similarity score between 0 and 1.

  Respond with a JSON object.

  Image 1: {{media url=image1DataUri}}
  Image 2: {{media url=image2DataUri}}

  Based on your analysis, provide a similarity score as a JSON formatted object.`,
});

const imageSimilarityFlow = ai.defineFlow(
  {
    name: 'imageSimilarityFlow',
    inputSchema: ImageSimilarityInputSchema,
    outputSchema: ImageSimilarityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
