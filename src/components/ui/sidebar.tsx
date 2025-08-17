
"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Sheet,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "./button";
import { Menu } from "lucide-react";

type SidebarContextProps = {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isMobile: boolean;
};

const SidebarContext = React.createContext<SidebarContextProps | undefined>(
  undefined
);

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = React.useState(!isMobile);

  React.useEffect(() => {
    setIsOpen(!isMobile);
  }, [isMobile]);

  return (
    <SidebarContext.Provider value={{ isOpen, setIsOpen, isMobile }}>
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider");
  }
  return context;
}

export const SidebarTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => {
  return (
      <Button
        ref={ref}
        variant="ghost"
        size="icon"
        className={cn(className)}
        {...props}
      >
        <Menu />
      </Button>
  );
});
SidebarTrigger.displayName = "SidebarTrigger";


function SidebarRoot({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const { isOpen } = useSidebar();

  return (
    <aside
      className={cn(
        "fixed right-0 top-0 z-20 flex h-screen flex-col border-l bg-background transition-all",
        isOpen ? "w-64" : "w-16",
        className
      )}
    >
      {children}
    </aside>
  );
}

export function Sidebar({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const { isMobile, isOpen, setIsOpen } = useSidebar();

  if (isMobile) {
    return (
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent side="right" className="flex w-64 flex-col p-0">
          <SheetTitle className="sr-only">القائمة الرئيسية</SheetTitle>
          {children}
        </SheetContent>
      </Sheet>
    );
  }

  return <SidebarRoot className={className}>{children}</SidebarRoot>;
}

const SidebarContentBase = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn("flex flex-1 flex-col overflow-hidden", className)}
      {...props}
    >
      <div className={cn("flex-1 overflow-y-auto overflow-x-hidden")}>
        {children}
      </div>
    </div>
  );
});
SidebarContentBase.displayName = "SidebarContentBase";

export function SidebarContent({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <SidebarContentBase className={cn(className)}>
      {children}
    </SidebarContentBase>
  );
}

export const SidebarHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { isOpen, isMobile } = useSidebar();
  return (
    <div
      ref={ref}
      className={cn(
        "flex h-16 shrink-0 items-center border-b transition-all",
        isOpen && !isMobile ? "justify-between px-4" : "justify-center",
        isMobile ? "justify-between px-4": "",
        className
      )}
      {...props}
    />
  );
});
SidebarHeader.displayName = "SidebarHeader";

export const SidebarFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { isOpen } = useSidebar();
  return (
    <div
      ref={ref}
      className={cn(
        "flex h-16 shrink-0 items-center border-t",
        isOpen ? "px-4" : "justify-center",
        className
      )}
      {...props}
    />
  );
});
SidebarFooter.displayName = "SidebarFooter";

export function SidebarInset({ children }: { children: React.ReactNode }) {
  const { isOpen, isMobile } = useSidebar();
  return (
    <div
      className={cn("transition-all", !isMobile && (isOpen ? "mr-64" : "mr-16"))}
    >
      {children}
    </div>
  );
}
