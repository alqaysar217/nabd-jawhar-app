"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, Mail, MessageSquare, Phone } from "lucide-react";
import { useRouter } from "next/navigation";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import Link from "next/link";
import { Separator } from "@/components/ui/separator";

const faqItems = [
    {
        question: "كيف يمكنني تحديث ملفي الشخصي؟",
        answer: "يمكنك تحديث ملفك الشخصي من خلال الذهاب إلى قسم 'ملفي' ثم الضغط على 'تعديل الملف الشخصي'. قم بإجراء التغييرات المطلوبة ثم اضغط على 'حفظ التغييرات'."
    },
    {
        question: "ماذا أفعل عند رفض أحد مستنداتي؟",
        answer: "عند رفض مستند، سيظهر سبب الرفض أسفله. يرجى قراءة السبب وتصحيح المشكلة (مثل رفع صورة أوضح) ثم إعادة رفع المستند مرة أخرى من خلال زر 'رفع مستند جديد'."
    },
    {
        question: "كيف أوقف استقبال الطلبات مؤقتًا؟",
        answer: "من الشريط العلوي في أي صفحة من لوحة التحكم، يمكنك الضغط على حالة التوفر الحالية (مثال: 'متاح') واختيار 'استراحة' أو 'غير متصل' لإيقاف استقبال الطلبات."
    },
    {
        question: "كيف يتم حساب أرباحي؟",
        answer: "يتم حساب أرباحك بناءً على الخدمات التي تكملها. يمكنك تتبع أرباحك اليومية من الشاشة الرئيسية، وسيتم توفير تقارير مفصلة قريبًا في قسم 'الأرباح'."
    }
];

export default function HelpAndSupportPage() {
    const router = useRouter();

    return (
        <div className="container mx-auto px-4 py-6">
            <div className="flex items-center gap-4 mb-6">
                <Button variant="ghost" size="icon" onClick={() => router.back()}>
                    <ArrowLeft className="h-5 w-5" />
                </Button>
                <div>
                    <h1 className="text-2xl font-bold">المساعدة والدعم</h1>
                    <p className="text-sm text-muted-foreground">هل لديك سؤال؟ نحن هنا للمساعدة.</p>
                </div>
            </div>

            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>الأسئلة الشائعة (FAQ)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Accordion type="single" collapsible className="w-full">
                            {faqItems.map((item, index) => (
                                <AccordionItem key={index} value={`item-${index}`}>
                                    <AccordionTrigger>{item.question}</AccordionTrigger>
                                    <AccordionContent>{item.answer}</AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>التواصل المباشر</CardTitle>
                        <CardDescription>إذا لم تجد إجابة لسؤالك، يمكنك التواصل معنا مباشرة.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Link href="tel:+967775258830">
                            <Button variant="outline" className="w-full justify-start gap-3">
                                <Phone className="h-5 w-5 text-primary" />
                                <div className="text-right">
                                    <p className="font-semibold">اتصال هاتفي</p>
                                    <p className="text-xs text-muted-foreground" dir="ltr">+967 775 258 830</p>
                                </div>
                            </Button>
                        </Link>
                         <Link href="mailto:support@nabdcjowar.com">
                            <Button variant="outline" className="w-full justify-start gap-3">
                                <Mail className="h-5 w-5 text-primary" />
                                 <div className="text-right">
                                    <p className="font-semibold">البريد الإلكتروني</p>
                                    <p className="text-xs text-muted-foreground">support@nabdcjowar.com</p>
                                </div>
                            </Button>
                        </Link>
                         <Link href="/contact">
                            <Button className="w-full justify-start gap-3">
                                <MessageSquare className="h-5 w-5" />
                                 <div className="text-right">
                                    <p className="font-semibold">نموذج التواصل</p>
                                    <p className="text-xs text-primary-foreground/80">أرسل استفسارك عبر التطبيق</p>
                                </div>
                            </Button>
                        </Link>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}