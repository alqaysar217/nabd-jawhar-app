"use client";

import React from 'react';
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, Edit, FileText, HelpCircle, LogOut, MapPin, Shield, Star } from "lucide-react";
import AvailabilityStatus from "@/components/nurse/availability-status";

const profileNavItems = [
    { href: "/nurse/profile/edit", label: "تعديل الملف الشخصي", icon: Edit },
    { href: "/nurse/profile/ratings", label: "تقييماتي", icon: Star },
    { href: "/nurse/profile/documents", label: "المستندات والوثائق", icon: FileText },
    { href: "/nurse/profile/address", label: "تعديل العنوان", icon: MapPin },
    { href: "/nurse/profile/security", label: "الأمان", icon: Shield },
    { href: "/nurse/profile/support", label: "المساعدة والدعم", icon: HelpCircle },
];


export default function NurseProfilePage() {
    const { user, logout } = useAuth();
    const userAvatar = PlaceHolderImages.find(p => p.id === 'nurse-2');
    const userName = user?.name || "ممرض";

    return (
        <div className="container mx-auto px-4 py-6 space-y-6">
            {/* Profile Header */}
            <Card className="overflow-hidden">
                <CardContent className="p-6 flex flex-col items-center text-center">
                    <Avatar className="h-24 w-24 border-4 border-background shadow-md">
                        {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={userName} />}
                        <AvatarFallback>{userName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <h2 className="text-2xl font-bold mt-4">{userName}</h2>
                    <p className="text-muted-foreground">رعاية أمراض مزمنة</p>
                    <div className="flex items-center gap-1 text-yellow-500 mt-1">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="text-foreground font-semibold">4.8</span>
                        <span className="text-muted-foreground text-xs">(95 مراجعة)</span>
                    </div>
                    <div className="mt-4 w-full max-w-xs">
                        <AvailabilityStatus />
                    </div>
                </CardContent>
            </Card>

            {/* Management Menu */}
            <div className="space-y-2">
                {profileNavItems.map((item) => (
                    <Link href={item.href} key={item.href}>
                         <Card className="hover:bg-muted/50 transition-colors">
                            <CardContent className="p-4 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <item.icon className="h-5 w-5 text-muted-foreground" />
                                    <span className="font-medium">{item.label}</span>
                                </div>
                                <ChevronLeft className="h-5 w-5 text-muted-foreground" />
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>

            {/* Logout Button */}
            <div>
                 <Card className="hover:bg-destructive/10 transition-colors border-destructive/20">
                    <CardContent className="p-0">
                         <button onClick={logout} className="w-full p-4 flex items-center text-destructive">
                            <LogOut className="ml-4 h-5 w-5" />
                            <span className="font-medium">تسجيل الخروج</span>
                         </button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
