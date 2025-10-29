"use client";

import { Bell, Tag, CreditCard, Clock, BellRing, PackageCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

const notificationCategories = [
    { id: 'updates', title: 'تحديثات الطلبات', description: 'إشعارات حول قبول الطلب، اكتماله، أو إلغائه.', icon: PackageCheck, enabled: true },
    { id: 'reminders', title: 'التذكيرات', description: 'تذكيرات بالمواعيد القادمة للخدمات.', icon: Clock, enabled: true },
    { id: 'payments', title: 'المدفوعات والفواتير', description: 'إشعارات حول الفواتير الجديدة وتأكيدات الدفع.', icon: CreditCard, enabled: false },
    { id: 'offers', title: 'العروض والتسويق', description: 'تلقي العروض الخاصة والتحديثات الجديدة عنا.', icon: Tag, enabled: true },
    { id: 'general', title: 'إشعارات عامة', description: 'تنبيهات عامة من المنصة.', icon: BellRing, enabled: false },
];


export default function ProfileNotificationsPage() {
    return (
        <Card>
            <CardContent className="p-6">
                <div className="space-y-6">
                    <h2 className="text-xl font-semibold">إعدادات الإشعارات</h2>
                    <p className="text-muted-foreground">
                        اختر أنواع الإشعارات التي ترغب في تلقيها وكيفية تلقيها.
                    </p>
                    
                    <Separator />
                    
                    <div className="space-y-4">
                         <h3 className="font-medium">تفعيل الإشعارات داخل التطبيق</h3>
                         {notificationCategories.map(cat => (
                            <div key={cat.id} className="flex items-center justify-between p-4 border rounded-lg">
                                <div className="flex items-center gap-3">
                                    <cat.icon className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <Label htmlFor={`switch-${cat.id}`}>{cat.title}</Label>
                                        <p className="text-xs text-muted-foreground">{cat.description}</p>
                                    </div>
                                </div>
                                <Switch id={`switch-${cat.id}`} defaultChecked={cat.enabled} />
                            </div>
                         ))}
                    </div>

                    <Separator />

                     <div className="space-y-4">
                        <h3 className="font-medium">القنوات الخارجية</h3>
                         <div className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                                <Label htmlFor="email-notifications">إشعارات البريد الإلكتروني</Label>
                                <p className="text-sm text-muted-foreground">تلقي التحديثات المهمة والعروض عبر البريد الإلكتروني.</p>
                            </div>
                            <Switch id="email-notifications" defaultChecked />
                        </div>
                         <div className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                                <Label htmlFor="sms-notifications">إشعارات الرسائل القصيرة (SMS)</Label>
                                <p className="text-sm text-muted-foreground">تلقي تنبيهات فورية حول طلباتك ومواعيدك.</p>
                            </div>
                            <Switch id="sms-notifications" />
                        </div>
                    </div>

                    <div className="flex justify-end pt-4">
                        <Button>حفظ الإعدادات</Button>
                    </div>

                </div>
            </CardContent>
        </Card>
    );
}
