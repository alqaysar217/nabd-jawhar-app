"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ListOrdered, Calendar, User } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/nurse", label: "الرئيسية", icon: Home },
  { href: "/nurse/orders", label: "الطلبات", icon: ListOrdered },
  { href: "/nurse/schedule", label: "الجدول", icon: Calendar },
  { href: "/nurse/profile", label: "ملفي", icon: User },
];

export function NurseBottomNav() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-background border-t md:hidden z-50">
      <div className="grid h-full grid-cols-4">
        {navItems.map((item) => {
          const isActive = (item.href === '/nurse' && pathname === item.href) || (item.href !== '/nurse' && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className="flex flex-col items-center justify-center text-center">
              <div
                className={cn(
                  "flex flex-col items-center justify-center h-full w-full p-2 transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}
              >
                <Icon className="h-6 w-6" />
                <span className="text-xs mt-1">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
