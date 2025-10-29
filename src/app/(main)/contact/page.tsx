"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Mail, MapPin, Phone, Facebook, Instagram, Twitter } from "lucide-react";
import Link from "next/link";

const formSchema = z.object({
  name: z.string().min(2, "الاسم مطلوب"),
  email: z.string().email("بريد إلكتروني غير صالح"),
  message: z.string().min(10, "الرسالة يجب أن تكون 10 أحرف على الأقل"),
});

export default function ContactPage() {
    const { toast } = useToast();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: { name: "", email: "", message: "" },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        toast({
            title: "تم إرسال رسالتك بنجاح",
            description: "شكراً لتواصلك معنا، سنقوم بالرد في أقرب وقت ممكن.",
        });
        form.reset();
    }

    return (
        <div className="container mx-auto px-4 py-12 md:py-20">
            <div className="text-center">
                <h1 className="text-4xl font-bold tracking-tight md:text-5xl">تواصل معنا</h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                    نحن هنا للمساعدة. سواء كان لديك سؤال أو استفسار، لا تتردد في التواصل.
                </p>
            </div>

            <div className="mt-12 grid md:grid-cols-2 gap-12">
                <Card>
                    <CardHeader>
                        <CardTitle>أرسل لنا رسالة</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <FormField control={form.control} name="name" render={({ field }) => (
                                    <FormItem><FormLabel>الاسم</FormLabel><FormControl><Input placeholder="اسمك الكامل" {...field} /></FormControl><FormMessage /></FormItem>
                                )}/>
                                <FormField control={form.control} name="email" render={({ field }) => (
                                    <FormItem><FormLabel>البريد الإلكتروني</FormLabel><FormControl><Input placeholder="example@email.com" {...field} /></FormControl><FormMessage /></FormItem>
                                )}/>
                                <FormField control={form.control} name="message" render={({ field }) => (
                                    <FormItem><FormLabel>رسالتك</FormLabel><FormControl><Textarea placeholder="اكتب رسالتك هنا..." {...field} /></FormControl><FormMessage /></FormItem>
                                )}/>
                                <Button type="submit" className="w-full">إرسال</Button>
                            </form>
                        </Form>
                    </CardContent>
                </Card>

                <div className="space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>معلومات التواصل</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-4"><Phone className="h-6 w-6 text-primary"/><span className="text-muted-foreground" dir="ltr">+967 775258830</span></div>
                            <div className="flex items-center gap-4"><Mail className="h-6 w-6 text-primary"/><span className="text-muted-foreground">nabdcjowar@gmail.com</span></div>
                            <div className="flex items-center gap-4"><MapPin className="h-6 w-6 text-primary"/><span className="text-muted-foreground">اليمن - حضرموت - المكلا</span></div>
                        </CardContent>
                    </Card>
                    
                    <Card>
                        <CardHeader>
                            <CardTitle>موقعنا على الخريطة</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                           <div className="relative h-96 w-full rounded-b-lg overflow-hidden border">
                              <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d59325.3353494733!2d49.1009386411995!3d14.542426315808518!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3d887b403e4f6207%3A0x1d3a0169a374941!2sAl%20Mukalla%2C%20Yemen!5e0!3m2!1sen!2s!4v1762100865886!5m2!1sen!2s"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={false}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="موقعنا على الخريطة"
                              ></iframe>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-center space-x-6 space-x-reverse">
                        <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook size={24} /></Link>
                        <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram size={24} /></Link>
                        <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter size={24} /></Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
