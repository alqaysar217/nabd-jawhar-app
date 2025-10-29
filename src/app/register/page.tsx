"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Link from 'next/link';
import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Logo } from "@/components/icons/logo";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, MapPin } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";

const formSchema = z.object({
  accountType: z.enum(["user", "nurse"]),
  // Common fields
  fullName: z.string().min(2, "الاسم الكامل مطلوب"),
  phone: z.string().min(9, "رقم الهاتف مطلوب"),
  dob: z.date({ required_error: "تاريخ الميلاد مطلوب" }),
  gender: z.enum(["male", "female"], { required_error: "الرجاء تحديد الجنس" }),
  email: z.string().email("بريد إلكتروني غير صالح"),
  password: z.string().min(8, "كلمة المرور يجب أن تكون 8 أحرف على الأقل"),
  confirmPassword: z.string(),
  agreeToTerms: z.boolean().refine(val => val === true, "يجب الموافقة على الشروط"),
  // User specific
  city: z.string().optional(),
  neighborhood: z.string().optional(),
  address: z.string().optional(),
  // Nurse specific
  isWorking: z.boolean().optional(),
  workplace: z.string().optional(),
  isAvailable: z.boolean().optional(),
}).refine(data => data.password === data.confirmPassword, {
  message: "كلمتا المرور غير متطابقتين",
  path: ["confirmPassword"],
});

