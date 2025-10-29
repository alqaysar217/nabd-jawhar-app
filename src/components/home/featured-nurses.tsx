import Link from 'next/link';
import { nurses } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Star, BrainCircuit } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export function FeaturedNurses() {
  // Select top 4 nurses based on rating or any other criteria
  const featured = nurses.sort((a, b) => b.rating - a.rating).slice(0, 4);

  return (
    <section className="py-12 md:py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            تعرف على ممرضينا المتميزين
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            فريق من الخبرة والكفاءة، جاهزون لخدمتكم بأعلى المعايير.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {featured.map(nurse => {
            const image = PlaceHolderImages.find(p => p.id === nurse.avatar);
            return (
              <Link key={nurse.id} href={`/nurses/${nurse.id}`} className="block">
                <Card className="flex flex-col text-center items-center overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 h-full">
                  <CardHeader className="p-0 relative w-full">
                    <div className="relative h-52 w-full">
                      {image && <Image src={image.imageUrl} alt={nurse.name} layout="fill" objectFit="cover" data-ai-hint={image.imageHint} />}
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 flex-grow w-full">
                    <CardTitle className="text-xl">{nurse.name}</CardTitle>
                    <p className="text-primary mt-1 font-medium text-sm">{nurse.specialization}</p>
                     <div className="flex justify-center items-center gap-4 text-muted-foreground text-sm mt-3">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                          <span className="font-bold text-foreground">{nurse.rating}</span>
                        </div>
                         <div className="flex items-center gap-1.5">
                            <BrainCircuit className="h-4 w-4" />
                            <span>خبرة {nurse.experience}</span>
                        </div>
                    </div>
                  </CardContent>
                   <CardFooter className="p-4 pt-0 w-full mt-auto">
                      <Button variant="outline" className="w-full">
                          عرض الملف الشخصي
                      </Button>
                  </CardFooter>
                </Card>
              </Link>
            )
          })}
        </div>
        <div className="mt-12 text-center">
          <Link href="/nurses">
            <Button size="lg">
              عرض جميع الممرضين
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
