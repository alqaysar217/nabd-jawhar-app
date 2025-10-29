"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { PlusCircle, MapPin, Trash2, Edit, Star } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const formSchema = z.object({
  addressName: z.string().min(2, "اسم العنوان مطلوب"),
  city: z.string().min(2, "المدينة مطلوبة"),
  neighborhood: z.string().min(2, "الحي مطلوب"),
  details: z.string().min(5, "التفاصيل مطلوبة"),
});

const mockAddresses = [
    {
        id: '1',
        name: 'المنزل',
        details: 'المكلا، الشرج، خلف كارفور، عمارة بن شملان',
        isDefault: true,
    },
    {
        id: '2',
        name: 'منزل الوالد',
        details: 'المكلا، فوه، حي المساكن، بالقرب من جامع فاطمة',
        isDefault: false,
    },
];


export default function AddressPage() {
    const { toast } = useToast();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            addressName: "", city: "", neighborhood: "", details: ""
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values);
        toast({ title: "تم إضافة العنوان بنجاح" });
        form.reset();
    }

    return (
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>إدارة العناوين</CardTitle>
                    <CardDescription>أضف أو عدّل عناوينك لتسهيل عملية طلب الخدمات.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {mockAddresses.map(address => (
                         <div key={address.id} className="border rounded-lg p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <div className="flex items-start gap-4">
                                <MapPin className="h-8 w-8 text-primary mt-1" />
                                <div>
                                    <div className="flex items-center gap-2">
                                        <p className="font-semibold">{address.name}</p>
                                        {address.isDefault && (
                                            <div className="flex items-center gap-1 text-xs text-amber-600 bg-amber-100 px-2 py-0.5 rounded-full">
                                                <Star className="h-3 w-3" />
                                                <span>افتراضي</span>
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-sm text-muted-foreground">{address.details}</p>
                                </div>
                            </div>
                            <div className="flex gap-2 self-end sm:self-center">
                                <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
                                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive"><Trash2 className="h-4 w-4" /></Button>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>

            <Separator />

            <Card>
                 <CardHeader>
                    <CardTitle>إضافة عنوان جديد</CardTitle>
                </CardHeader>
                 <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                             <FormField control={form.control} name="addressName" render={({ field }) => (
                                <FormItem><FormLabel>اسم العنوان (مثال: المنزل، العمل)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                            )}/>
                            <div className="grid md:grid-cols-2 gap-4">
                                <FormField control={form.control} name="city" render={({ field }) => (
                                    <FormItem><FormLabel>المدينة</FormLabel><FormControl><Input placeholder="المكلا" {...field} /></FormControl><FormMessage /></FormItem>
                                )}/>
                                <FormField control={form.control} name="neighborhood" render={({ field }) => (
                                    <FormItem><FormLabel>الحي</FormLabel><FormControl><Input placeholder="الشرج" {...field} /></FormControl><FormMessage /></FormItem>
                                )}/>
                            </div>
                            <FormField control={form.control} name="details" render={({ field }) => (
                                <FormItem><FormLabel>العنوان التفصيلي</FormLabel><FormControl><Input placeholder="اسم الشارع، أقرب معلم..." {...field} /></FormControl><FormMessage /></FormItem>
                            )}/>
                            <Button type="submit" className="w-full md:w-auto"><PlusCircle className="ml-2 h-4 w-4" /> إضافة العنوان</Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    );
}
