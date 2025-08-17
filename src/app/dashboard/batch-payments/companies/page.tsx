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

const pendingReceivables = [
    { id: "PAY015", company: "شريك رئيسي", amount: 15300.00, date: "2023-11-01" },
    { id: "PAY016", company: "مزود ثانوي", amount: 7800.00, date: "2023-11-05" },
    { id: "PAY017", company: "توريد دولي", amount: 25000.00, date: "2023-11-10" },
    { id: "PAY018", company: "شريك رئيسي", amount: 12100.00, date: "2023-11-15" },
];

export default function BatchPaymentsCompaniesPage() {
    const [selected, setSelected] = useState<string[]>([]);
    const { toast } = useToast();

    const handleSelectAll = (checked: boolean | "indeterminate") => {
        if (checked === true) {
            setSelected(pendingReceivables.map(p => p.id));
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

    const handleMarkAsReceived = () => {
        toast({
            title: "تم الاستلام بنجاح",
            description: `تم وضع علامة "مستلمة" لمبلغ ${Math.round(totalSelected).toLocaleString('en-US')} من الشركات المحددة.`
        })
        setSelected([]);
    }

    const totalSelected = pendingReceivables
        .filter(p => selected.includes(p.id))
        .reduce((sum, p) => sum + p.amount, 0);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div>
                <CardTitle className="font-headline text-2xl">دفعات مجمعة من الشركات</CardTitle>
                <CardDescription>ضع علامة على المدفوعات كـ "مستلمة" بشكل جماعي.</CardDescription>
            </div>
            <Button disabled={selected.length === 0} onClick={handleMarkAsReceived}>
                <Wallet className="mr-2 h-4 w-4" />
                وضع علامة "مستلمة" ({selected.length})
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]">
                <Checkbox 
                    checked={selected.length === pendingReceivables.length ? true : selected.length > 0 ? 'indeterminate' : false}
                    onCheckedChange={handleSelectAll}
                />
              </TableHead>
              <TableHead>معرف الدفعة</TableHead>
              <TableHead>الشركة</TableHead>
              <TableHead>التاريخ المتوقع</TableHead>
              <TableHead className="text-left">المبلغ المتوقع</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pendingReceivables.map((payment) => (
              <TableRow key={payment.id} data-state={selected.includes(payment.id) && "selected"}>
                <TableCell>
                  <Checkbox 
                    checked={selected.includes(payment.id)}
                    onCheckedChange={(checked) => handleSelectOne(payment.id, checked)}
                  />
                </TableCell>
                <TableCell className="font-medium">{payment.id}</TableCell>
                <TableCell>{payment.company}</TableCell>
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
