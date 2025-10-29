import { nurses } from '@/lib/data';
import type { Nurse } from '@/lib/data';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Star, Clock, BrainCircuit, CheckCircle, Quote } from 'lucide-react';
import { cn } from '@/lib/utils';

function NurseStatusBadge({ status, waitTime }: { status: Nurse['status'], waitTime?: string }) {
  let statusText = "";
  let specificClasses = "";
  let icon = <></>;

  switch (status) {
    case 'available':
      statusText = "متاح حالياً";
      specificClasses = "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300";
      icon = <div className="h-2.5 w-2.5 rounded-full bg-green-500" />;
      break;
    case 'busy':
      statusText = "مشغول حالياً";
      specificClasses = "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300";
      icon = <Clock className="h-4 w-4" />;
      break;
    case 'unavailable':
      statusText = "غير متاح";
      specificClasses = "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300";
      icon = <div className="h-2.5 w-2.5 rounded-full bg-red-500" />;
      break;
  }

  return (
    <div className={cn("flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-full", specificClasses)}>
      {icon}
      <span>{statusText}</span>
      {status === 'busy' && waitTime && <span className="text-xs opacity-80">({waitTime})</span>}
    </div>
  );
}

export default function NurseProfilePage({ params }: { params: { id: string } }) {
  const nurse = nurses.find(n => n.id === params.id);

  if (!nurse) {
    notFound();
  }

  const image = PlaceHolderImages.find(p => p.id === nurse.avatar);
  const testimonialAvatars = PlaceHolderImages.filter(p => p.id.startsWith('testimonial-'));


  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="grid md:grid-cols-3 gap-8">
        {/* Left Column - Nurse Info */}
        <div className="md:col-span-1 space-y-6">
          <Card className="overflow-hidden">
            <div className="relative h-80 w-full">
              {image && <Image src={image.imageUrl} alt={nurse.name} layout="fill" objectFit="cover" data-ai-hint={image.imageHint} />}
            </div>
            <CardContent className="p-6 text-center">
              <CardTitle className="text-2xl">{nurse.name}</CardTitle>
              <p className="text-primary mt-1 font-semibold text-lg">{nurse.specialization}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>الحالة والتوفر</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center">
              <NurseStatusBadge status={nurse.status} waitTime={nurse.waitTime} />
            </CardContent>
          </Card>
          <Link href="/services" className="w-full">
            <Button size="lg" className="w-full" disabled={nurse.status === 'unavailable'}>
                اطلب الخدمة الآن
            </Button>
          </Link>
        </div>

        {/* Right Column - Details */}
        <div className="md:col-span-2 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>نبذة عن الممرض</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground">
                     <p className="italic text-lg border-r-4 border-primary pr-4">
                        "{nurse.highlight}"
                    </p>
                    <div className="grid grid-cols-2 gap-4 pt-4">
                        <div className="flex items-center gap-3 p-3 bg-card rounded-lg">
                            <BrainCircuit className="h-8 w-8 text-primary" />
                            <div>
                                <p className="font-bold text-foreground">{nurse.experience}</p>
                                <p className="text-sm">سنوات خبرة</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-card rounded-lg">
                            <Star className="h-8 w-8 text-yellow-400" />
                             <div>
                                <p className="font-bold text-foreground">{nurse.rating} ({nurse.reviews} مراجعة)</p>
                                <p className="text-sm">التقييم العام</p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>الخدمات المقدمة</CardTitle>
                    <CardDescription>الخدمات التي يتخصص بها {nurse.name}</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-3">
                        {nurse.services.map((service, index) => (
                            <li key={index} className="flex items-center gap-3">
                                <CheckCircle className="h-5 w-5 text-accent" />
                                <span className="text-muted-foreground">{service}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                    <CardTitle>ماذا قالوا عن {nurse.name.split(' ')[0]}</CardTitle>
                    <CardDescription>آراء بعض العملاء الذين تلقوا الخدمة</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {nurse.testimonials.map((testimonial, index) => {
                        const avatar = testimonialAvatars[index % testimonialAvatars.length];
                        return (
                        <div key={index} className="flex gap-4">
                            <Avatar className="h-12 w-12 border-2 border-primary/50">
                                {avatar && <AvatarImage src={avatar.imageUrl} alt={testimonial.name} data-ai-hint={avatar.imageHint} />}
                                <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <p className="font-semibold text-foreground">{testimonial.name}</p>
                                <p className="text-muted-foreground italic">"{testimonial.comment}"</p>
                            </div>
                        </div>
                        )
                    })}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
