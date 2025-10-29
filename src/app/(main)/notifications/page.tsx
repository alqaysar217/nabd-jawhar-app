"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Bell, Tag, CreditCard, Clock, BellRing, PackageCheck, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

type NotificationCategory = 'تحديث' | 'دفع' | 'تذكير' | 'عرض' | 'عام';

type Notification = {
  id: string;
  category: NotificationCategory;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  link?: string;
  linkText?: string;
};

const mockNotifications: Notification[] = [
  {
    id: '1',
    category: 'تحديث',
    title: 'تم قبول طلبك #REQ002',
    description: 'وافق الممرض وليد بن قبوس على طلبك لخدمة "إعطاء حقنة".',
    timestamp: 'قبل 5 دقائق',
    read: false,
    link: '/requests',
    linkText: 'عرض الطلب',
  },
  {
    id: '5',
    category: 'دفع',
    title: 'فاتورة جديدة',
    description: 'تم إصدار فاتورة بقيمة 1,000 ر.ي لطلبك #REQ002.',
    timestamp: 'قبل 6 دقائق',
    read: false,
    link: '#',
    linkText: 'الدفع الآن',
  },
  {
    id: '2',
    category: 'تذكير',
    title: 'تذكير بموعد خدمة',
    description: 'لديك موعد لخدمة "إعطاء حقنة" غداً الساعة 10:00 صباحاً.',
    timestamp: 'قبل ساعة',
    read: false,
    link: '/requests',
    linkText: 'تفاصيل الموعد',
  },
  {
    id: '3',
    category: 'تحديث',
    title: 'تم إكمال طلبك #REQ001',
    description: 'اكتملت خدمة "رعاية كبار السن" بنجاح. نرجو منك تقييم الخدمة.',
    timestamp: 'قبل 3 ساعات',
    read: true,
    link: '/requests',
    linkText: 'تقييم الخدمة',
  },
  {
    id: '4',
    category: 'عرض',
    title: 'عرض خاص لك!',
    description: 'احصل على خصم 15% على خدمة "رعاية ما بعد العمليات" التالية.',
    timestamp: 'بالأمس',
    read: true,
    link: '/services',
    linkText: 'تصفح الخدمات',
  },
  {
    id: '6',
    category: 'تحديث',
    title: 'طلبك #REQ003 قيد الانتظار',
    description: 'تم استلام طلبك لخدمة "العناية بالجروح" وهو الآن قيد المراجعة.',
    timestamp: 'منذ يومين',
    read: true,
    link: '/requests',
    linkText: 'عرض الطلب',
  },
  {
    id: '7',
    category: 'عام',
    title: 'مرحباً بك في نبض جوار!',
    description: 'شكراً لإنشاء حسابك. يمكنك الآن طلب الخدمات الصحية بسهولة.',
    timestamp: 'منذ 3 أيام',
    read: true,
  },
];

const categoryIcons: { [key in NotificationCategory]: React.ElementType } = {
  'تحديث': PackageCheck,
  'دفع': CreditCard,
  'تذكير': Clock,
  'عرض': Tag,
  'عام': BellRing,
};

const categoryFilters: (NotificationCategory | 'الكل')[] = ['الكل', 'تحديث', 'دفع', 'تذكير', 'عرض', 'عام'];
const filterMap: { [key: string]: NotificationCategory | 'الكل' } = {
  'الكل': 'الكل',
  'تحديثات': 'تحديث',
  'الدفع': 'دفع',
  'تذكيرات': 'تذكير',
  'عروض': 'عرض',
  'عام': 'عام',
}

export default function NotificationsPage() {
  const [filter, setFilter] = useState<NotificationCategory | 'الكل'>('الكل');

  const filteredNotifications = mockNotifications.filter(
    (n) => filter === 'الكل' || n.category === filter
  );

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">الإشعارات</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          تابع آخر التحديثات المتعلقة بطلباتك وحسابك.
        </p>
      </div>

      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {Object.entries(filterMap).map(([label, value]) => (
          <Button
            key={label}
            variant={filter === value ? 'default' : 'outline'}
            onClick={() => setFilter(value)}
            className="rounded-full"
          >
            {label}
          </Button>
        ))}
      </div>

      {filteredNotifications.length > 0 ? (
        <div className="space-y-4 max-w-2xl mx-auto">
          {filteredNotifications.map((notification) => {
            const Icon = categoryIcons[notification.category] || Bell;
            return (
              <Card
                key={notification.id}
                className={cn(
                  'transition-all',
                  !notification.read && 'bg-primary/5 border-primary/20'
                )}
              >
                <CardContent className="p-4 flex items-start gap-4">
                  {!notification.read && (
                     <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" aria-label="إشعار غير مقروء"></div>
                  )}
                  <div className={cn("flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-lg bg-muted", notification.read && "ml-4")}>
                    <Icon className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-center">
                      <p className="font-semibold">{notification.title}</p>
                      <p className="text-xs text-muted-foreground">{notification.timestamp}</p>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{notification.description}</p>
                  </div>
                </CardContent>
                {notification.link && (
                  <CardFooter className="p-4 pt-0 justify-end">
                    <Link href={notification.link}>
                      <Button variant="ghost" size="sm">{notification.linkText}</Button>
                    </Link>
                  </CardFooter>
                )}
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg max-w-2xl mx-auto">
           <Bell className="mx-auto h-12 w-12 text-muted-foreground" />
          <p className="mt-4 text-muted-foreground text-lg">
            لا توجد إشعارات لعرضها حالياً.
          </p>
        </div>
      )}
    </div>
  );
}
