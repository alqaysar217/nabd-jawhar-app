"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { addDays, format, isSameDay, subDays } from 'date-fns';
import { ar } from 'date-fns/locale';
import { Clock, User, MapPin, Stethoscope, CheckCircle } from 'lucide-react';
import AvailabilityStatus from '@/components/nurse/availability-status';

type AppointmentStatus = 'قادم' | 'مكتمل';

type Appointment = {
  time: string;
  patientName: string;
  service: string;
  location: string;
  status: AppointmentStatus;
};

const today = new Date();
const todayStr = format(today, 'yyyy-MM-dd');
const yesterdayStr = format(subDays(today, 1), 'yyyy-MM-dd');
const twoDaysAgoStr = format(subDays(today, 2), 'yyyy-MM-dd');
const tomorrowStr = format(addDays(today, 1), 'yyyy-MM-dd');
const dayAfterTomorrowStr = format(addDays(today, 2), 'yyyy-MM-dd');


const mockSchedule: { [key: string]: Appointment[] } = {
  [twoDaysAgoStr]: [
    { time: '11:00 ص', patientName: 'أحمد باوزير', service: 'العناية بالجروح', location: 'المكلا - فوه', status: 'مكتمل' },
  ],
  [yesterdayStr]: [
    { time: '04:30 م', patientName: 'فاطمة النهدي', service: 'رعاية كبار السن', location: 'المكلا - الديس', status: 'مكتمل' },
  ],
  [todayStr]: [
    { time: '10:00 ص', patientName: 'عبدالله العامري', service: 'إعطاء حقنة', location: 'المكلا - الشرج', status: 'قادم' },
    { time: '01:00 م', patientName: 'سالمين بن محفوظ', service: 'قياس السكر', location: 'المكلا - روكب', status: 'قادم' },
  ],
  [tomorrowStr]: [
     { time: '06:00 م', patientName: 'نورة الكثيري', service: 'العناية بالجروح', location: 'المكلا - السلام', status: 'قادم' },
  ],
  [dayAfterTomorrowStr]: [
    { time: '09:00 ص', patientName: 'سعيد باراس', service: 'تركيب مغذي', location: 'غيل باوزير', status: 'قادم' },
  ]
};

export default function NurseSchedulePage() {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const weekDates = Array.from({ length: 7 }).map((_, i) => addDays(subDays(new Date(), 2), i));
  const formattedSelectedDate = format(selectedDate, 'yyyy-MM-dd');
  const appointmentsForDay = mockSchedule[formattedSelectedDate] || [];

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
       <div className="text-center">
            <h1 className="text-3xl font-bold">جدولي الأسبوعي</h1>
            <div className="mt-4 max-w-sm mx-auto">
                 <AvailabilityStatus />
            </div>
        </div>

      {/* Week Scroller */}
      <div className="flex items-center justify-between">
        <div className="flex-1 overflow-x-auto whitespace-nowrap">
          <div className="inline-flex gap-2 p-1 bg-muted rounded-lg">
            {weekDates.map(date => (
              <Button
                key={date.toString()}
                variant={isSameDay(date, selectedDate) ? 'default' : 'ghost'}
                className="flex flex-col h-auto px-4 py-2"
                onClick={() => setSelectedDate(date)}
              >
                <span className="text-xs">{format(date, 'EEE', { locale: ar })}</span>
                <span className="text-lg font-bold">{format(date, 'd')}</span>
              </Button>
            ))}
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={() => setSelectedDate(new Date())}>اليوم</Button>
      </div>

      {/* Appointments for Selected Day */}
      <div>
        <h2 className="font-bold text-lg mb-4">
          مواعيد يوم {format(selectedDate, 'eeee, d MMMM', { locale: ar })}
        </h2>
        {appointmentsForDay.length > 0 ? (
          <div className="space-y-4">
            {appointmentsForDay.map((app, index) => (
              <Card key={index} className={cn(app.status === 'مكتمل' && 'bg-muted/60')}>
                <CardContent className="p-4 flex items-center justify-between gap-4">
                  <div className="flex-grow space-y-3">
                    <p className="font-semibold flex items-center gap-2">
                        <User className="h-4 w-4 text-primary" /> {app.patientName}
                    </p>
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                        <Stethoscope className="h-4 w-4 text-primary" /> {app.service}
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {app.time}</span>
                        <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {app.location}</span>
                    </div>
                  </div>
                  {app.status === 'مكتمل' ? (
                     <div className="flex flex-col items-center gap-1 text-green-600">
                        <CheckCircle className="h-6 w-6" />
                        <span className="text-xs font-semibold">مكتمل</span>
                     </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-12 w-12 rounded-lg bg-primary/10 text-primary shrink-0">
                        <span className="text-sm font-bold block">{app.time.split(' ')[0]}</span>
                        <span className="text-xs">{app.time.split(' ')[1]}</span>
                     </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="text-center py-12 border-2 border-dashed">
            <CardContent>
              <p className="text-muted-foreground">لا توجد مواعيد في هذا اليوم.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
