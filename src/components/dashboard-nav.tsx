
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Users,
  Building,
  Briefcase,
  Layers,
  LineChart,
  Wallet,
  Folder,
  ShieldCheck,
  History,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useSidebar } from "@/components/ui/sidebar";


const navItems = [
  { href: "/dashboard", label: "لوحة التحكم", icon: LayoutDashboard },
  { href: "/dashboard/invoices", label: "الفواتير", icon: FileText },
  { href: "/dashboard/clients", label: "العملاء", icon: Users },
  { href: "/dashboard/distributors", label: "الموزعين", icon: Briefcase },
  { href: "/dashboard/companies", label: "الشركات", icon: Building },
  { href: "/dashboard/commission-slices", label: "شرائح ونسب", icon: Layers },
  { href: "/dashboard/files", label: "الملفات", icon: Folder },
  { href: "/dashboard/transactions", label: "المدفوعات", icon: History },
  { href: "/dashboard/permissions", label: "الصلاحيات", icon: ShieldCheck },
  { href: "/dashboard/reports", label: "التقارير", icon: LineChart },
];

const batchPayments = [
    { href: "/dashboard/batch-payments/clients", label: "من العملاء" },
    { href: "/dashboard/batch-payments/distributors", label: "إلى الموزعين" },
    { href: "/dashboard/batch-payments/companies", label: "من الشركات" },
]

export function DashboardNav() {
  const pathname = usePathname();
  const { isOpen, isMobile, setIsOpen } = useSidebar();

  const handleLinkClick = () => {
    if (isMobile) {
      setIsOpen(false);
    }
  };

  return (
    <nav className="grid items-start gap-1 text-sm font-medium px-2 pt-4">
      {navItems.map(({ href, label, icon: Icon }) => (
        <Link
          key={label}
          href={href}
          onClick={handleLinkClick}
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted",
            pathname === href && "bg-secondary text-primary"
          )}
        >
          <Icon className="h-5 w-5" />
          <span className={cn(!isOpen && "hidden")}>{label}</span>
        </Link>
      ))}
      <Accordion type="single" collapsible className="w-full" disabled={!isOpen} defaultValue={batchPayments.some(p => pathname.startsWith(p.href)) ? "batch-payments" : undefined}>
        <AccordionItem value="batch-payments" className="border-none">
          <AccordionTrigger 
             className={cn("flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:no-underline hover:bg-muted",
                batchPayments.some(p => p.href === pathname) && "bg-secondary text-primary"
             )}
          >
             <div className="flex items-center gap-3">
                <Wallet className="h-5 w-5" />
                <span className={cn(!isOpen && "hidden")}>دفعات مجمعة</span>
             </div>
          </AccordionTrigger>
          <AccordionContent className={cn("pr-6", !isOpen && "hidden")}>
             {batchPayments.map(({ href, label }) => (
                <Link
                key={label}
                href={href}
                onClick={handleLinkClick}
                className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted",
                    pathname === href && "bg-secondary text-primary"
                )}
                >
                {label}
                </Link>
             ))}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </nav>
  );
}
