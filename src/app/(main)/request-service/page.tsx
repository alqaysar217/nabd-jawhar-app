"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, User, Users, Bot, Minus, Plus } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { serviceCategories, nurses } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { useState, useEffect, Suspense } from "react";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useSearchParams, useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";


const formSchema = z.object({
  serviceFor: z.enum(["self", "other"]),
  // Beneficiary details (if serviceFor is 'other')
  beneficiaryName: z.string().optional(),
  beneficiaryPhone: z.string().optional(),
  beneficiaryRelationship: z.string().optional(),
  beneficiaryAddress: z.string().optional(),
  useMyAddress: z.boolean().optional(),
  // Service details
  serviceType: z.string().optional(),
  serviceDate: z.date({ required_error: "الرجاء تحديد التاريخ" }),
  quantity: z.number().min(1),
  // Nurse selection
  nurseSelectionMode: z.enum(['manual', 'auto']),
  selectedNurseId: z.string().optional(),
  // Additional notes
  notes: z.string().optional(),
});

function RequestServiceForm() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const serviceQuery = searchParams.get('service');
    
    const { toast } = useToast();
    const { isLoggedIn } = useAuth();

    const allServices = serviceCategories.flatMap(category => category.services);
    const selectedService = allServices.find(s => s.title === serviceQuery);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            serviceFor: "self",
            serviceType: serviceQuery || "",
            quantity: 1,
            nurseSelectionMode: 'manual',
        },
    });

    useEffect(() => {
        if (serviceQuery) {
            form.setValue('serviceType', serviceQuery);
        }
    }, [serviceQuery, form]);
    
    const serviceFor = form.watch("serviceFor");
    const serviceType = form.watch("serviceType");
    const quantity = form.watch("quantity");
    const selectedNurseId = form.watch("selectedNurseId");

    const serviceUnit = selectedService?.price.includes('/ ساعة') ? 'ساعة' : 'مرة';

    const [transportCost, setTransportCost] = useState(0);
    const [totalPrice, setTotalPrice] = useState(0);

    useEffect(() => {
        const servicePrice = selectedService ? parseInt(selectedService.price.replace(/[^0-9,]/g, '')) : 0;
        const baseTotal = servicePrice * quantity;
        
        let calculatedTransportCost = 0;
        if (selectedNurseId) {
            // Mock distance for demonstration (e.g., between 1 and 15 km)
            const mockDistance = Math.floor(Math.random() * 15) + 1;
            calculatedTransportCost = mockDistance * 1000;
        }
        
        setTransportCost(calculatedTransportCost);
        setTotalPrice(baseTotal + calculatedTransportCost);
    }, [selectedService, quantity, selectedNurseId]);


    function onSubmit(values: z.infer<typeof formSchema>) {
        if (!isLoggedIn) {
            toast({
                title: "الرجاء تسجيل الدخول",
                description: "يجب تسجيل الدخول أو إنشاء حساب جديد لإتمام عملية الطلب.",
                variant: "destructive",
            });
            router.push('/login');
            return;
        }
        
        console.log(values);
        toast({
            title: "تم استلام طلبك بنجاح",
            description: "سيتم التواصل معك قريبًا لتأكيد التفاصيل.",
        });
        form.reset();
    }
    
    const availableNurses = nurses.filter(n => n.status === 'available' || n.status === 'busy');

    if (!selectedService) {
        return (
            <div className="container mx-auto px-4 py-12 md:py-20 text-center">
                <h2 className="text-2xl font-bold text-destructive">الرجاء اختيار خدمة أولاً</h2>
                <p className="text-muted-foreground mt-2">لم يتم تحديد الخدمة المطلوبة.</p>
                <Button asChild className="mt-4">
                    <a href="/services">العودة إلى الخدمات</a>
                </Button>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-12 md:py-20">
            <Card className="max-w-4xl mx-auto">
                <CardHeader className="text-center">
                    <CardTitle className="text-3xl md:text-4xl">طلب خدمة: {serviceType}</CardTitle>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-12">
                            {/* Step 1: Beneficiary */}
                            <div className="space-y-6">
                                <h3 className="text-xl font-semibold border-b pb-2">الخطوة 1: تحديد المستفيد</h3>
                                <FormField
                                    control={form.control}
                                    name="serviceFor"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormControl>
                                                <RadioGroup
                                                    onValueChange={field.onChange}
                                                    defaultValue={field.value}
                                                    className="flex flex-col md:flex-row gap-4"
                                                >
                                                    <FormItem className="flex-1">
                                                        <RadioGroupItem value="self" id="self" className="peer sr-only" />
                                                        <Label htmlFor="self" className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                                            <User className="mb-2 h-6 w-6" />
                                                            الخدمة لي
                                                        </Label>
                                                    </FormItem>
                                                    <FormItem className="flex-1">
                                                        <RadioGroupItem value="other" id="other" className="peer sr-only" />
                                                        <Label htmlFor="other" className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                                            <Users className="mb-2 h-6 w-6" />
                                                            الخدمة لشخص آخر
                                                        </Label>
                                                    </FormItem>
                                                </RadioGroup>
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />
                                {serviceFor === 'other' && (
                                    <div className="space-y-6 p-6 border rounded-lg bg-card">
                                        <h4 className="font-medium">بيانات المستفيد</h4>
                                        <div className="grid md:grid-cols-2 gap-6">
                                             <FormField control={form.control} name="beneficiaryName" render={({ field }) => (
                                                <FormItem><FormLabel>اسم المستفيد الكامل</FormLabel><FormControl><Input placeholder="الاسم" {...field} /></FormControl><FormMessage /></FormItem>
                                            )}/>
                                            <FormField control={form.control} name="beneficiaryPhone" render={({ field }) => (
                                                <FormItem><FormLabel>رقم الهاتف</FormLabel><FormControl><Input placeholder="05xxxxxxxx" {...field} /></FormControl><FormMessage /></FormItem>
                                            )}/>
                                        </div>
                                         <FormField control={form.control} name="beneficiaryRelationship" render={({ field }) => (
                                            <FormItem><FormLabel>صلة القرابة</FormLabel><FormControl><Input placeholder="مثال: أب, أم, أخ..." {...field} /></FormControl><FormMessage /></FormItem>
                                        )}/>
                                        <FormField control={form.control} name="beneficiaryAddress" render={({ field }) => (
                                            <FormItem><FormLabel>العنوان التفصيلي</FormLabel><FormControl><Input placeholder="المدينة، الحي، الشارع" {...field} /></FormControl><FormMessage /></FormItem>
                                        )}/>
                                        <FormField control={form.control} name="useMyAddress" render={({ field }) => (
                                            <FormItem className="flex flex-row items-center space-x-3 space-x-reverse space-y-0">
                                                <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                                                <div className="space-y-1 leading-none"><FormLabel>استخدم عنواني الحالي</FormLabel></div>
                                            </FormItem>
                                        )}/>
                                    </div>
                                )}
                            </div>

                            <Separator />

                            {/* Step 2: Service Details */}
                            <div className="space-y-6">
                                <h3 className="text-xl font-semibold border-b pb-2">الخطوة 2: تفاصيل الخدمة</h3>
                                <div className="grid md:grid-cols-2 gap-8">
                                    <FormField
                                        control={form.control}
                                        name="serviceDate"
                                        render={({ field }) => (
                                            <FormItem className="flex flex-col">
                                                <FormLabel>تاريخ ووقت الموعد</FormLabel>
                                                <Popover>
                                                    <PopoverTrigger asChild>
                                                        <FormControl>
                                                            <Button variant={"outline"} className={cn("w-full justify-start text-right font-normal", !field.value && "text-muted-foreground")}>
                                                                <CalendarIcon className="ml-2 h-4 w-4" />
                                                                {field.value ? format(field.value, "PPP") : <span>اختر تاريخ</span>}
                                                            </Button>
                                                        </FormControl>
                                                    </PopoverTrigger>
                                                    <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date < new Date() || date < new Date("1900-01-01")} initialFocus /></PopoverContent>
                                                </Popover>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="quantity"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>الكمية أو المدة ({serviceUnit})</FormLabel>
                                                <FormControl>
                                                    <div className="flex items-center gap-4">
                                                        <Button type="button" variant="outline" size="icon" className="h-8 w-8" onClick={() => field.onChange(Math.max(1, field.value - 1))}><Minus className="h-4 w-4" /></Button>
                                                        <Input type="number" {...field} className="w-20 text-center" onChange={(e) => field.onChange(parseInt(e.target.value) || 1)} />
                                                        <Button type="button" variant="outline" size="icon" className="h-8 w-8" onClick={() => field.onChange(field.value + 1)}><Plus className="h-4 w-4" /></Button>
                                                    </div>
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>
                            
                            <Separator />

                            {/* Step 3: Nurse Selection */}
                            <div className="space-y-6">
                                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                                    <h3 className="text-xl font-semibold border-b pb-2 sm:border-none">الخطوة 3: اختيار الممرض</h3>
                                     <FormField
                                        control={form.control}
                                        name="nurseSelectionMode"
                                        render={({ field }) => (
                                            <FormItem className="flex items-center space-x-2 space-x-reverse">
                                                <FormControl>
                                                    <Switch
                                                        id="auto-select-switch"
                                                        checked={field.value === 'auto'}
                                                        onCheckedChange={(checked) => field.onChange(checked ? 'auto' : 'manual')}
                                                    />
                                                </FormControl>
                                                <Label htmlFor="auto-select-switch" className="flex items-center gap-2">
                                                    <Bot className="h-5 w-5" />
                                                    اختر لي الأنسب تلقائياً
                                                </Label>
                                            </FormItem>
                                        )}
                                    />
                                </div>
                                
                                {form.getValues('nurseSelectionMode') === 'manual' && (
                                     <FormField
                                        control={form.control}
                                        name="selectedNurseId"
                                        render={({ field }) => (
                                            <FormItem>
                                                <RadioGroup onValueChange={field.onChange} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                                                    {availableNurses.map(nurse => {
                                                        const image = PlaceHolderImages.find(p => p.id === nurse.avatar);
                                                        return (
                                                            <FormControl key={nurse.id}>
                                                                <FormItem>
                                                                    <RadioGroupItem value={nurse.id} id={nurse.id} className="peer sr-only" />
                                                                    <Label htmlFor={nurse.id} className="block cursor-pointer rounded-lg border bg-card text-card-foreground shadow-sm transition-all hover:bg-accent/50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:ring-2 peer-data-[state=checked]:ring-primary">
                                                                        <div className="flex items-center gap-4 p-4">
                                                                            <Avatar className="h-16 w-16">
                                                                                {image && <AvatarImage src={image.imageUrl} alt={nurse.name} data-ai-hint={image.imageHint} />}
                                                                                <AvatarFallback>{nurse.name.charAt(0)}</AvatarFallback>
                                                                            </Avatar>
                                                                            <div>
                                                                                <p className="font-semibold">{nurse.name}</p>
                                                                                <p className="text-sm text-muted-foreground">{nurse.specialization}</p>
                                                                            </div>
                                                                        </div>
                                                                    </Label>
                                                                </FormItem>
                                                            </FormControl>
                                                        )
                                                    })}
                                                </RadioGroup>
                                            </FormItem>
                                        )}
                                    />
                                )}
                                {form.getValues('nurseSelectionMode') === 'auto' && (
                                    <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg text-center bg-card transition-all duration-300">
                                         <Bot className="h-12 w-12 text-primary animate-pulse" />
                                        <p className="mt-4 font-semibold text-lg">يقوم النظام باختيار الممرض الأنسب</p>
                                        <p className="text-muted-foreground text-sm">سيتم اختيار الممرض الأعلى تقييماً والأقرب والمتاح في الوقت المطلوب.</p>
                                    </div>
                                )}
                            </div>

                            <Separator />
                            
                            {/* Step 4: Notes & Submit */}
                            <div className="space-y-6">
                                 <h3 className="text-xl font-semibold border-b pb-2">الخطوة 4: اللمسات الأخيرة</h3>
                                <FormField
                                    control={form.control}
                                    name="notes"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>ملاحظات إضافية (اختياري)</FormLabel>
                                            <FormControl>
                                                <Textarea placeholder="أخبرنا بأي تفاصيل إضافية قد تساعد الممرض..." {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <Card className="bg-muted/50">
                                <CardHeader><CardTitle>ملخص الطلب</CardTitle></CardHeader>
                                <CardContent className="space-y-2 text-sm text-muted-foreground">
                                    <div className="flex justify-between"><span>الخدمة:</span> <span className="font-semibold text-foreground">{serviceType || 'لم تحدد'}</span></div>
                                    <div className="flex justify-between"><span>المستفيد:</span> <span className="font-semibold text-foreground">{form.getValues('serviceFor') === 'self' ? 'أنا' : form.getValues('beneficiaryName') || 'شخص آخر'}</span></div>
                                    <div className="flex justify-between"><span>التاريخ:</span> <span className="font-semibold text-foreground">{form.getValues('serviceDate') ? format(form.getValues('serviceDate')!, "PPP") : 'لم يحدد'}</span></div>
                                    <div className="flex justify-between"><span>الممرض:</span> <span className="font-semibold text-foreground">{form.getValues('nurseSelectionMode') === 'auto' ? 'اختيار تلقائي' : nurses.find(n => n.id === selectedNurseId)?.name || 'لم يحدد'}</span></div>
                                    <div className="flex justify-between"><span>الكمية/المدة:</span> <span className="font-semibold text-foreground">{quantity} {serviceUnit}</span></div>
                                    <div className="flex justify-between"><span>سعر الخدمة:</span> <span className="font-semibold text-foreground">{selectedService ? (parseInt(selectedService.price.replace(/[^0-9]/g, '')) * quantity).toLocaleString() + ' ر.ي' : 'N/A'}</span></div>
                                    <div className="flex justify-between"><span>تكاليف المواصلات:</span> <span className="font-semibold text-foreground">{transportCost > 0 ? transportCost.toLocaleString() + ' ر.ي' : 'N/A'}</span></div>
                                    <Separator className="my-2" />
                                    <div className="flex justify-between pt-2 text-base font-bold">
                                        <span>السعر الإجمالي (تقريبي):</span> 
                                        <span className="text-primary">{totalPrice > 0 ? totalPrice.toLocaleString() + ' ر.ي' : 'N/A'}</span>
                                    </div>
                                </CardContent>
                            </Card>

                            <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                                {isLoggedIn ? 'إتمام الطلب' : 'متابعة لتسجيل الدخول'}
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    );
}

export default function RequestServicePage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <RequestServiceForm />
        </Suspense>
    );
}
