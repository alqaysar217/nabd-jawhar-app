"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { NurseBottomNav } from "@/components/nurse/layout/bottom-nav";
import { NurseHeader } from "@/components/nurse/layout/header";

export default function NurseLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user, isLoggedIn } = useAuth();
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (!isLoggedIn || user?.role !== 'nurse') {
            router.push('/login');
        } else {
            setIsLoading(false);
        }
    }, [isLoggedIn, user, router]);

    if (isLoading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <p>جار التحميل...</p>
            </div>
        );
    }
    
    return (
        <div className="flex min-h-screen flex-col bg-muted/40" suppressHydrationWarning>
            <NurseHeader />
            <main className="flex-1 pb-24">{children}</main>
            <NurseBottomNav />
        </div>
    );
}
