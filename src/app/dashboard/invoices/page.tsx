
"use client";

import { useState, useMemo } from "react";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreVertical, PlusCircle, Wallet, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { Checkbox } from "@/components/ui/checkbox";

const initialInvoices = [
  { id: "INV001", client: "شركة إينوفيت", distributor: "علي حسن", totalAmount: 2500.00, tax: 375, companyShare: 1875, netProfit: 1500, status: "مدفوعة", date: "2023-10-25" },
  { id: "INV002", client: "شركة الحلول", distributor: "فاطمة أحمد", totalAmount: 1500.00, tax: 225, companyShare: 1125, netProfit: 900, status: "انتظار", date: "2023-10-24" },
  { id: "INV003", client: "مشاريع التكنولوجيا", distributor: "يوسف إبراهيم", totalAmount: 3550.00, tax: 532, companyShare: 2662, netProfit: 2130, status: "مدفوعة", date: "2023-10-23" },
  { id: "INV004", client: "العالم الرقمي", distributor: "علي حسن", totalAmount: 500.00, tax: 75, companyShare: 375, netProfit: 300, status: "انتظار", date: "2023-10-22" },
  { id: "INV005", client: "قادة السوق", distributor: "فاطمة أحمد", totalAmount: 7200.00, tax: 1080, companyShare: 5400, netProfit: 4320, status: "مدفوعة", date: "2023-10-21" },
  { id: "INV006", client: "عقول مبدعة", distributor: "يوسف إبراهيم", totalAmount: 4800.00, tax: 720, companyShare: 3600, netProfit: 2880, status: "انتظار", date: "2023-10-20" },
];

export default function InvoicesPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [invoices, setInvoices] = useState(initialInvoices);
  const [selected, setSelected] = useState<string[]>([]);

  const sortedInvoices = useMemo(() => {
    return [...invoices].sort((a, b) => {
      if (a.status === 'انتظار' && b.status !== 'انتظار') return -1;
      if (a.status !== 'انتظار' && b.status === 'انتظار') return 1;
      if (a.status === 'انتظار' && b.status === 'انتظار') {
        return b.totalAmount - a.totalAmount;
      }
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  }, [invoices]);


  const getBadgeVariant = (status: string) => {
    switch (status) {
      case "مدفوعة":
        return "default";
      case "انتظار":
        return "destructive";
      default:
        return "outline";
    }
  }

  const handleActionClick = (action: string) => {
    toast({
      title: "جاري العمل",
      description: `خيار "${action}" قيد التطوير حاليًا.`,
    });
  };

  const pendingInvoices = invoices.filter(i => i.status === 'انتظار');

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

  const handlePaySelected = () => {
    const totalSelected = invoices
        .filter(p => selected.includes(p.id))
        .reduce((sum, p) => sum + p.totalAmount, 0);
    
    setInvoices(prevInvoices => 
        prevInvoices.map(invoice => 
            selected.includes(invoice.id) ? { ...invoice, status: 'مدفوعة' } : invoice
        )
    );

      toast({
          title: "تم الدفع بنجاح",
          description: `تم دفع مبلغ إجمالي ${Math.round(totalSelected).toLocaleString('en-US')} للفواتير المحددة.`
      })
      setSelected([]);
  }


  return (
    <div className="space-y-6">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="font-headline text-2xl font-bold">الفواتير</h1>
                <p className="text-muted-foreground">إدارة وتتبع جميع فواتيرك.</p>
            </div>
            <Button onClick={() => router.push('/dashboard/invoices/new')}>
                <PlusCircle className="mr-2 h-4 w-4" />
                إضافة فاتورة
            </Button>
        </div>
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle>قائمة الفواتير</CardTitle>
                        <CardDescription>عرض وتحديد الفواتير للدفع.</CardDescription>
                    </div>
                    <Button disabled={selected.length === 0} onClick={handlePaySelected}>
                        <Wallet className="mr-2 h-4 w-4" />
                        دفع المحدد ({selected.length})
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[50px]">
                            <Checkbox 
                                checked={pendingInvoices.length > 0 && selected.length === pendingInvoices.length ? true : selected.length > 0 ? 'indeterminate' : false}
                                onCheckedChange={handleSelectAll}
                                disabled={pendingInvoices.length === 0}
                            />
                        </TableHead>
                        <TableHead>الكود</TableHead>
                        <TableHead>العميل</TableHead>
                        <TableHead>الموزع</TableHead>
                        <TableHead>الإجمالي</TableHead>
                        <TableHead>الضريبة</TableHead>
                        <TableHead>الشركة</TableHead>
                        <TableHead>الربح</TableHead>
                        <TableHead>الحالة</TableHead>
                        <TableHead><span className="sr-only">الإجراءات</span></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {sortedInvoices.map((invoice) => (
                    <TableRow key={invoice.id} data-state={selected.includes(invoice.id) && "selected"}>
                        <TableCell>
                            {invoice.status === 'انتظار' ? (
                                <Checkbox 
                                    checked={selected.includes(invoice.id)}
                                    onCheckedChange={(checked) => handleSelectOne(invoice.id, checked)}
                                />
                            ) : (
                                <div className="flex items-center justify-center">
                                    <Check className="h-4 w-4 text-green-500" />
                                </div>
                            )}
                        </TableCell>
                        <TableCell className="font-medium">{invoice.id}</TableCell>
                        <TableCell>{invoice.client}</TableCell>
                        <TableCell>{invoice.distributor}</TableCell>
                        <TableCell>{`ج.م ${Math.round(invoice.totalAmount).toLocaleString('en-US')}`}</TableCell>
                        <TableCell>{`ج.م ${Math.round(invoice.tax).toLocaleString('en-US')}`}</TableCell>
                        <TableCell>{`ج.م ${Math.round(invoice.companyShare).toLocaleString('en-US')}`}</TableCell>
                        <TableCell>{`ج.م ${Math.round(invoice.netProfit).toLocaleString('en-US')}`}</TableCell>
                        <TableCell>
                        <Badge variant={getBadgeVariant(invoice.status)} className="w-20 justify-center">
                            {invoice.status}
                        </Badge>
                        </TableCell>
                        <TableCell>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">فتح القائمة</span>
                                <MoreVertical className="h-4 w-4" />
                            </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                            {invoice.status === "انتظار" && (
                              <DropdownMenuItem onClick={() => handleActionClick(`دفع الفاتورة ${invoice.id}`)}>
                                دفع الفاتورة
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem onClick={() => handleActionClick("عرض التفاصيل")}>عرض التفاصيل</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => router.push('/dashboard/invoices/new')}>تعديل الفاتورة</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleActionClick("تنزيل PDF")}>تنزيل PDF</DropdownMenuItem>
                            <DropdownMenuItem
                                className="text-destructive focus:text-destructive"
                                onClick={() => handleActionClick("حذف الفاتورة")}
                            >
                                حذف الفاتورة
                            </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </CardContent>
        </Card>
    </div>
  );
}

    