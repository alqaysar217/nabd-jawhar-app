"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ArrowLeft, CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useRouter } from "next/navigation";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const formSchema = z.object({
  fullName: z.string().min(2, "الاسم الكامل مطلوب"),
  phone: z.string().min(9, "رقم الهاتف مطلوب"),
  dob: z.date({ required_error: "تاريخ الميلاد مطلوب" }),
  gender: z.enum(["male", "female"], { required_error: "الرجاء تحديد الجنس" }),
  email: z.string().email("بريد إلكتروني غير صالح"),
  workplace: z.string().optional(),
  bio: z.string().optional(),
});

export default function NurseEditProfilePage() {
    const { toast } = useToast();
    const router = useRouter();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            fullName: "ماريا باجبير",
            email: "maria@gmail.com",
            phone: "+967 771234568",
            dob: new Date("1995-02-20"),
            gender: "female",
            workplace: "مركز الأمل الطبي",
            bio: "ممرضة متخصصة في رعاية الأمراض المزمنة، أهتم بتقديم دعم شامل للمرضى لتحسين جودة حياتهم.",
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values);
        toast({
            title: "✅ تم حفظ التعديلات بنجاح",
        });
    }

    return (
        <div className="container mx-auto px-4 py-6">
             <div className="flex items-center gap-4 mb-6">
                <Button variant="ghost" size="icon" onClick={() => router.back()}>
                    <ArrowLeft className="h-5 w-5" />
                </Button>
                <h1 className="text-2xl font-bold">تعديل الملف الشخصي</h1>
            </div>
            <Card>
                <CardContent className="pt-6">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                             {/* Personal Info */}
                            <div className="space-y-4">
                                <h3 className="font-semibold text-lg">المعلومات الشخصية</h3>
                                <FormField control={form.control} name="fullName" render={({ field }) => (<FormItem><FormLabel>الاسم الكامل</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)}/>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <FormField control={form.control} name="dob" render={({ field }) => (
                                        <FormItem className="flex flex-col"><FormLabel>تاريخ الميلاد</FormLabel><Popover><PopoverTrigger asChild><FormControl><Button variant={"outline"} className={cn("w-full justify-start text-right font-normal", !field.value && "text-muted-foreground")}><CalendarIcon className="ml-2 h-4 w-4" />{field.value ? format(field.value, "PPP") : <span>اختر تاريخ</span>}</Button></FormControl></PopoverTrigger><PopoverContent className="w-auto p-0"><Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date > new Date() || date < new Date("1900-01-01")} initialFocus /></PopoverContent></Popover><FormMessage /></FormItem>
                                    )}/>
                                    <FormField control={form.control} name="gender" render={({ field }) => (
                                        <FormItem className="space-y-3"><FormLabel>الجنس</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4 pt-2"><FormItem className="flex items-center space-x-2 space-x-reverse"><RadioGroupItem value="male" id="male" /><Label htmlFor="male" className="font-normal">ذكر</Label></FormItem><FormItem className="flex items-center space-x-2 space-x-reverse"><RadioGroupItem value="female" id="female" /><Label htmlFor="female" className="font-normal">أنثى</Label></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
                                    )}/>
                                </div>
                            </div>
                            
                            {/* Contact & Professional Info */}
                            <div className="space-y-4">
                                <h3 className="font-semibold text-lg">معلومات التواصل والمهنة</h3>
                                <FormField control={form.control} name="phone" render={({ field }) => (<FormItem><FormLabel>رقم الهاتف</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)}/>
                                <FormField control={form.control} name="email" render={({ field }) => (<FormItem><FormLabel>البريد الإلكتروني</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>)}/>
                                <FormField control={form.control} name="workplace" render={({ field }) => (<FormItem><FormLabel>اسم المستشفى أو المركز الطبي (إن وجد)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)}/>
                                <FormField control={form.control} name="bio" render={({ field }) => (<FormItem><FormLabel>نبذة تعريفية</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)}/>
                            </div>
                            
                            <Button type="submit" className="w-full md:w-auto">حفظ التغييرات</Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    );
}
