"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export default function GeneralSettingsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>الإعدادات العامة</CardTitle>
                <CardDescription>إدارة إعدادات اللغة والمظهر العام للموقع.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
                <div className="space-y-4">
                    <h3 className="font-medium">إعدادات اللغة</h3>
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                            <Label htmlFor="language-select">لغة الواجهة</Label>
                            <p className="text-sm text-muted-foreground">اختر اللغة التي تفضلها لعرض الموقع.</p>
                        </div>
                        <Select defaultValue="ar" dir="rtl">
                            <SelectTrigger id="language-select" className="w-[180px]">
                                <SelectValue placeholder="اللغة" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="ar">العربية</SelectItem>
                                <SelectItem value="en">English</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <Separator />
                
                <div className="space-y-4">
                    <h3 className="font-medium">المظهر</h3>
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                            <Label>تغيير المظهر</Label>
                            <p className="text-sm text-muted-foreground">اختر بين المظهر الفاتح، الداكن، أو التلقائي حسب النظام.</p>
                        </div>
                        <ThemeToggle />
                    </div>
                </div>
                
                 <div className="flex justify-end pt-4">
                    <Button>حفظ الإعدادات</Button>
                </div>
            </CardContent>
        </Card>
    );
}
