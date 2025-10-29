"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { User, Stethoscope, Calendar, Hash, MapPin, Wallet, FileText, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type Status = 'قيد الانتظار' | 'مقبول' | 'مكتمل' | 'ملغي';

type Request = {
  id: string;
  service: string;
  nurseName: string;
  nurseAvatar: string;
  date: string;
  status: Status;
  price: string;
  location: string;
  beneficiary: {
    name: string;
    relationship: string;
  };
  notes: string;
};

// Mock data for requests
const mockRequests: Request[] = [
  {
    id: 'REQ001',
    service: 'رعاية كبار السن',
    nurseName: 'سلطان باهبري',
    nurseAvatar: 'nurse-4',
    date: '2024-07-25',
    status: 'مكتمل',
    price: '15,000 ر.ي',
    location: 'المكلا، الشرج، خلف كارفور',
    beneficiary: { name: 'أحمد باهبري', relationship: 'أب' },
    notes: 'الوالد يحتاج مساعدة في الحركة وتناول الدواء في وقته.'
  },
  {
    id: 'REQ002',
    service: 'إعطاء حقنة (ضرب إبرة)',
    nurseName: 'وليد بن قبوس',
    nurseAvatar: 'nurse-1',
    date: '2024-08-01',
    status: 'مقبول',
    price: '1,000 ر.ي',
    location: 'المكلا، الديس، بجانب مسجد الشهداء',
    beneficiary: { name: 'عبدالله محمد', relationship: 'نفسي' },
    notes: 'حقنة فيتامين B12، لدي وصفة طبية.'
  },
  {
    id: 'REQ003',
    service: 'العناية بالجروح',
    nurseName: 'شروق صالح',
    nurseAvatar: 'nurse-3',
    date: '2024-08-05',
    status: 'قيد الانتظار',
    price: '1,200 ر.ي',
    location: 'المكلا، فوه، حي المساكن',
    beneficiary: { name: 'فاطمة علي', relationship: 'أم' },
    notes: 'تغيير ضماد جرح بسيط في القدم.'
  },
  {
    id: 'REQ004',
    service: 'رعاية أمراض مزمنة',
    nurseName: 'ماريا باجبير',
    nurseAvatar: 'nurse-2',
    date: '2024-07-20',
    status: 'ملغي',
    price: '5,000 ر.ي',
    location: 'المكلا، روكب، الحي التجاري',
    beneficiary: { name: 'سالمين بن محفوظ', relationship: 'جد' },
    notes: 'قياس السكر والضغط بشكل دوري.'
  },
];

const statusStyles: { [key in Status]: string } = {
  'مكتمل': 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300',
  'مقبول': 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  'قيد الانتظار': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300',
  'ملغي': 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300',
};

const statusFilters: (Status | 'الكل')[] = ['الكل', 'قيد الانتظار', 'مقبول', 'مكتمل', 'ملغي'];


export default function RequestsPage() {
  const [filter, setFilter] = useState<Status | 'الكل'>('الكل');

  const filteredRequests = mockRequests.filter(req => filter === 'الكل' || req.status === filter);
  
  const getAvatar = (id: string) => PlaceHolderImages.find(p => p.id === id);


  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">طلباتي</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          تابع وتفاعل مع جميع طلبات الخدمات الصحية الخاصة بك من هنا.
        </p>
      </div>

      <div className="mb-8 flex flex-wrap justify-center gap-2">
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

      {filteredRequests.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredRequests.map(request => (
            <Dialog key={request.id}>
              <DialogTrigger asChild>
                <Card className="cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                        <CardTitle className="text-lg mb-0">{request.service}</CardTitle>
                        <Badge className={cn("text-xs", statusStyles[request.status])}>{request.status}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Stethoscope className="h-4 w-4" />
                      <span>الممرض: {request.nurseName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>التاريخ: {request.date}</span>
                    </div>
                  </CardContent>
                  <CardFooter>
                      <p className="text-xs text-muted-foreground">اضغط لعرض التفاصيل</p>
                  </CardFooter>
                </Card>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[525px]">
                <DialogHeader>
                  <DialogTitle className="text-2xl">تفاصيل الطلب #{request.id}</DialogTitle>
                  <DialogDescription>
                    حالة الطلب: <span className={cn("font-bold", statusStyles[request.status].replace('bg-', 'text-'))}>{request.status}</span>
                  </DialogDescription>
                </DialogHeader>
                <Separator />
                <div className="grid gap-6 py-4 text-sm">
                    {/* Service and Nurse */}
                    <div className="grid grid-cols-[auto_1fr] items-start gap-4">
                        <Avatar className="w-16 h-16 border">
                            <AvatarImage src={getAvatar(request.nurseAvatar)?.imageUrl} alt={request.nurseName} data-ai-hint={getAvatar(request.nurseAvatar)?.imageHint} />
                            <AvatarFallback>{request.nurseName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="space-y-1">
                            <p className="font-semibold text-base text-foreground">{request.service}</p>
                            <p className="text-muted-foreground">بواسطة الممرض/ة: {request.nurseName}</p>
                            <div className="flex items-center gap-1 text-yellow-500">
                                <Star className="w-4 h-4 fill-current" />
                                <span className="text-foreground font-semibold">4.9</span>
                                <span className="text-muted-foreground text-xs">(120 مراجعة)</span>
                            </div>
                        </div>
                    </div>
                    <Separator />
                    {/* Beneficiary */}
                     <div className="flex items-center gap-3">
                        <User className="w-5 h-5 text-primary" />
                        <div className="flex-1">
                            <p className="text-muted-foreground">المستفيد</p>
                            <p className="font-semibold text-foreground">{request.beneficiary.name} ({request.beneficiary.relationship})</p>
                        </div>
                    </div>
                    {/* Date */}
                     <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-primary" />
                        <div className="flex-1">
                            <p className="text-muted-foreground">التاريخ المحدد</p>
                            <p className="font-semibold text-foreground">{request.date}</p>
                        </div>
                    </div>
                    {/* Location */}
                    <div className="flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-primary" />
                        <div className="flex-1">
                            <p className="text-muted-foreground">الموقع</p>
                            <p className="font-semibold text-foreground">{request.location}</p>
                        </div>
                    </div>
                    {/* Notes */}
                    <div className="flex items-start gap-3">
                        <FileText className="w-5 h-5 text-primary mt-1" />
                        <div className="flex-1">
                            <p className="text-muted-foreground">ملاحظات إضافية</p>
                            <p className="font-semibold text-foreground bg-muted/50 p-3 rounded-md">{request.notes || 'لا يوجد'}</p>
                        </div>
                    </div>
                    <Separator />
                    {/* Price */}
                    <div className="flex items-center gap-3">
                        <Wallet className="w-5 h-5 text-primary" />
                        <div className="flex-1">
                            <p className="text-muted-foreground">التكلفة الإجمالية</p>
                            <p className="font-bold text-lg text-primary">{request.price}</p>
                        </div>
                    </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground text-lg">
            لا توجد طلبات تطابق هذا الفلتر.
          </p>
        </div>
      )}
    </div>
  );
}
