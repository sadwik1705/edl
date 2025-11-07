'use client';

import { useState } from 'react';
import { Loader2, GitCompareArrows } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { compareImages } from '@/app/actions';
import ImageUploader from '@/components/image-uploader';
import SimilarityResult from '@/components/similarity-result';

type Result = {
  similarityScore: number;
  areSimilar: boolean;
};

export default function ImageComparator() {
  const [image1, setImage1] = useState<string | null>(null);
  const [image2, setImage2] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleCompare = async () => {
    if (!image1 || !image2) {
      toast({
        title: 'Missing Images',
        description: 'Please upload both images before comparing.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const comparisonResult = await compareImages(image1, image2);
      setResult(comparisonResult);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
      toast({
        title: 'Comparison Failed',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setImage1(null);
    setImage2(null);
    setResult(null);
    setIsLoading(false);
  };
  
  if (result) {
    return (
      <div className="w-full flex flex-col items-center">
        <SimilarityResult score={result.similarityScore} areSimilar={result.areSimilar} />
        <Button onClick={handleReset} className="mt-8" variant="outline">
          Compare Again
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center gap-8">
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
        <ImageUploader onImageUpload={setImage1} uploadedImage={image1} />
        <ImageUploader onImageUpload={setImage2} uploadedImage={image2} />
      </div>

      <Button
        onClick={handleCompare}
        disabled={!image1 || !image2 || isLoading}
        size="lg"
        className="font-headline font-semibold text-lg"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Analyzing...
          </>
        ) : (
          <>
            <GitCompareArrows className="mr-2 h-5 w-5" />
            Compare Images
          </>
        )}
      </Button>
    </div>
  );
}
