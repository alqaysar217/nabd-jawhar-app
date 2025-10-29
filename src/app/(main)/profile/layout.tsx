"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    User,
    MapPin,
    Shield,
    Bell,
    Settings,
    LogOut,
} from "lucide-react";
import * as React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const profileNavItems = [
    { href: "/profile/edit", label: "تعديل الملف الشخصي", icon: User },
    { href: "/profile/address", label: "إدارة العناوين", icon: MapPin },
    { href: "/profile/security", label: "الأمان", icon: Shield },
    { href: "/profile/notifications", label: "الإشعارات", icon: Bell },
    { href: "/profile/settings", label: "الإعدادات العامة", icon: Settings },
];

function ProfileSidebar() {
    const pathname = usePathname();
    const { logout } = useAuth();

    return (
        <aside className="w-full md:w-64 flex-shrink-0">
            <div className="flex flex-col gap-2">
                {profileNavItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link key={item.href} href={item.href}>
                            <Button
                                variant={isActive ? "secondary" : "ghost"}
                                className="w-full justify-start"
                            >
                                <item.icon className="ml-2 h-4 w-4" />
                                {item.label}
                            </Button>
                        </Link>
                    );
                })}
                <Button
                    variant="ghost"
                    className="w-full justify-start text-destructive hover:text-destructive"
                    onClick={logout}
                >
                    <LogOut className="ml-2 h-4 w-4" />
                    تسجيل الخروج
                </Button>
            </div>
        </aside>
    );
}


export default function ProfileLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="container mx-auto px-4 py-12 md:py-20">
             <div className="text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tight md:text-5xl">الملف الشخصي</h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                    إدارة معلومات حسابك وتفضيلاتك.
                </p>
            </div>
            <div className="flex flex-col md:flex-row gap-12">
                <ProfileSidebar />
                <main className="flex-1">
                    {children}
                </main>
            </div>
        </div>
    );
}
