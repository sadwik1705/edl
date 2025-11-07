'use server';

import {
  determineImageSimilarity,
  type DetermineImageSimilarityOutput,
} from '@/ai/flows/determine-image-similarity';

export async function compareImages(
  image1DataUri: string,
  image2DataUri: string
): Promise<DetermineImageSimilarityOutput> {
  if (!image1DataUri || !image2DataUri) {
    throw new Error('Both images must be provided.');
  }

  try {
    const result = await determineImageSimilarity({
      image1DataUri,
      image2DataUri,
    });
    return result;
  } catch (e) {
    console.error('AI comparison failed:', e);
    throw new Error('Failed to compare images due to an AI processing error. Please try again later.');
  }
}
