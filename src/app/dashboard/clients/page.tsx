"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreVertical, PlusCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";

const clients = [
    { id: "C001", name: "شركة إينوفيت", email: "contact@innovate.com", phone: "01234567890", joinDate: "2023-01-15" },
    { id: "C002", name: "شركة الحلول", email: "info@solutions.co", phone: "01123456789", joinDate: "2023-02-20" },
    { id: "C003", name: "مشاريع التكنولوجيا", email: "hello@techventures.dev", phone: "01098765432", joinDate: "2023-03-10" },
    { id: "C004", name: "العالم الرقمي", email: "support@digitalworld.net", phone: "01555555555", joinDate: "2023-04-05" },
    { id: "C005", name: "قادة السوق", email: "sales@marketleaders.com", phone: "01212121212", joinDate: "2023-05-25" },
];

export default function ClientsPage() {
    const router = useRouter();
  return (
    <div className="space-y-6">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="font-headline text-2xl font-bold">العملاء</h1>
                <p className="text-muted-foreground">عرض وإدارة قائمة العملاء الخاصة بك.</p>
            </div>
            <Button onClick={() => router.push('/dashboard/clients/new')}>
                <PlusCircle className="mr-2 h-4 w-4" />
                إضافة عميل
            </Button>
        </div>
        <Card>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>الاسم</TableHead>
                <TableHead>الهاتف</TableHead>
                <TableHead>تاريخ الانضمام</TableHead>
                <TableHead className="text-left">الإجراءات</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {clients.map((client) => (
                <TableRow key={client.id} className="border-b-0">
                    <TableCell>
                        <div className="font-medium">{client.name}</div>
                        <div className="text-sm text-muted-foreground text-right">{client.email}</div>
                    </TableCell>
                    <TableCell>{client.phone}</TableCell>
                    <TableCell>{client.joinDate}</TableCell>
                    <TableCell className="text-left">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">فتح القائمة</span>
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                        <DropdownMenuItem>تعديل العميل</DropdownMenuItem>
                        <DropdownMenuItem>عرض الفواتير</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive focus:text-destructive">إلغاء تنشيط العميل</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
            </Table>
        </Card>
    </div>
  );
}
