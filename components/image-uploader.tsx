'use client';

import { useState, useRef, type DragEvent } from 'react';
import Image from 'next/image';
import { UploadCloud, X } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type ImageUploaderProps = {
  onImageUpload: (base64: string) => void;
  uploadedImage: string | null;
};

const fileToDataUri = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export default function ImageUploader({ onImageUpload, uploadedImage }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (file: File | null) => {
    if (file && file.type.startsWith('image/')) {
      const dataUri = await fileToDataUri(file);
      onImageUpload(dataUri);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = async (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      await handleFileChange(file);
    }
  };

  const handleRemoveImage = () => {
    onImageUpload('');
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  if (uploadedImage) {
    return (
      <Card className="relative group aspect-video overflow-hidden">
        <Image
          src={uploadedImage}
          alt="Uploaded preview"
          fill
          className="object-contain"
        />
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Button
            variant="destructive"
            size="icon"
            onClick={handleRemoveImage}
            aria-label="Remove image"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card
      className={cn(
        'border-2 border-dashed transition-colors',
        isDragging ? 'border-primary bg-accent' : 'bg-card'
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <CardContent
        className="p-6 flex flex-col items-center justify-center text-center aspect-video cursor-pointer"
        onClick={() => fileInputRef.current?.click()}
      >
        <UploadCloud className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold font-headline">Upload an Image</h3>
        <p className="text-muted-foreground text-sm">
          Click to browse or drag and drop
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
        />
      </CardContent>
    </Card>
  );
}
