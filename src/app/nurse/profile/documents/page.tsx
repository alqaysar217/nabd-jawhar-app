"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, CheckCircle, Clock, FileText, Upload, XCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type DocumentStatus = 'موثق' | 'قيد المراجعة' | 'مرفوض';

type Document = {
    name: string;
    status: DocumentStatus;
    reason?: string;
};

const mockDocuments: Document[] = [
    { name: 'الهوية الشخصية', status: 'موثق' },
    { name: 'شهادة التخرج', status: 'موثق' },
    { name: 'رخصة مزاولة المهنة', status: 'قيد المراجعة' },
    { name: 'شهادة خبرة', status: 'مرفوض', reason: 'الصورة غير واضحة، يرجى إعادة الرفع.' },
];

const statusConfig: { [key in DocumentStatus]: { icon: React.ElementType, badgeClass: string } } = {
    'موثق': { icon: CheckCircle, badgeClass: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300' },
    'قيد المراجعة': { icon: Clock, badgeClass: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300' },
    'مرفوض': { icon: XCircle, badgeClass: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300' },
};

export default function NurseDocumentsPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleUpload = (event: React.FormEvent) => {
        event.preventDefault();
        toast({
            title: 'تم رفع المستند بنجاح',
            description: 'سيتم مراجعته من قبل الفريق في أقرب وقت.',
        });
        setIsDialogOpen(false);
    };

    return (
        <div className="container mx-auto px-4 py-6">
            <div className="flex items-center gap-4 mb-6">
                <Button variant="ghost" size="icon" onClick={() => router.back()}>
                    <ArrowLeft className="h-5 w-5" />
                </Button>
                <div className="flex-grow">
                    <h1 className="text-2xl font-bold">المستندات والوثائق</h1>
                    <p className="text-sm text-muted-foreground">إدارة الوثائق المهنية الخاصة بك.</p>
                </div>
            </div>

            <Card>
                <CardContent className="pt-6 space-y-4">
                    {mockDocuments.map((doc, index) => {
                        const config = statusConfig[doc.status];
                        const Icon = config.icon;
                        return (
                            <div key={index} className="border rounded-lg p-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <FileText className="h-5 w-5 text-muted-foreground" />
                                        <p className="font-medium">{doc.name}</p>
                                    </div>
                                    <Badge className={cn("flex items-center gap-1.5", config.badgeClass)}>
                                        <Icon className="h-3.5 w-3.5" />
                                        {doc.status}
                                    </Badge>
                                </div>
                                {doc.status === 'مرفوض' && doc.reason && (
                                    <p className="text-xs text-red-600 dark:text-red-400 mt-2 pr-8">{`السبب: ${doc.reason}`}</p>
                                )}
                            </div>
                        )
                    })}
                </CardContent>
            </Card>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                    <Button className="w-full mt-6">
                        <Upload className="ml-2 h-4 w-4" />
                        رفع مستند جديد
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>رفع مستند جديد</DialogTitle>
                        <DialogDescription>
                            اختر نوع المستند ثم قم بتحميل الملف. تأكد من أن الصورة واضحة.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleUpload}>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="doc-type" className="text-right">نوع المستند</Label>
                                <Select dir="rtl">
                                    <SelectTrigger id="doc-type" className="col-span-3">
                                        <SelectValue placeholder="اختر نوع..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="id">الهوية الشخصية</SelectItem>
                                        <SelectItem value="degree">شهادة التخرج</SelectItem>
                                        <SelectItem value="license">رخصة مزاولة المهنة</SelectItem>
                                        <SelectItem value="experience">شهادة خبرة</SelectItem>
                                        <SelectItem value="other">أخرى</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="doc-file" className="text-right">الملف</Label>
                                <Input id="doc-file" type="file" className="col-span-3" required />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button type="submit">رفع</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
}