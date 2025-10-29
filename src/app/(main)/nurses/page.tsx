'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { nurses } from '@/lib/data';
import type { Nurse } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Search, Star, Clock, BrainCircuit, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

type SortByType = 'all' | 'rating' | 'available' | 'distance';

function NurseStatusBadge({ status, waitTime }: { status: Nurse['status'], waitTime?: string }) {
  const baseClasses = "flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full";
  let statusText = "";
  let specificClasses = "";
  let icon = <></>;

  switch (status) {
    case 'available':
      statusText = "متاح";
      specificClasses = "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300";
      icon = <div className="h-2 w-2 rounded-full bg-green-500" />;
      break;
    case 'busy':
      statusText = "مشغول";
      specificClasses = "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300";
      icon = <Clock className="h-3 w-3" />;
      break;
    case 'unavailable':
      statusText = "غير متوفر";
      specificClasses = "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300";
      icon = <div className="h-2 w-2 rounded-full bg-red-500" />;
      break;
  }

  return (
    <div className={cn(baseClasses, specificClasses)}>
      {icon}
      <span>{statusText}</span>
      {status === 'busy' && waitTime && <span className="text-xs opacity-80">({waitTime})</span>}
    </div>
  );
}


export default function NursesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [specialty, setSpecialty] = useState('all');
  const [sortBy, setSortBy] = useState<SortByType>('all');

  const filteredNurses = nurses
    .filter(nurse => {
        const nameMatch = nurse.name.toLowerCase().includes(searchTerm.toLowerCase());
        const specialtyMatch = specialty === 'all' || nurse.specialization === specialty;
        const availableMatch = sortBy === 'available' ? nurse.status === 'available' : true;
        return nameMatch && specialtyMatch && availableMatch;
    })
    .sort((a, b) => {
        if (sortBy === 'rating') {
            return b.rating - a.rating;
        }
        if (sortBy === 'distance') {
            return a.distance - b.distance;
        }
        return 0; // Default order
    });

  const specialties = ['all', ...Array.from(new Set(nurses.map(n => n.specialization)))];
  const sortOptions: {label: string; value: SortByType}[] = [
    { label: 'الكل', value: 'all' },
    { label: 'الأكثر تقييمًا', value: 'rating' },
    { label: 'المتوفر', value: 'available' },
    { label: 'الأقرب لي', value: 'distance' },
  ];

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          تعرف على فريقنا من الممرضين
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          ممرضون وممرضات بخبرات متنوعة لتقديم أفضل رعاية صحية لك ولعائلتك في حضرموت.
        </p>
      </div>
      <div className="mt-12 flex flex-col gap-4">
        <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
                <Input 
                    placeholder="ابحث عن ممرض بالاسم..." 
                    className="pr-10"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </div>
            <Select onValueChange={setSpecialty} dir="rtl" defaultValue="all">
                <SelectTrigger className="w-full md:w-[200px]">
                    <SelectValue placeholder="التخصص" />
                </SelectTrigger>
                <SelectContent>
                    {specialties.map(spec => (
                    <SelectItem key={spec} value={spec}>
                        {spec === 'all' ? 'كل التخصصات' : spec}
                    </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="text-sm font-medium text-muted-foreground ml-2">فرز حسب:</span>
            {sortOptions.map(option => (
                <Button 
                    key={option.value}
                    variant={sortBy === option.value ? 'default' : 'outline'}
                    size="sm"
                    className="rounded-full"
                    onClick={() => setSortBy(option.value)}
                >
                    {option.label}
                </Button>
            ))}
        </div>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-8">
        {filteredNurses.map(nurse => {
          const image = PlaceHolderImages.find(p => p.id === nurse.avatar);
          return (
            <Link key={nurse.id} href={`/nurses/${nurse.id}`} className="block">
              <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 h-full">
                <CardHeader className="p-0 relative">
                  <div className="relative h-60 w-full">
                    {image && <Image src={image.imageUrl} alt={nurse.name} layout="fill" objectFit="cover" data-ai-hint={image.imageHint} />}
                    <div className="absolute top-2 right-2">
                      <NurseStatusBadge status={nurse.status} waitTime={nurse.waitTime} />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-4 text-center flex-grow">
                  <CardTitle className="text-xl">{nurse.name}</CardTitle>
                  <p className="text-primary mt-1 font-medium">{nurse.specialization}</p>
                  <div className="flex justify-center items-center gap-4 text-muted-foreground text-sm mt-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span className="font-bold text-foreground">{nurse.rating}</span>
                        <span>({nurse.reviews} مراجعة)</span>
                      </div>
                  </div>
                   <div className="flex justify-center items-center gap-3 text-muted-foreground text-sm mt-2">
                      <div className="flex items-center gap-1.5">
                        <BrainCircuit className="h-4 w-4" />
                        <span>خبرة {nurse.experience}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                          <MapPin className="h-4 w-4" />
                          <span>{nurse.distance} كم</span>
                      </div>
                  </div>
                   <p className="text-sm text-muted-foreground italic mt-4 border-r-2 border-primary pr-3 text-right">
                      "{nurse.highlight}"
                  </p>
                </CardContent>
                <CardFooter className="p-4 pt-0 mt-auto">
                    <Button className="w-full" disabled={nurse.status === 'unavailable'}>
                        {nurse.status === 'unavailable' ? 'غير متاح للحجز' : 'عرض الملف الشخصي'}
                    </Button>
                </CardFooter>
              </Card>
            </Link>
          )
        })}
      </div>
       {filteredNurses.length === 0 && (
          <div className="text-center py-12 col-span-full">
            <p className="text-muted-foreground text-lg">لا يوجد ممرضين يطابقون بحثك.</p>
          </div>
        )}
    </div>
  );
}
