import { Facebook, Instagram, Twitter } from "lucide-react";
import { Logo } from "@/components/icons/logo";
import { navLinks } from "@/lib/data";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-4 max-w-md text-muted-foreground">
              نوصلك برعاية طبية آمنة أينما كنت. نبض جوار هي منصتك الموثوقة لخدمات التمريض المنزلي المتخصصة.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold font-headline">روابط سريعة</h3>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                    <li key={link.href}>
                    <Link href={link.href} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                        <Icon className="h-4 w-4" />
                        <span>{link.label}</span>
                    </Link>
                    </li>
                );
              })}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold font-headline">تواصل معنا</h3>
            <div className="mt-4 flex space-x-4 space-x-reverse">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter />
                <span className="sr-only">Twitter</span>
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} نبض جوار. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
