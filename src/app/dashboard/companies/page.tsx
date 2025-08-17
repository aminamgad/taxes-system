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
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Card } from "@/components/ui/card";

const companies = [
    { id: "COM01", name: "شريك رئيسي", contactPerson: "أحمد زكي", totalPaid: 550000.00, status: "نشط" },
    { id: "COM02", name: "مزود ثانوي", contactPerson: "سارة عادل", totalPaid: 120000.00, status: "نشط" },
    { id: "COM03", name: "توريد دولي", contactPerson: "جون دو", totalPaid: 1200000.00, status: "نشط" },
    { id: "COM04", name: "خدمات إقليمية", contactPerson: "هدى محمود", totalPaid: 85000.00, status: "غير نشط" },
];

export default function CompaniesPage() {
    const { toast } = useToast();
  return (
    <div className="space-y-6">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="font-headline text-2xl font-bold">الشركات</h1>
                <p className="text-muted-foreground">إدارة الشركات الشريكة وتفاصيلها.</p>
            </div>
            <Button onClick={() => toast({ title: "جاري العمل", description: "هذه الميزة قيد التطوير حاليًا." })}>
                <PlusCircle className="mr-2 h-4 w-4" />
                إضافة شركة
            </Button>
        </div>
        <Card>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>الاسم</TableHead>
                <TableHead>الشخص المسؤول</TableHead>
                <TableHead>الحالة</TableHead>
                <TableHead className="text-left">إجمالي حجم الأعمال</TableHead>
                <TableHead><span className="sr-only">الإجراءات</span></TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {companies.map((company) => (
                <TableRow key={company.id} className="border-b-0">
                    <TableCell>
                        <div className="font-medium">{company.name}</div>
                    </TableCell>
                    <TableCell>{company.contactPerson}</TableCell>
                    <TableCell>
                        <Badge variant={company.status === 'نشط' ? 'default' : 'secondary'}>{company.status}</Badge>
                    </TableCell>
                    <TableCell className="text-left">{`ج.م ${Math.round(company.totalPaid).toLocaleString('en-US')}`}</TableCell>
                    <TableCell>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">فتح القائمة</span>
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                        <DropdownMenuItem>تعديل الشركة</DropdownMenuItem>
                        <DropdownMenuItem>عرض قواعد العمولة</DropdownMenuItem>
                        <DropdownMenuItem>عرض المدفوعات</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive focus:text-destructive">إلغاء التنشيط</DropdownMenuItem>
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
