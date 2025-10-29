"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { ArrowLeft, Check, MapPin, User, Wallet, X, Calendar as CalendarIcon, Package, CheckCircle, Rocket } from "lucide-react";
import { useRouter, useParams } from "next/navigation";
import { Separator } from "@/components/ui/separator";
import { type Order, updateOrderStatusInStorage, getOrdersFromStorage } from '../page';
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const getOrderFromStorageById = (id: string): Order | undefined => {
    if (typeof window === 'undefined') return undefined;
    const orders = getOrdersFromStorage();
    return orders.find(o => o.id === id);
};


const mockOrderDetail = {
  id: '1',
  patient: { name: 'عبدالله العامري', age: 35, gender: 'ذكر' },
  appointment: { date: '2024-08-15', time: '10:00 صباحًا', service: 'إعطاء حقنة' },
  location: { address: 'المكلا، الشرج، خلف كارفور', distance: '3.5 كم', eta: '10 دقائق' },
  financials: { return: '900 ر.ي' }
};

export default function NurseOrderDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const { toast } = useToast();

  const [order, setOrder] = useState<Order | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
        const foundOrder = getOrderFromStorageById(id);
        setOrder(foundOrder);
        setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    const handleStorageChange = () => {
        if (id) {
            const updatedOrder = getOrderFromStorageById(id);
            setOrder(updatedOrder);
        }
    };

    window.addEventListener('storage', handleStorageChange);
    
    return () => {
        window.removeEventListener('storage', handleStorageChange);
    };
  }, [id]);


  const handleUpdateStatus = (newStatus: Order['status']) => {
    if (!order) return;
    
    const updatedOrder = { ...order, status: newStatus };
    setOrder(updatedOrder);
    updateOrderStatusInStorage(order.id, newStatus);
    
    let toastMessage = "";
    if (newStatus === 'مقبول') toastMessage = "تم قبول الطلب بنجاح!";
    else if (newStatus === 'ملغي') toastMessage = "تم رفض الطلب.";
    else if (newStatus === 'مكتمل') toastMessage = "تم إكمال الخدمة بنجاح!";

    toast({
        title: toastMessage,
    });
    
    if (newStatus === 'ملغي' || newStatus === 'مكتمل') {
        setTimeout(() => router.push('/nurse/orders'), 1000);
    }
  };
  
  if (loading) {
    return (
        <div className="container mx-auto px-4 py-6">
            <div className="flex items-center gap-4 mb-6">
                 <Button variant="ghost" size="icon" onClick={() => router.back()}><ArrowLeft className="h-5 w-5" /></Button>
                <h1 className="text-2xl font-bold">جاري تحميل الطلب...</h1>
            </div>
        </div>
    );
  }

  if (!order) {
    return (
        <div className="container mx-auto px-4 py-6">
            <div className="flex items-center gap-4 mb-6">
                 <Button variant="ghost" size="icon" onClick={() => router.back()}><ArrowLeft className="h-5 w-5" /></Button>
                <h1 className="text-2xl font-bold text-destructive">لم يتم العثور على الطلب</h1>
            </div>
             <Card>
                <CardContent className="pt-6">
                    <p className="text-muted-foreground text-center">قد يكون هذا الطلب قد تم حذفه أو أن الرابط غير صحيح.</p>
                </CardContent>
            </Card>
        </div>
    );
  }

  const renderFooter = () => {
    switch (order.status) {
        case 'جديد':
            return (
                <CardFooter className="grid grid-cols-2 gap-4">
                    <Button size="lg" variant="destructive" onClick={() => handleUpdateStatus('ملغي')}><X className="ml-2 h-4 w-4" /> رفض الطلب</Button>
                    <Button size="lg" className="bg-green-600 hover:bg-green-700" onClick={() => handleUpdateStatus('مقبول')}><Check className="ml-2 h-4 w-4" /> قبول الطلب</Button>
                </CardFooter>
            );
        case 'مقبول':
            return (
                <CardFooter className="grid grid-cols-2 gap-4">
                    <Button size="lg" variant="outline"><Rocket className="ml-2 h-4 w-4" /> بدء التنقل</Button>
                    <Button size="lg" onClick={() => handleUpdateStatus('مكتمل')}><CheckCircle className="ml-2 h-4 w-4" /> إكمال الخدمة</Button>
                </CardFooter>
            );
        case 'مكتمل':
             return (
                <CardFooter>
                     <Alert className="w-full bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800">
                        <CheckCircle className="h-4 w-4 !text-green-600 dark:!text-green-400" />
                        <AlertTitle className="text-green-800 dark:text-green-300">طلب مكتمل</AlertTitle>
                        <AlertDescription className="text-green-700 dark:text-green-400">
                            لقد تم إكمال هذا الطلب بنجاح.
                        </AlertDescription>
                    </Alert>
                </CardFooter>
            );
        case 'ملغي':
            return (
                <CardFooter>
                    <Alert variant="destructive" className="w-full">
                        <X className="h-4 w-4" />
                        <AlertTitle>طلب ملغي</AlertTitle>
                        <AlertDescription>
                            تم إلغاء هذا الطلب.
                        </AlertDescription>
                    </Alert>
                </CardFooter>
            );
        default:
            return null;
    }
  }


  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-2xl font-bold">تفاصيل الطلب #{id}</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Package className="h-5 w-5 text-primary"/>{mockOrderDetail.appointment.service}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Patient Details */}
          <div>
            <h3 className="font-semibold text-lg mb-2 flex items-center gap-2"><User className="h-5 w-5 text-muted-foreground"/> بيانات المريض</h3>
            <div className="p-4 bg-muted/50 rounded-lg space-y-2 text-sm">
              <div className="flex justify-between"><span>الاسم:</span> <span className="font-medium">{mockOrderDetail.patient.name}</span></div>
              <div className="flex justify-between"><span>العمر:</span> <span className="font-medium">{mockOrderDetail.patient.age} سنة</span></div>
              <div className="flex justify-between"><span>الجنس:</span> <span className="font-medium">{mockOrderDetail.patient.gender}</span></div>
            </div>
          </div>

          <Separator />
          
          {/* Appointment Details */}
          <div>
            <h3 className="font-semibold text-lg mb-2 flex items-center gap-2"><CalendarIcon className="h-5 w-5 text-muted-foreground"/> تفاصيل الموعد</h3>
             <div className="p-4 bg-muted/50 rounded-lg space-y-2 text-sm">
              <div className="flex justify-between"><span>التاريخ:</span> <span className="font-medium">{mockOrderDetail.appointment.date}</span></div>
              <div className="flex justify-between"><span>الوقت:</span> <span className="font-medium">{mockOrderDetail.appointment.time}</span></div>
              <div className="flex justify-between"><span>العنوان:</span> <span className="font-medium">{mockOrderDetail.location.address}</span></div>
            </div>
          </div>

          <Separator />

          {/* Location & Logistics */}
          <div>
            <h3 className="font-semibold text-lg mb-2 flex items-center gap-2"><MapPin className="h-5 w-5 text-muted-foreground"/> الموقع واللوجستيات</h3>
             <div className="p-4 bg-muted/50 rounded-lg space-y-2 text-sm">
              <div className="flex justify-between"><span>المسافة:</span> <span className="font-medium">{mockOrderDetail.location.distance}</span></div>
              <div className="flex justify-between"><span>الوقت المتوقع للوصول:</span> <span className="font-medium">{mockOrderDetail.location.eta}</span></div>
              <div className="flex justify-between"><span>العائد المالي:</span> <span className="font-bold text-primary">{mockOrderDetail.financials.return}</span></div>
            </div>
             <Button variant="outline" className="w-full mt-4">
                <MapPin className="ml-2 h-4 w-4" /> عرض الموقع على الخريطة
             </Button>
          </div>
        </CardContent>
        {renderFooter()}
      </Card>
    </div>
  );
}
