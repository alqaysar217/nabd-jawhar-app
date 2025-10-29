"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { serviceCategories } from '@/lib/data';
import { ArrowLeft, Search, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';

export default function ServicesPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredServiceCategories = serviceCategories.map(category => {
    const filteredServices = category.services.filter(service => 
      service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description.some(d => d.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    return { ...category, services: filteredServices };
  }).filter(category => category.services.length > 0);

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          خدماتنا للرعاية المنزلية
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          نقدم حلولاً متكاملة للرعاية الصحية في راحة منزلك، بمحافظة حضرموت -
          الجمهورية اليمنية.
        </p>
      </div>

      <div className="mt-12 mb-8 max-w-lg mx-auto">
        <div className="relative">
          <Input 
            placeholder="ابحث عن خدمة..." 
            className="pr-10 text-base"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        </div>
      </div>

      <div className="space-y-12">
        {filteredServiceCategories.map((category) => (
          <section key={category.category}>
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <category.icon className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{category.category}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {category.services.map((service) => (
                <Card key={service.title} className="flex flex-col text-center items-center transition-shadow hover:shadow-lg h-full">
                  <CardHeader className="items-center w-full">
                    <CardTitle className="mt-2">{service.title}</CardTitle>
                    <CardDescription className="text-xl font-bold text-primary pt-2">{service.price}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow w-full px-6">
                    <ul className="space-y-2 text-sm text-muted-foreground text-right">
                        {service.description.map((item, index) => (
                            <li key={index} className="flex items-start gap-2">
                                <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="p-6 pt-4 w-full mt-auto">
                    <Link href={`/request-service?service=${encodeURIComponent(service.title)}`} className="w-full">
                      <Button variant="outline" className="w-full">
                        اطلب الخدمة <ArrowLeft className="mr-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </section>
        ))}
        
        {filteredServiceCategories.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">لا توجد خدمات تطابق بحثك.</p>
          </div>
        )}
      </div>
    </div>
  );
}
