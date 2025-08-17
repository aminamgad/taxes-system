
"use client";

import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";

export function Header() {
  const router = useRouter();
  const { isMobile, setIsOpen, isOpen } = useSidebar();

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-card px-4 sm:px-6">
      <div className="flex items-center gap-2">
        {isMobile && <SidebarTrigger onClick={() => setIsOpen(!isOpen)} />}
      </div>
      <div className="flex items-center gap-2">
        <Button size="sm" onClick={() => router.push('/dashboard/invoices/new')}>
          <PlusCircle />
          <span>إضافة فاتورة</span>
        </Button>
        <Button size="sm" variant="secondary" onClick={() => router.push('/dashboard/clients/new')}>
          <PlusCircle />
          <span>إضافة عميل</span>
        </Button>
      </div>
    </header>
  );
}
