"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ProfileOverviewPage() {
    const { user } = useAuth();
    const userAvatar = PlaceHolderImages.find(p => p.id === 'testimonial-1');
    const userName = user?.name || "المستخدم";

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <Avatar className="h-20 w-20 border">
                             {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={userName} data-ai-hint={userAvatar.imageHint} />}
                            <AvatarFallback>{userName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <h2 className="text-2xl font-bold">{userName}</h2>
                            <p className="text-muted-foreground">{user?.email}</p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">
                        مرحباً بك في ملفك الشخصي. من هنا يمكنك إدارة معلومات حسابك وتفضيلاتك.
                    </p>
                </CardContent>
            </Card>

            <Separator />
            
            <div className="grid md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>معلوماتي الشخصية</CardTitle>
                        <CardDescription>عرض وتحديث بياناتك الشخصية.</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <Link href="/profile/edit">
                            <Button variant="outline">الانتقال إلى تعديل الملف الشخصي</Button>
                       </Link>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>عناويني</CardTitle>
                        <CardDescription>إدارة عناوينك المسجلة للخدمات.</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <Link href="/profile/address">
                            <Button variant="outline">الانتقال إلى إدارة العناوين</Button>
                       </Link>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>الأمان</CardTitle>
                        <CardDescription>تغيير كلمة المرور وإدارة الأجهزة.</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <Link href="/profile/security">
                            <Button variant="outline">الانتقال إلى إعدادات الأمان</Button>
                       </Link>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>الإشعارات</CardTitle>
                        <CardDescription>التحكم في الإشعارات التي تصلك.</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <Link href="/profile/notifications">
                            <Button variant="outline">الانتقال إلى إعدادات الإشعارات</Button>
                       </Link>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
