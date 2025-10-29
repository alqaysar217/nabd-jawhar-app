import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle } from 'lucide-react';

export function AboutSummary() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-us');

  return (
    <section className="py-12 md:py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              نبذة عن نبض جوار
            </h2>
            <p className="text-lg text-muted-foreground">
              في نبض جوار، نؤمن بأن الرعاية الصحية يجب أن تكون مريحة، آمنة، ومتاحة للجميع. مهمتنا هي ربطكم بأفضل مقدمي الرعاية الصحية لتقديم خدمات تمريضية عالية الجودة في منازلكم.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold">فريق تمريض مؤهل</h4>
                  <p className="text-muted-foreground">نخبة من الممرضين والممرضات المرخصين وذوي الخبرة.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold">راحة وأمان</h4>
                  <p className="text-muted-foreground">نتعهد بتوفير بيئة آمنة ومريحة للمرضى في منازلهم.</p>
                </div>
              </li>
            </ul>
            <Link href="/about">
              <Button size="lg">اعرف المزيد عنا</Button>
            </Link>
          </div>
          <div className="relative h-80 w-full rounded-lg overflow-hidden shadow-lg">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                fill
                className="object-cover"
                data-ai-hint={aboutImage.imageHint}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
