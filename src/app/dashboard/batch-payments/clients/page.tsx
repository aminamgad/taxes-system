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

const pendingInvoices = [
    { id: "INV002", client: "شركة الحلول", amount: 1500.00, date: "2023-10-24" },
    { id: "INV006", client: "عقول مبدعة", amount: 4800.00, date: "2023-10-20" },
    { id: "INV011", client: "شركة الحلول", amount: 2200.00, date: "2023-11-01" },
    { id: "INV012", client: "قادة السوق", amount: 950.00, date: "2023-11-03" },
];

export default function BatchPaymentsClientsPage() {
    const [selected, setSelected] = useState<string[]>([]);
    const { toast } = useToast();

    const handleSelectAll = (checked: boolean | "indeterminate") => {
        if (checked === true) {
            setSelected(pendingInvoices.map(p => p.id));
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

    const handleMarkAsPaid = () => {
        toast({
            title: "تم الدفع بنجاح",
            description: `تم تحديد الفواتير بمبلغ إجمالي ${Math.round(totalSelected).toLocaleString('en-US')} كمدفوعة.`
        })
        setSelected([]);
    }

    const totalSelected = pendingInvoices
        .filter(p => selected.includes(p.id))
        .reduce((sum, p) => sum + p.amount, 0);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div>
                <CardTitle className="font-headline text-2xl">دفعات مجمعة من العملاء</CardTitle>
                <CardDescription>حدد الفواتير لوضع علامة "مدفوعة" بشكل جماعي.</CardDescription>
            </div>
            <Button disabled={selected.length === 0} onClick={handleMarkAsPaid}>
                <Wallet className="mr-2 h-4 w-4" />
                وضع علامة "مدفوعة" ({selected.length})
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]">
                <Checkbox 
                    checked={selected.length === pendingInvoices.length ? true : selected.length > 0 ? 'indeterminate' : false}
                    onCheckedChange={handleSelectAll}
                />
              </TableHead>
              <TableHead>معرف الفاتورة</TableHead>
              <TableHead>العميل</TableHead>
              <TableHead>تاريخ الاستحقاق</TableHead>
              <TableHead className="text-left">المبلغ المستحق</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pendingInvoices.map((payment) => (
              <TableRow key={payment.id} data-state={selected.includes(payment.id) && "selected"}>
                <TableCell>
                  <Checkbox 
                    checked={selected.includes(payment.id)}
                    onCheckedChange={(checked) => handleSelectOne(payment.id, checked)}
                  />
                </TableCell>
                <TableCell className="font-medium">{payment.id}</TableCell>
                <TableCell>{payment.client}</TableCell>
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
