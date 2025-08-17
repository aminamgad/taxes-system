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
import { MoreVertical, Upload, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Card } from "@/components/ui/card";

const files = [
    { id: "F001", name: "اتفاقية_اينوفيت_الربع_الرابع.pdf", associatedInvoice: "INV001", uploadDate: "2023-10-25" },
    { id: "F002", name: "طلب_شراء_شركة_الحلول.docx", associatedInvoice: "INV002", uploadDate: "2023-10-24" },
    { id: "F003", name: "عقد_مشاريع_التكنولوجيا.pdf", associatedInvoice: "INV003", uploadDate: "2023-10-23" },
    { id: "F004", name: "إيصال_العالم_الرقمي.png", associatedInvoice: "INV004", uploadDate: "2023-10-22" },
    { id: "F005", name: "بيان_أعمال_قادة_السوق.pdf", associatedInvoice: "INV005", uploadDate: "2023-10-21" },
];

export default function FilesPage() {
    const { toast } = useToast();
  return (
    <div className="space-y-6">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="font-headline text-2xl font-bold">الملفات</h1>
                <p className="text-muted-foreground">إدارة جميع الملفات والمستندات المرفوعة.</p>
            </div>
            <Button onClick={() => toast({ title: "جاري العمل", description: "هذه الميزة قيد التطوير حاليًا." })}>
                <Upload className="mr-2 h-4 w-4" />
                رفع ملف
            </Button>
        </div>
        <Card>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>اسم الملف</TableHead>
                <TableHead>الفاتورة المرتبطة</TableHead>
                <TableHead>تاريخ الرفع</TableHead>
                <TableHead><span className="sr-only">الإجراءات</span></TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {files.map((file) => (
                <TableRow key={file.id} className="border-b-0">
                    <TableCell className="font-medium">{file.name}</TableCell>
                    <TableCell>{file.associatedInvoice}</TableCell>
                    <TableCell>{file.uploadDate}</TableCell>
                    <TableCell className="text-left">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">فتح القائمة</span>
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                            <Download className="mr-2 h-4 w-4" />
                            تنزيل الملف
                        </DropdownMenuItem>
                        <DropdownMenuItem>تغيير الربط</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive focus:text-destructive">حذف الملف</DropdownMenuItem>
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
