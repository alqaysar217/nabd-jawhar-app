"use client";

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Wifi, Coffee, WifiOff, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

type Status = 'متاح' | 'استراحة' | 'غير متصل';

const statusConfig = {
  'متاح': { icon: Wifi, color: 'text-green-500', bgColor: 'bg-green-100 dark:bg-green-900/40' },
  'استراحة': { icon: Coffee, color: 'text-yellow-500', bgColor: 'bg-yellow-100 dark:bg-yellow-900/40' },
  'غير متصل': { icon: WifiOff, color: 'text-red-500', bgColor: 'bg-red-100 dark:bg-red-900/40' },
};

export default function AvailabilityStatus() {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<Status>('متاح');
  const [selectedStatus, setSelectedStatus] = useState<Status>(status);

  const Icon = statusConfig[status].icon;

  const handleSave = () => {
    setStatus(selectedStatus);
    setIsOpen(false);
  };

  return (
    <>
      <Button
        variant="outline"
        className={cn("w-full justify-between font-bold", statusConfig[status].bgColor, statusConfig[status].color)}
        onClick={() => setIsOpen(true)}
      >
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4" />
          <span>الوضع: {status}</span>
        </div>
        <ChevronDown className="h-4 w-4 opacity-70" />
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>تغيير حالة التوفر</DialogTitle>
            <DialogDescription>
              اختر حالتك الحالية. سيؤثر هذا على ظهورك في نتائج البحث لدى المستخدمين.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <RadioGroup value={selectedStatus} onValueChange={(val: Status) => setSelectedStatus(val)}>
              {Object.keys(statusConfig).map(key => {
                const s = key as Status;
                const config = statusConfig[s];
                const Icon = config.icon;
                return (
                  <Label key={s} htmlFor={s} className={cn("flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-colors", selectedStatus === s && "border-primary bg-primary/5")}>
                    <RadioGroupItem value={s} id={s} />
                    <Icon className={cn("h-5 w-5", config.color)} />
                    <span className="font-medium">{s}</span>
                  </Label>
                );
              })}
            </RadioGroup>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setIsOpen(false)}>إلغاء</Button>
            <Button onClick={handleSave}>حفظ التغييرات</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
