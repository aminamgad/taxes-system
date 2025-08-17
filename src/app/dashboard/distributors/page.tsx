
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
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

const distributors = [
    { id: "D001", name: "علي حسن", email: "ali.hassan@example.com", totalCommission: 12500.00, status: "نشط" },
    { id: "D002", name: "فاطمة أحمد", email: "fatima.ahmed@example.com", totalCommission: 8750.00, status: "نشط" },
    { id: "D003", name: "يوسف إبراهيم", email: "youssef.i@example.com", totalCommission: 21200.00, status: "نشط" },
    { id: "D004", name: "منى عادل", email: "mona.adel@example.com", totalCommission: 5100.00, status: "غير نشط" },
];

export default function DistributorsPage() {
    const router = useRouter();
    const { toast } = useToast();
  return (
    <div className="space-y-6">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="font-headline text-2xl font-bold">الموزعين</h1>
                <p className="text-muted-foreground">إدارة شبكة الموزعين الخاصة بك.</p>
            </div>
            <Button onClick={() => router.push('/dashboard/distributors/new')}>
                <PlusCircle className="mr-2 h-4 w-4" />
                إضافة موزع
            </Button>
        </div>
        <Card>
            <Table>
            <TableHeader>
                <TableRow>
                    <TableHead className="w-[50px] text-right"><span className="sr-only">الإجراءات</span></TableHead>
                    <TableHead>الاسم</TableHead>
                    <TableHead className="text-center">الحالة</TableHead>
                    <TableHead className="text-left">إجمالي العمولة</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {distributors.map((distributor) => (
                <TableRow key={distributor.id} className="border-b-0">
                    <TableCell>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">فتح القائمة</span>
                                <MoreVertical className="h-4 w-4" />
                            </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => router.push('/dashboard/distributors/new')}>تعديل الموزع</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => toast({ title: "جاري العمل", description: "هذه الميزة قيد التطوير حاليًا." })}>عرض الأداء</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => router.push('/dashboard/permissions')}>إدارة الأذونات</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => toast({ title: "جاري العمل", description: "هذه الميزة قيد التطوير حاليًا." })}>إلغاء تنشيط</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </TableCell>
                    <TableCell>
                        <div className="font-medium">{distributor.name}</div>
                        <div className="text-sm text-muted-foreground text-right">{distributor.email}</div>
                    </TableCell>
                    <TableCell className="text-center">
                        <Badge variant={distributor.status === 'نشط' ? 'default' : 'secondary'}>{distributor.status}</Badge>
                    </TableCell>
                    <TableCell className="text-left">{`ج.م ${Math.round(distributor.totalCommission).toLocaleString('en-US')}`}</TableCell>
                </TableRow>
                ))}
            </TableBody>
            </Table>
        </Card>
    </div>
  );
}
