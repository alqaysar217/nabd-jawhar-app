import Link from 'next/link';
import { serviceCategories } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';

export function FeaturedServices() {
  // Take one service from each of the first 3 categories
  const featured = serviceCategories.slice(0, 3).map(c => c.services[0]);

  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            خدماتنا الأكثر طلباً
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            نقدم مجموعة واسعة من خدمات الرعاية الصحية المنزلية لتلبية احتياجاتك.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((service) => (
            <Card key={service.title} className="flex flex-col text-center items-center transition-transform transform hover:-translate-y-2">
              <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <service.icon className="h-8 w-8" />
                </div>
                <CardTitle className="mt-4">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="font-bold text-lg text-primary">{service.price}</p>
                {service.description.slice(0, 1).map((desc, i) => (
                    <CardDescription key={i} className="mt-2">{desc}</CardDescription>
                ))}
              </CardContent>
              <div className="p-6 pt-0 mt-auto">
                <Link href="/request-service">
                  <Button variant="ghost" className="text-primary hover:text-primary">
                    اطلب الآن <ArrowLeft className="mr-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/services">
            <Button size="lg" variant="outline">
              عرض جميع الخدمات
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

    