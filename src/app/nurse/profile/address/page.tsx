"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, MapPin } from "lucide-react";
import { useRouter } from "next/navigation";

const formSchema = z.object({
  city: z.string().min(2, "المدينة مطلوبة"),
  neighborhood: z.string().min(2, "الحي مطلوب"),
  details: z.string().min(5, "التفاصيل مطلوبة"),
});

export default function NurseAddressPage() {
    const { toast } = useToast();
    const router = useRouter();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            city: "المكلا", 
            neighborhood: "الشرج", 
            details: "بالقرب من جامع الشرج"
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values);
        toast({ title: "تم تحديث العنوان بنجاح" });
    }
    
    const handleGpsLocation = () => {
      // Placeholder for GPS functionality
      toast({ title: "تم تحديد موقعك بنجاح (محاكاة)" });
    }

    return (
        <div className="container mx-auto px-4 py-6">
             <div className="flex items-center gap-4 mb-6">
                <Button variant="ghost" size="icon" onClick={() => router.back()}>
                    <ArrowLeft className="h-5 w-5" />
                </Button>
                <div>
                    <h1 className="text-2xl font-bold">تعديل العنوان</h1>
                    <p className="text-sm text-muted-foreground">تحديث عنوانك يساعدنا في ترشيح الطلبات الأقرب لك.</p>
                </div>
            </div>
            <Card>
                 <CardHeader>
                    <CardTitle>عنواني الحالي</CardTitle>
                    <CardDescription>هذا هو العنوان الذي سيتم استخدامه لتحديد المسافة بينك وبين المرضى.</CardDescription>
                </CardHeader>
                 <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-4">
                                <FormField control={form.control} name="city" render={({ field }) => (
                                    <FormItem><FormLabel>المدينة</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                )}/>
                                <FormField control={form.control} name="neighborhood" render={({ field }) => (
                                    <FormItem><FormLabel>الحي</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                )}/>
                            </div>
                            <FormField control={form.control} name="details" render={({ field }) => (
                                <FormItem><FormLabel>العنوان التفصيلي</FormLabel><FormControl><Input placeholder="اسم الشارع، أقرب معلم..." {...field} /></FormControl><FormMessage /></FormItem>
                            )}/>
                            
                            <div className="space-y-4 pt-4">
                                <Button type="submit" className="w-full md:w-auto">حفظ العنوان</Button>
                                <Button type="button" variant="outline" className="w-full md:w-auto md:mr-4" onClick={handleGpsLocation}>
                                  <MapPin className="ml-2 h-4 w-4" />
                                  استخدام موقعي الحالي
                                </Button>
                            </div>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    );
}