export default function RegisterPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [accountType, setAccountType] = useState<"user" | "nurse">("user");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      accountType: "user",
      fullName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      agreeToTerms: false,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "تم إنشاء حسابك بنجاح!",
      description: "سيتم تحويلك لصفحة تسجيل الدخول.",
    });
    // Redirect to login page after a short delay
    setTimeout(() => {
      router.push('/login');
    }, 1500);
  }

  const handleAccountTypeChange = (value: "user" | "nurse") => {
    setAccountType(value);
    form.setValue("accountType", value);
  };
  
  const handleGpsLocation = () => {
    // Placeholder for GPS functionality
    toast({ title: "تم تحديد موقعك بنجاح (محاكاة)" });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
        <div className="w-full max-w-lg">
            <div className="flex justify-center mb-6">
                <Logo />
            </div>
            <Card>
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl">إنشاء حساب جديد</CardTitle>
                    <CardDescription>انضم إلى نبض جوار لتحصل على أفضل رعاية</CardDescription>
                </CardHeader>
                <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                            control={form.control}
                            name="accountType"
                            render={({ field }) => (
                                <FormItem className="space-y-3">
                                    <FormLabel>نوع الحساب</FormLabel>
                                    <RadioGroup
                                        onValueChange={(value: "user" | "nurse") => handleAccountTypeChange(value)}
                                        defaultValue={field.value}
                                        className="flex gap-4"
                                    >
                                        <FormItem className="flex-1">
                                            <RadioGroupItem value="user" id="user" className="sr-only peer" />
                                            <Label htmlFor="user" className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">مستخدم</Label>
                                        </FormItem>
                                        <FormItem className="flex-1">
                                            <RadioGroupItem value="nurse" id="nurse" className="sr-only peer" />
                                            <Label htmlFor="nurse" className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">ممرض</Label>
                                        </FormItem>
                                    </RadioGroup>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Common Fields */}
                        <div className="grid md:grid-cols-2 gap-4">
                            <FormField control={form.control} name="fullName" render={({ field }) => (<FormItem><FormLabel>الاسم الكامل</FormLabel><FormControl><Input placeholder="اسمك الكامل" {...field} /></FormControl><FormMessage /></FormItem>)}/>
                            <FormField control={form.control} name="phone" render={({ field }) => (<FormItem><FormLabel>رقم الهاتف</FormLabel><FormControl><Input placeholder="05xxxxxxxx" {...field} /></FormControl><FormMessage /></FormItem>)}/>
                        </div>
                        <div className="grid md:grid-cols-2 gap-4">
                            <FormField control={form.control} name="dob" render={({ field }) => (<FormItem className="flex flex-col"><FormLabel>تاريخ الميلاد</FormLabel><Popover><PopoverTrigger asChild><FormControl><Button variant={"outline"} className={cn("w-full justify-start text-right font-normal", !field.value && "text-muted-foreground")}><CalendarIcon className="ml-2 h-4 w-4" />{field.value ? format(field.value, "PPP") : <span>اختر تاريخ</span>}</Button></FormControl></PopoverTrigger><PopoverContent className="w-auto p-0"><Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date > new Date() || date < new Date("1900-01-01")} initialFocus /></PopoverContent></Popover><FormMessage /></FormItem>)}/>
                             <FormField control={form.control} name="gender" render={({ field }) => (<FormItem className="space-y-3"><FormLabel>الجنس</FormLabel><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4 pt-2"><FormItem className="flex items-center space-x-2 space-x-reverse"><FormControl><RadioGroupItem value="male" id="male" /></FormControl><Label htmlFor="male">ذكر</Label></FormItem><FormItem className="flex items-center space-x-2 space-x-reverse"><FormControl><RadioGroupItem value="female" id="female" /></FormControl><Label htmlFor="female">أنثى</Label></FormItem></RadioGroup><FormMessage /></FormItem>)}/>
                        </div>
                        <FormField control={form.control} name="email" render={({ field }) => (<FormItem><FormLabel>البريد الإلكتروني</FormLabel><FormControl><Input type="email" placeholder="example@email.com" {...field} /></FormControl><FormMessage /></FormItem>)}/>
                        <div className="grid md:grid-cols-2 gap-4">
                            <FormField control={form.control} name="password" render={({ field }) => (<FormItem><FormLabel>كلمة المرور</FormLabel><FormControl><Input type="password" placeholder="••••••••" {...field} /></FormControl><FormMessage /></FormItem>)}/>
                            <FormField control={form.control} name="confirmPassword" render={({ field }) => (<FormItem><FormLabel>تأكيد كلمة المرور</FormLabel><FormControl><Input type="password" placeholder="••••••••" {...field} /></FormControl><FormMessage /></FormItem>)}/>
                        </div>
                        
                        {/* User Specific Fields */}
                        {accountType === 'user' && (
                            <div className="space-y-4 pt-4 border-t">
                                <h4 className="font-medium text-center">معلومات العنوان</h4>
                                <div className="grid md:grid-cols-2 gap-4">
                                     <FormField control={form.control} name="city" render={({ field }) => (<FormItem><FormLabel>المدينة</FormLabel><FormControl><Input placeholder="مثال: المكلا" {...field} /></FormControl><FormMessage /></FormItem>)}/>
                                     <FormField control={form.control} name="neighborhood" render={({ field }) => (<FormItem><FormLabel>الحي</FormLabel><FormControl><Input placeholder="مثال: الشرج" {...field} /></FormControl><FormMessage /></FormItem>)}/>
                                </div>
                                <FormField control={form.control} name="address" render={({ field }) => (<FormItem><FormLabel>العنوان التفصيلي</FormLabel><FormControl><Input placeholder="اسم الشارع، رقم المنزل..." {...field} /></FormControl><FormMessage /></FormItem>)}/>
                                <Button type="button" variant="outline" className="w-full" onClick={handleGpsLocation}><MapPin className="ml-2 h-4 w-4" /> تحديد موقعي الحالي</Button>
                            </div>
                        )}
                        
                        {/* Nurse Specific Fields */}
                        {accountType === 'nurse' && (
                            <div className="space-y-6 pt-4 border-t">
                                <h4 className="font-medium text-center">معلومات المهنة</h4>
                                <FormField control={form.control} name="isWorking" render={({ field }) => (
                                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                                        <div className="space-y-0.5"><FormLabel>هل تعمل حاليًا في مركز/مستشفى؟</FormLabel></div>
                                        <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                                    </FormItem>
                                )}/>
                                {form.watch('isWorking') && <FormField control={form.control} name="workplace" render={({ field }) => (<FormItem><FormLabel>اسم المركز أو المستشفى</FormLabel><FormControl><Input placeholder="اسم جهة العمل" {...field} /></FormControl><FormMessage /></FormItem>)}/>}

                                <h4 className="font-medium text-center">رفع المستندات</h4>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <FormItem><FormLabel>صورة شخصية</FormLabel><FormControl><Input type="file" /></FormControl></FormItem>
                                    <FormItem><FormLabel>شهادة التخرج</FormLabel><FormControl><Input type="file" /></FormControl></FormItem>
                                    <FormItem><FormLabel>الهوية الوطنية</FormLabel><FormControl><Input type="file" /></FormControl></FormItem>
                                    <FormItem><FormLabel>رخصة مزاولة المهنة</FormLabel><FormControl><Input type="file" /></FormControl></FormItem>
                                </div>
                                
                                <FormField control={form.control} name="isAvailable" render={({ field }) => (
                                     <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                                        <div className="space-y-0.5"><FormLabel>متاح لتقديم خدمات الرعاية</FormLabel></div>
                                        <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                                    </FormItem>
                                )}/>
                            </div>
                        )}

                        <FormField
                            control={form.control}
                            name="agreeToTerms"
                            render={({ field }) => (
                                <FormItem className="flex flex-row items-center space-x-3 space-x-reverse space-y-0 !mt-6">
                                <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                                <div className="space-y-1 leading-none"><FormLabel>أوافق على <Link href="#" className="text-primary hover:underline">الشروط والسياسات</Link></FormLabel></div>
                                </FormItem>
                            )}
                        />
                        <Button type="submit" className="w-full !mt-6">إنشاء حساب</Button>
                    </form>
                </Form>
                <div className="mt-6 text-center text-sm">
                    لديك حساب بالفعل؟{" "}
                    <Link href="/login" className="text-primary hover:underline">
                    تسجيل الدخول
                    </Link>
                </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
