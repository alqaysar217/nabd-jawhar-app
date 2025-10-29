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
import { useAuth } from "@/contexts/AuthContext";

const formSchema = z.object({
  loginAs: z.enum(["user", "nurse"]),
  emailOrPhone: z.string().min(1, "البريد الإلكتروني أو رقم الهاتف مطلوب"),
  password: z.string().min(1, "كلمة المرور مطلوبة"),
});

export default function LoginPage() {
  const { toast } = useToast();
  const { login } = useAuth();
  const [loginAs, setLoginAs] = useState<"user" | "nurse">("user");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { loginAs: "user", emailOrPhone: "", password: "" },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "أهلاً بك مجدداً!",
      description: "تم تسجيل دخولك بنجاح.",
    });
    // Use the login function from AuthContext and pass the role
    login(values.loginAs);
  }

  const handleLoginAsChange = (value: "user" | "nurse") => {
    setLoginAs(value);
    form.setValue("loginAs", value);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
        <div className="w-full max-w-md">
            <div className="flex justify-center mb-6">
                <Logo />
            </div>
            <Card>
                <CardHeader className="text-center">
                <CardTitle className="text-2xl">تسجيل الدخول</CardTitle>
                <CardDescription>أهلاً بك مجدداً في نبض جوار</CardDescription>
                </CardHeader>
                <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                       <FormField
                            control={form.control}
                            name="loginAs"
                            render={({ field }) => (
                                <FormItem className="space-y-3">
                                    <FormLabel>تسجيل الدخول كـ:</FormLabel>
                                    <RadioGroup
                                        onValueChange={handleLoginAsChange}
                                        defaultValue={field.value}
                                        className="flex gap-4"
                                    >
                                        <FormItem className="flex-1">
                                            <RadioGroupItem value="user" id="user" className="sr-only peer" />
                                            <Label htmlFor="user" className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                                مستخدم
                                            </Label>
                                        </FormItem>
                                        <FormItem className="flex-1">
                                            <RadioGroupItem value="nurse" id="nurse" className="sr-only peer" />
                                            <Label htmlFor="nurse" className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                                ممرض
                                            </Label>
                                        </FormItem>
                                    </RadioGroup>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField control={form.control} name="emailOrPhone" render={({ field }) => (
                            <FormItem><FormLabel>البريد الإلكتروني أو رقم الهاتف</FormLabel><FormControl><Input placeholder="example@email.com or 05xxxxxxxx" {...field} /></FormControl><FormMessage /></FormItem>
                        )}/>
                        <FormField control={form.control} name="password" render={({ field }) => (
                            <FormItem>
                                <div className="flex justify-between">
                                    <FormLabel>كلمة المرور</FormLabel>
                                    <Link href="#" className="text-sm text-primary hover:underline">نسيت كلمة المرور؟</Link>
                                </div>
                                <FormControl><Input type="password" placeholder="••••••••" {...field} /></FormControl><FormMessage />
                            </FormItem>
                        )}/>
                        <Button type="submit" className="w-full">دخول</Button>
                    </form>
                </Form>
                <div className="mt-6 text-center text-sm">
                    ليس لديك حساب؟{" "}
                    <Link href="/register" className="text-primary hover:underline">
                    أنشئ حساب جديد
                    </Link>
                </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
