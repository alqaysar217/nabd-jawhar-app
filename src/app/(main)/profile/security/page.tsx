"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";

const formSchema = z.object({
  currentPassword: z.string().min(1, "كلمة المرور الحالية مطلوبة"),
  newPassword: z.string().min(8, "كلمة المرور الجديدة يجب أن تكون 8 أحرف على الأقل"),
  confirmPassword: z.string(),
}).refine(data => data.newPassword === data.confirmPassword, {
  message: "كلمتا المرور غير متطابقتين",
  path: ["confirmPassword"],
});


export default function SecurityPage() {
    const { toast } = useToast();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
        },
    });

     function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values);
        toast({
            title: "تم تغيير كلمة المرور بنجاح",
        });
        form.reset();
    }


    return (
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>تغيير كلمة المرور</CardTitle>
                    <CardDescription>لأمان حسابك، لا تشارك كلمة مرورك مع الآخرين.</CardDescription>
                </CardHeader>
                <CardContent>
                     <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <FormField control={form.control} name="currentPassword" render={({ field }) => (
                                <FormItem><FormLabel>كلمة المرور الحالية</FormLabel><FormControl><Input type="password" {...field} /></FormControl><FormMessage /></FormItem>
                            )}/>
                            <FormField control={form.control} name="newPassword" render={({ field }) => (
                                <FormItem><FormLabel>كلمة المرور الجديدة</FormLabel><FormControl><Input type="password" {...field} /></FormControl><FormMessage /></FormItem>
                            )}/>
                            <FormField control={form.control} name="confirmPassword" render={({ field }) => (
                                <FormItem><FormLabel>تأكيد كلمة المرور الجديدة</FormLabel><FormControl><Input type="password" {...field} /></FormControl><FormMessage /></FormItem>
                            )}/>
                            <Button type="submit" className="w-full md:w-auto">تحديث كلمة المرور</Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>

            <Separator />

             <Card>
                <CardHeader>
                    <CardTitle>الأجهزة المسجلة</CardTitle>
                    <CardDescription>هذه هي قائمة الأجهزة التي سجلت الدخول إلى حسابك.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="border rounded-lg p-4 flex items-center justify-between">
                        <div>
                            <p className="font-semibold">جهاز الكمبيوتر - Chrome</p>
                            <p className="text-sm text-muted-foreground">المكلا، حضرموت - نشط الآن</p>
                        </div>
                        <Button variant="ghost" className="text-primary">تسجيل الخروج</Button>
                    </div>
                     <div className="border rounded-lg p-4 flex items-center justify-between">
                        <div>
                            <p className="font-semibold">جوال - Android</p>
                            <p className="text-sm text-muted-foreground">المكلا، حضرموت - آخر نشاط قبل يومين</p>
                        </div>
                        <Button variant="ghost" className="text-primary">تسجيل الخروج</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
