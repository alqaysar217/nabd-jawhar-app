"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Calendar, User, Clock, FileText, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export type Status = 'جديد' | 'مقبول' | 'مكتمل' | 'ملغي';

export type Order = {
  id: string;
  service: string;
  patientName: string;
  patientAvatar: string;
  date: string;
  time: string;
  status: Status;
};

const initialOrders: Order[] = [
  { id: '1', service: 'إعطاء حقنة', patientName: 'عبدالله العامري', patientAvatar: 'testimonial-1', date: '2024-08-15', time: '10:00 ص', status: 'جديد' },
  { id: '2', service: 'رعاية كبار السن', patientName: 'فاطمة النهدي', patientAvatar: 'testimonial-2', date: '2024-08-14', time: '04:30 م', status: 'مقبول' },
  { id: '3', service: 'العناية بالجروح', patientName: 'أحمد باوزير', patientAvatar: 'testimonial-3', date: '2024-08-13', time: '11:00 ص', status: 'مكتمل' },
  { id: '4', service: 'قياس السكر', patientName: 'سارة القحطاني', patientAvatar: 'testimonial-2', date: '2024-08-12', time: '09:00 ص', status: 'ملغي' },
];

export const getOrdersFromStorage = (): Order[] => {
    if (typeof window === 'undefined') return initialOrders;
    try {
        const stored = localStorage.getItem('nurseOrders');
        if (stored) {
            return JSON.parse(stored);
        } else {
            localStorage.setItem('nurseOrders', JSON.stringify(initialOrders));
            return initialOrders;
        }
    } catch (error) {
        console.error("Failed to access localStorage:", error);
        return initialOrders;
    }
};

export const updateOrderStatusInStorage = (orderId: string, newStatus: Status) => {
    if (typeof window === 'undefined') return;
    const orders = getOrdersFromStorage();
    const updatedOrders = orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o);
    localStorage.setItem('nurseOrders', JSON.stringify(updatedOrders));
    window.dispatchEvent(new Event('storage'));
};

const statusStyles: { [key in Status]: string } = {
  'جديد': 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  'مقبول': 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300',
  'مكتمل': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
  'ملغي': 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300',
};

const statusFilters: (Status | 'الكل')[] = ['الكل', 'جديد', 'مقبول', 'مكتمل', 'ملغي'];

export default function NurseOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  
  useEffect(() => {
    setOrders(getOrdersFromStorage());
    
    const handleStorageChange = () => {
        setOrders(getOrdersFromStorage());
    };

    window.addEventListener('storage', handleStorageChange);
    
    return () => {
        window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const [filter, setFilter] = useState<Status | 'الكل'>('الكل');
  
  const filteredOrders = orders.filter(order => filter === 'الكل' || order.status === filter);
  const getAvatar = (id: string) => PlaceHolderImages.find(p => p.id === id);

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold">قائمة الطلبات</h1>
        <p className="text-muted-foreground">إدارة جميع طلباتك من مكان واحد.</p>
      </div>

      <div className="mb-6 flex flex-wrap justify-center gap-2">
        {statusFilters.map(status => (
          <Button
            key={status}
            variant={filter === status ? 'default' : 'outline'}
            onClick={() => setFilter(status)}
            className="rounded-full"
          >
            {status}
          </Button>
        ))}
      </div>

      {filteredOrders.length > 0 ? (
        <div className="space-y-4">
          {filteredOrders.map(order => (
             <Card key={order.id} className="overflow-hidden">
                <Link href={`/nurse/orders/${order.id}`}>
                    <CardContent className="p-4 flex items-start gap-4">
                         <Avatar className="w-12 h-12 border">
                            <AvatarImage src={getAvatar(order.patientAvatar)?.imageUrl} alt={order.patientName} data-ai-hint={getAvatar(order.patientAvatar)?.imageHint} />
                            <AvatarFallback>{order.patientName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-grow space-y-1">
                            <div className="flex justify-between items-center">
                                <p className="font-semibold text-base">{order.service}</p>
                                <Badge className={cn("text-xs", statusStyles[order.status])}>{order.status}</Badge>
                            </div>
                            <div className="text-sm text-muted-foreground flex items-center gap-2"><User className="h-4 w-4"/> {order.patientName}</div>
                            <div className="text-sm text-muted-foreground flex items-center gap-4">
                                <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4"/> {order.date}</span>
                                <span className="flex items-center gap-1.5"><Clock className="h-4 w-4"/> {order.time}</span>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="p-2 bg-muted/50">
                        <p className="text-xs text-muted-foreground w-full text-center">
                            اضغط لعرض التفاصيل
                        </p>
                    </CardFooter>
                 </Link>
             </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
          <p className="mt-4 text-muted-foreground">لا توجد طلبات تطابق هذا الفلتر.</p>
        </div>
      )}
    </div>
  );
}
