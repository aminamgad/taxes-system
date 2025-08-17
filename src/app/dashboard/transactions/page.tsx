
"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Download } from "lucide-react";

const transactions = [
    { id: "TRN001", date: "2023-11-15", type: "دفعة شركة", details: "دفع لشركة الريان", amount: 10000.00, status: "مكتمل" },
    { id: "TRN002", date: "2023-11-14", type: "دفعة عميل", details: "استلام من شركة الحلول (INV002, INV011)", amount: 3700.00, status: "مكتمل" },
    { id: "TRN003", date: "2023-11-13", type: "دفعة موزع", details: "دفع للموزع علي حسن", amount: 4300.00, status: "مكتمل" },
    { id: "TRN004", date: "2023-11-12", type: "دفعة شركة", details: "دفع جزئي لشريك رئيسي", amount: 5000.00, status: "قيد الانتظار" },
    { id: "TRN005", date: "2023-11-11", type: "تسوية فاتورة", details: "تسوية الفاتورة INV005", amount: 7200.00, status: "مكتمل" },
    { id: "TRN006", date: "2023-11-10", type: "دفعة موزع", details: "دفع للموزع فاطمة أحمد", amount: 850.00, status: "فشل" },
];


export default function TransactionsPage() {
    const getBadgeVariant = (status: string) => {
        switch (status) {
          case "مكتمل":
            return "default";
          case "فشل":
            return "destructive";
          case "قيد الانتظار":
            return "secondary";
          default:
            return "outline";
        }
      }

  return (
    <div className="space-y-6">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="font-headline text-2xl font-bold">سجل المدفوعات</h1>
                <p className="text-muted-foreground">عرض وتتبع جميع المعاملات المالية.</p>
            </div>
            <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                تصدير
            </Button>
        </div>
        <Card>
            <CardContent className="pt-6">
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>معرف العملية</TableHead>
                    <TableHead>التاريخ</TableHead>
                    <TableHead>النوع</TableHead>
                    <TableHead>التفاصيل</TableHead>
                    <TableHead>الحالة</TableHead>
                    <TableHead className="text-left">المبلغ</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {transactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                        <TableCell className="font-medium">{transaction.id}</TableCell>
                        <TableCell>{transaction.date}</TableCell>
                        <TableCell>{transaction.type}</TableCell>
                        <TableCell>{transaction.details}</TableCell>
                        <TableCell>
                            <Badge variant={getBadgeVariant(transaction.status)}>
                                {transaction.status}
                            </Badge>
                        </TableCell>
                        <TableCell className="text-left">{`ج.م ${Math.round(transaction.amount).toLocaleString('en-US')}`}</TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </CardContent>
        </Card>
    </div>
  );
}
