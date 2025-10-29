"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import AvailabilityStatus from "@/components/nurse/availability-status";
import { Logo } from "@/components/icons/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { LayoutDashboard, ListOrdered, Calendar, User, LogOut } from "lucide-react";

export function NurseHeader() {
    const { user, logout } = useAuth();
    const nurseAvatar = PlaceHolderImages.find(p => p.id === 'nurse-2');
    const nurseName = user?.name || "ممرض";

    const NurseProfileMenu = () => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-10 w-10 rounded-full">
            <Avatar className="h-10 w-10">
              {nurseAvatar && <AvatarImage src={nurseAvatar.imageUrl} alt={nurseName} data-ai-hint={nurseAvatar.imageHint} />}
              <AvatarFallback>{nurseName.charAt(0)}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">{nurseName}</p>
              <p className="text-xs leading-none text-muted-foreground">
                {user?.email}
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
             <Link href="/nurse">
              <LayoutDashboard className="ml-2 h-4 w-4" />
              <span>لوحة التحكم</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
             <Link href="/nurse/orders">
              <ListOrdered className="ml-2 h-4 w-4" />
              <span>الطلبات</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/nurse/schedule">
              <Calendar className="ml-2 h-4 w-4" />
              <span>الجدول</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/nurse/profile">
              <User className="ml-2 h-4 w-4" />
              <span>الملف الشخصي</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={logout}>
            <LogOut className="ml-2 h-4 w-4" />
            <span>تسجيل الخروج</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
    
    return (
        <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between gap-4">
                <Logo className="hidden sm:flex" />
                <div className="flex-1 sm:flex-none sm:w-64">
                    <AvailabilityStatus />
                </div>
                <div className="flex items-center gap-2">
                    <ThemeToggle />
                    <NurseProfileMenu />
                </div>
            </div>
        </header>
    );
}
