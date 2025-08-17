
"use client";

import { type ReactNode } from "react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarInset,
  useSidebar,
} from "@/components/ui/sidebar";
import { DashboardNav } from "@/components/dashboard-nav";
import { Button } from "@/components/ui/button";
import { LogOut, FileText, PanelRightOpen, PanelLeftOpen, Menu } from "lucide-react";
import Link from "next/link";
import { Header } from "./header";
import { cn } from "@/lib/utils";


function DashboardLayoutContent({ children }: { children: ReactNode }) {
  const { isOpen, setIsOpen, isMobile } = useSidebar();

  return (
      <div className="min-h-screen">
        <Sidebar>
            <SidebarHeader className="bg-card">
                <Link href="/dashboard" className="flex items-center gap-2">
                <FileText className="h-8 w-8 text-primary" />
                {isOpen && <h1 className="text-xl font-headline font-bold">FatturaFlex</h1>}
                </Link>
                {!isMobile && (
                  <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)} className={cn(!isOpen && "absolute left-1/2 -translate-x-1/2")}>
                    {isOpen ? <PanelLeftOpen /> : <PanelRightOpen />}
                  </Button>
                )}
            </SidebarHeader>
            <SidebarContent>
                <DashboardNav />
            </SidebarContent>
            <SidebarFooter>
                <Button variant="ghost" className={cn("w-full gap-2", isOpen ? "justify-start" : "justify-center")}>
                <LogOut className="h-4 w-4" />
                {isOpen && <span>تسجيل الخروج</span>}
                </Button>
            </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <Header />
          <main className="flex-1 p-4 sm:p-6">{children}</main>
        </SidebarInset>
      </div>
  );
}


export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </SidebarProvider>
  );
}
