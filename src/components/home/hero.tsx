import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-banner');

  return (
    <section className="relative h-[60vh] min-h-[400px] w-full flex items-center justify-center text-center text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex flex-col items-center gap-4 px-4">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          نوصلك برعاية طبية آمنة أينما كنت
        </h1>
        <p className="max-w-2xl text-lg md:text-xl text-neutral-200">
          خدمات تمريض منزلية متكاملة بلمسة زر. احصل على أفضل رعاية صحية في راحة منزلك.
        </p>
        <Link href="/request-service">
          <Button size="lg" variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground mt-4">
            احجز خدمتك الآن
          </Button>
        </Link>
      </div>
    </section>
  );
}
