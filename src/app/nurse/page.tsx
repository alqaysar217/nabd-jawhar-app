"use client";

import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Clock, PackageCheck, Star, Wallet } from "lucide-react";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const mockPerformance = {
    todayEarnings: 12500,
    pendingRequests: 2,
    completedRequests: 5,
    avgRating: 4.9,
};

type NewRequest = {
    id: string;
    service: string;
    price: number;
    location: string;
    isScheduled: boolean;
};

const mockNewRequests: NewRequest[] = [
    { id: '1', service: 'إعطاء حقنة', price: 1000, location: 'المكلا، الشرج', isScheduled: false },
    { id: '2', service: 'رعاية كبار السن', price: 5000, location: 'المكلا، فوه', isScheduled: true },
];

export default function NurseDashboardPage() {
    const { user } = useAuth();
    const nurseName = user?.name.split(' ')[0] || "ممرض";
    const nurseAvatar = PlaceHolderImages.find(p => p.id === 'nurse-1');

    return (
        <div className="container mx-auto px-4 py-6 space-y-6">
            <h1 className="text-2xl font-bold">أهلاً بك مجدداً، {nurseName} 👋</h1>
            
            {/* Performance Summary */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">أرباح اليوم</CardTitle>
                        <Wallet className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold" dir="ltr">{mockPerformance.todayEarnings.toLocaleString()} ر.ي</div>
                        <p className="text-xs text-muted-foreground">+20.1% من الأمس</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">طلبات قيد الانتظار</CardTitle>
                        <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{mockPerformance.pendingRequests}</div>
                        <p className="text-xs text-muted-foreground">تحتاج إلى موافقتك</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">طلبات مكتملة</CardTitle>
                        <PackageCheck className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{mockPerformance.completedRequests}</div>
                         <p className="text-xs text-muted-foreground">خلال هذا اليوم</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">متوسط التقييم</CardTitle>
                        <Star className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{mockPerformance.avgRating}</div>
                        <p className="text-xs text-muted-foreground">بناءً على آخر 50 تقييم</p>
                    </CardContent>
                </Card>
            </div>

            {/* New Requests */}
            <div className="space-y-4">
                <h2 className="text-xl font-bold">طلبات جديدة</h2>
                {mockNewRequests.length > 0 ? (
                    <div className="space-y-4">
                    {mockNewRequests.map(request => (
                        <Card key={request.id}>
                            <CardContent className="p-4 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                     <Avatar className="hidden h-12 w-12 sm:flex border">
                                        {nurseAvatar && <AvatarImage src={nurseAvatar.imageUrl} alt="Patient" />}
                                        <AvatarFallback>P</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-semibold">{request.service}</p>
                                        <p className="text-sm text-muted-foreground">{request.location}</p>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                     <Badge variant={request.isScheduled ? "secondary" : "default"} className={cn(request.isScheduled ? "" : "bg-green-500 hover:bg-green-600")}>
                                        {request.isScheduled ? 'مجدول' : 'فوري'}
                                    </Badge>
                                    <p className="text-lg font-bold text-primary">{request.price.toLocaleString()} ر.ي</p>
                                </div>
                            </CardContent>
                            <CardContent className="p-4 pt-0">
                                <Link href={`/nurse/orders/${request.id}`} className="w-full">
                                    <Button className="w-full">
                                        <ArrowLeft className="mr-2 h-4 w-4" /> عرض التفاصيل
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    ))}
                    </div>
                ) : (
                    <Card className="text-center py-8">
                        <CardContent>
                            <p className="text-muted-foreground">لا توجد طلبات جديدة في الوقت الحالي.</p>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
