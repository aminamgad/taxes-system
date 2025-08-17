"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Wallet } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const pendingPayments = [
    { id: "INV007", distributor: "علي حسن", amount: 1200.00, date: "2023-10-19" },
    { id: "INV008", distributor: "فاطمة أحمد", amount: 850.00, date: "2023-10-18" },
    { id: "INV009", distributor: "علي حسن", amount: 3100.00, date: "2023-10-17" },
    { id: "INV010", distributor: "يوسف إبراهيم", amount: 5500.00, date: "2023-10-16" },
];

export default function BatchPaymentsDistributorsPage() {
    const [selected, setSelected] = useState<string[]>([]);
    const { toast } = useToast();

    const handleSelectAll = (checked: boolean | "indeterminate") => {
        if (checked === true) {
            setSelected(pendingPayments.map(p => p.id));
        } else {
            setSelected([]);
        }
    }

    const handleSelectOne = (id: string, checked: boolean | "indeterminate") => {
        if (checked === true) {
            setSelected(prev => [...prev, id]);
        } else {
            setSelected(prev => prev.filter(i => i !== id));
        }
    }

    const handlePaySelected = () => {
        toast({
            title: "تم الدفع بنجاح",
            description: `تم دفع مبلغ ${Math.round(totalSelected).toLocaleString('en-US')} للموزعين المحددين.`
        })
        setSelected([]);
    }

    const totalSelected = pendingPayments
        .filter(p => selected.includes(p.id))
        .reduce((sum, p) => sum + p.amount, 0);


  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div>
                <CardTitle className="font-headline text-2xl">دفعات مجمعة للموزعين</CardTitle>
                <CardDescription>اختر الفواتير لمعالجة المدفوعات بشكل جماعي.</CardDescription>
            </div>
            <Button disabled={selected.length === 0} onClick={handlePaySelected}>
                <Wallet className="mr-2 h-4 w-4" />
                ادفع المحدد ({selected.length})
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]">
                <Checkbox 
                    checked={selected.length === pendingPayments.length ? true : selected.length > 0 ? 'indeterminate' : false}
                    onCheckedChange={handleSelectAll}
                />
              </TableHead>
              <TableHead>معرف الفاتورة</TableHead>
              <TableHead>الموزع</TableHead>
              <TableHead>تاريخ الاستحقاق</TableHead>
              <TableHead className="text-left">المبلغ المستحق</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pendingPayments.map((payment) => (
              <TableRow key={payment.id} data-state={selected.includes(payment.id) && "selected"}>
                <TableCell>
                  <Checkbox 
                    checked={selected.includes(payment.id)}
                    onCheckedChange={(checked) => handleSelectOne(payment.id, checked)}
                  />
                </TableCell>
                <TableCell className="font-medium">{payment.id}</TableCell>
                <TableCell>{payment.distributor}</TableCell>
                <TableCell>{payment.date}</TableCell>
                <TableCell className="text-left">{`ج.م ${Math.round(payment.amount).toLocaleString('en-US')}`}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="mt-4 flex justify-end items-center gap-4 text-lg font-bold">
            <span>المجموع المحدد:</span>
            <span className="text-primary">{`ج.م ${Math.round(totalSelected).toLocaleString('en-US')}`}</span>
        </div>
      </CardContent>
    </Card>
  );
}
