import ImageComparator from '@/components/image-comparator';

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-background flex flex-col items-center justify-center p-4">
      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground">
          Image Comparator
        </h1>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
          Upload two images and our AI will analyze their similarities to give you a percentage score.
        </p>
      </header>
      <main className="w-full max-w-5xl">
        <ImageComparator />
      </main>
      <footer className="text-center mt-12 text-sm text-muted-foreground">
        <p>Powered by GenAI</p>
      </footer>
    </div>
  );
}
