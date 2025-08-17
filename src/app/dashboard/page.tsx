
"use client";

import { useState } from "react";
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
import { Badge } from "@/components/ui/badge";
import { DollarSign, Users, TrendingUp, MoreVertical, Building, User, CheckCircle, Wallet, X, FileText, Landmark, PieChart, MessageSquare, Phone } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogClose,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";
import { useRouter } from "next/navigation";
import { Checkbox } from "@/components/ui/checkbox";


// --- Mock Data ---
const initialAllInvoices = [
    { id: "INV001", client: "شركة إينوفيت", distributor: "علي حسن", totalAmount: 3000.00, status: "مدفوعة", date: "2023-10-25", tax: 450, distributorCommission: 300, companyShare: 2250, netProfit: 1800 },
    { id: "INV002", client: "شركة الحلول", distributor: "فاطمة أحمد", totalAmount: 1500.00, status: "انتظار", date: "2023-10-24", tax: 225, distributorCommission: 150, companyShare: 1125, netProfit: 900, phone: "01123456789" },
    { id: "INV003", client: "مشاريع التكنولوجيا", distributor: "يوسف إبراهيم", totalAmount: 3550.00, status: "مدفوعة", date: "2023-10-23", tax: 532.5, distributorCommission: 355, companyShare: 2662.5, netProfit: 2130 },
    { id: "INV004", client: "العالم الرقمي", distributor: "علي حسن", totalAmount: 500.00, status: "انتظار", date: "2023-10-22", tax: 75, distributorCommission: 50, companyShare: 375, netProfit: 300, phone: "01555555555" },
    { id: "INV005", client: "قادة السوق", distributor: "فاطمة أحمد", totalAmount: 7200.00, status: "مدفوعة", date: "2023-10-21", tax: 1080, distributorCommission: 720, companyShare: 5400, netProfit: 4320 },
    { id: "INV006", client: "عقول مبدعة", distributor: "يوسف إبراهيم", totalAmount: 4800.00, status: "انتظار", date: "2023-10-20", tax: 720, distributorCommission: 480, companyShare: 3600, netProfit: 2880, phone: "01010101010" },
    { id: "INV011", client: "شركة الحلول", amount: 2200.00, status: "انتظار", date: "2023-11-01", tax: 330, distributorCommission: 220, companyShare: 1650, netProfit: 1320, totalAmount: 2200.00, distributor: "فاطمة أحمد", phone: "01123456789"},
];

const pendingCompanyPaymentsRaw = [
    { id: "PAY015", company: "شريك رئيسي", amount: 15300.00, date: "2023-11-01" },
    { id: "PAY016", company: "مزود ثانوي", amount: 7800.00, date: "2023-11-05" },
    { id: "PAY017", company: "توريد دولي", amount: 25000.00, date: "2023-11-10" },
    { id: "PAY018", company: "شريك رئيسي", amount: 12100.00, date: "2023-11-15" },
];

const clientBatchPayments = initialAllInvoices
    .filter(invoice => invoice.status === 'انتظار')
    .reduce((acc, invoice) => {
        let client = acc.find(c => c.name === invoice.client);
        if (!client) {
            client = { 
                name: invoice.client, 
                phone: invoice.phone,
                invoiceCount: 0, 
                totalAmount: 0,
                totalTax: 0,
                totalProfit: 0,
                distributors: new Set(),
                invoiceIds: []
            };
            acc.push(client);
        }
        client.invoiceCount++;
        client.totalAmount += invoice.totalAmount;
        client.totalTax += invoice.tax;
        client.totalProfit += invoice.netProfit;
        client.distributors.add(invoice.distributor);
        client.invoiceIds.push(invoice.id);
        return acc;
    }, [] as any[]).map(c => ({...c, distributors: Array.from(c.distributors)}));

const companyBatchPayments = pendingCompanyPaymentsRaw.reduce((acc, payment) => {
    let company = acc.find(c => c.name === payment.company);
    if (!company) {
        company = { 
            name: payment.company, 
            invoiceCount: 0, 
            totalAmount: 0,
            paymentIds: []
        };
        acc.push(company);
    }
    company.invoiceCount++;
    company.totalAmount += payment.amount;
    company.paymentIds.push(payment.id);
    return acc;
}, [] as any[]);

const distributorBatchPayments = initialAllInvoices
    .filter(invoice => invoice.status === 'انتظار')
    .reduce((acc, invoice) => {
        let distributor = acc.find(d => d.name === invoice.distributor);
        if (!distributor) {
            distributor = { 
                name: invoice.distributor, 
                invoiceCount: 0, 
                totalCommission: 0,
                invoiceIds: []
            };
            acc.push(distributor);
        }
        distributor.invoiceCount++;
        distributor.totalCommission += invoice.distributorCommission;
        distributor.invoiceIds.push(invoice.id);
        return acc;
    }, [] as any[]);


export default function DashboardPage() {
    const [allInvoices, setAllInvoices] = useState(initialAllInvoices);
    const [clientPayments, setClientPayments] = useState(clientBatchPayments);
    const [companyPayments, setCompanyPayments] = useState(companyBatchPayments);
    const [distributorPayments, setDistributorPayments] = useState(distributorBatchPayments);

    const [selectedClient, setSelectedClient] = useState<any>(null);
    const [selectedCompany, setSelectedCompany] = useState<any>(null);
    const [selectedDistributor, setSelectedDistributor] = useState<any>(null);

    const { toast } = useToast();
    const router = useRouter();

    // --- Calculations ---
    const invoiceCount = allInvoices.length;
    const totalRevenue = allInvoices.reduce((sum, invoice) => sum + invoice.totalAmount, 0);
    const totalTax = allInvoices.reduce((sum, invoice) => sum + (invoice.tax || 0), 0);
    const totalCompanyShare = allInvoices.reduce((sum, invoice) => sum + invoice.companyShare, 0);

    const totalNetProfit = allInvoices.reduce((sum, invoice) => sum + invoice.netProfit, 0);
    const paidNetProfit = allInvoices
        .filter(invoice => invoice.status === 'مدفوعة')
        .reduce((sum, invoice) => sum + invoice.netProfit, 0);
    const remainingNetProfit = totalNetProfit - paidNetProfit;

    const handleWhatsAppClick = (client: any) => {
        const message = `مرحباً ${client.name}, نود تذكيركم بوجود مبلغ مستحق قدره ${Math.round(client.totalAmount).toLocaleString('en-US')} جنيه. برجاء السداد في أقرب وقت.`;
        const whatsappUrl = `https://wa.me/${client.phone}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };
    
    const handlePayClient = (clientNameToPay: string) => {
        const clientToPay = clientPayments.find(c => c.name === clientNameToPay);
        if (!clientToPay) return;

        setAllInvoices(prevInvoices => 
            prevInvoices.map(invoice => 
                clientToPay.invoiceIds.includes(invoice.id) ? { ...invoice, status: 'مدفوعة' } : invoice
            )
        );

        setClientPayments(prevPayments => prevPayments.filter(c => c.name !== clientNameToPay));
        
        toast({
            title: "تم الدفع بنجاح",
            description: `تم سداد مديونية العميل ${clientNameToPay} بمبلغ ${Math.round(clientToPay.totalAmount).toLocaleString('en-US')} جنيه.`
        });
        setSelectedClient(null);
    };

    const handlePayCompany = (companyNameToPay: string) => {
        const companyToPay = companyPayments.find(c => c.name === companyNameToPay);
        if(!companyToPay) return;

        setCompanyPayments(prev => prev.filter(c => c.name !== companyNameToPay));
        toast({
            title: "تم الدفع بنجاح",
            description: `تم دفع مبلغ ${Math.round(companyToPay.totalAmount).toLocaleString('en-US')} جنيه للشركة ${companyNameToPay}.`
        });
        setSelectedCompany(null);
    }

    const handlePayDistributor = (distributorNameToPay: string) => {
        const distributorToPay = distributorPayments.find(d => d.name === distributorNameToPay);
        if (!distributorToPay) return;

        // This logic needs to update the status of invoices associated with the distributor payment.
        // For now, we'll simulate it by removing the distributor from the payment list.
        // A more robust solution would involve updating the main invoice state.
        setAllInvoices(prevInvoices =>
            prevInvoices.map(invoice =>
                distributorToPay.invoiceIds.includes(invoice.id) ? { ...invoice, status: 'مدفوعة' } : invoice
            )
        );

        setDistributorPayments(prevPayments => prevPayments.filter(d => d.name !== distributorNameToPay));

        toast({
            title: "تم الدفع بنجاح",
            description: `تم دفع عمولة الموزع ${distributorNameToPay} بمبلغ ${Math.round(distributorToPay.totalCommission).toLocaleString('en-US')} جنيه.`
        });
        setSelectedDistributor(null);
    };
    

  return (
    <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
            <h1 className="font-headline text-3xl font-bold">لوحة التحكم</h1>
            <div className="flex flex-wrap items-center gap-4">
                <Select dir="rtl">
                    <SelectTrigger className="flex-1 min-w-[150px]"><SelectValue placeholder="اختر الموزع" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">كل الموزعين</SelectItem>
                        <SelectItem value="ali-hassan">علي حسن</SelectItem>
                        <SelectItem value="fatima-ahmed">فاطمة أحمد</SelectItem>
                        <SelectItem value="youssef-ibrahim">يوسف إبراهيم</SelectItem>
                    </SelectContent>
                </Select>
                 <Select dir="rtl">
                    <SelectTrigger className="flex-1 min-w-[150px]"><SelectValue placeholder="اختر العميل" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">كل العملاء</SelectItem>
                        <SelectItem value="C001">شركة إينوفيت</SelectItem>
                        <SelectItem value="C002">شركة الحلول</SelectItem>
                        <SelectItem value="C003">مشاريع التكنولوجيا</SelectItem>
                    </SelectContent>
                </Select>
                <Select dir="rtl">
                    <SelectTrigger className="flex-1 min-w-[150px]"><SelectValue placeholder="حالة الدفع" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">الكل</SelectItem>
                        <SelectItem value="paid">مدفوع</SelectItem>
                        <SelectItem value="unpaid">انتظار</SelectItem>
                    </SelectContent>
                </Select>
                <Select dir="rtl">
                    <SelectTrigger className="flex-1 min-w-[150px]"><SelectValue placeholder="الفترة الزمنية" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="current-month">الشهر الحالي</SelectItem>
                        <SelectItem value="previous-month">الشهر السابق</SelectItem>
                        <SelectItem value="older">أقدم</SelectItem>
                    </SelectContent>
                </Select>
                <Button className="flex-1 min-w-[150px]">تطبيق الفلتر</Button>
            </div>
        </div>
      
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="col-span-1">
            <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium">الفواتير</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                    <span className="text-muted-foreground text-sm">عدد الفواتير</span>
                    <span className="font-bold text-lg">{invoiceCount}</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                    <span className="text-muted-foreground text-sm">اجمالي الفواتير</span>
                    <span className="font-bold text-lg text-primary">{`ج.م ${Math.round(totalRevenue).toLocaleString('en-US')}`}</span>
                </div>
            </CardContent>
        </Card>
        <Card className="col-span-1">
            <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium">الماليات</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                    <span className="text-muted-foreground text-sm">اجمالي الضريبة</span>
                    <span className="font-bold text-lg">{`ج.م ${Math.round(totalTax).toLocaleString('en-US')}`}</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                    <span className="text-muted-foreground text-sm">حصة الشركة</span>
                    <span className="font-bold text-lg">{`ج.م ${Math.round(totalCompanyShare).toLocaleString('en-US')}`}</span>
                </div>
            </CardContent>
        </Card>
         <Card className="col-span-2 lg:col-span-1">
            <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium">صافي الربح</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                    <span className="text-muted-foreground text-sm">الإجمالي</span>
                    <span className="font-bold text-lg text-primary">{`ج.م ${Math.round(totalNetProfit).toLocaleString('en-US')}`}</span>
                </div>
                <Separator />
                <div className="flex flex-col gap-2">
                    <div className="flex items-baseline justify-between gap-4">
                        <span className="text-muted-foreground text-xs">المدفوع</span>
                        <span className="font-medium text-sm">{`ج.م ${Math.round(paidNetProfit).toLocaleString('en-US')}`}</span>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                        <span className="text-muted-foreground text-xs">المتبقي</span>
                        <span className="font-medium text-sm">{`ج.م ${Math.round(remainingNetProfit).toLocaleString('en-US')}`}</span>
                    </div>
                </div>
            </CardContent>
          </Card>
      </div>
      
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Dialog open={!!selectedCompany} onOpenChange={(isOpen) => !isOpen && setSelectedCompany(null)}>
            <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Building className="h-6 w-6 text-primary" />
                    <CardTitle>دفع جماعي للشركات</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="min-h-[108px]">
                {companyPayments.length > 0 ? (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>الشركة</TableHead>
                                <TableHead>المبلغ</TableHead>
                                <TableHead className="text-left">الإجراء</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {companyPayments.map(company => (
                                <TableRow key={company.name}>
                                    <TableCell className="font-medium">{company.name}</TableCell>
                                    <TableCell>{`ج.م ${Math.round(company.totalAmount).toLocaleString('en-US')}`}</TableCell>
                                    <TableCell className="text-left">
                                        <DialogTrigger asChild>
                                            <Button size="sm" onClick={() => setSelectedCompany(company)}>
                                                <Wallet className="w-4 h-4 ml-1" />
                                                دفع
                                            </Button>
                                        </DialogTrigger>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                ) : (
                    <div className="flex items-center justify-center h-full text-center text-muted-foreground">
                        <div>
                             <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-2" />
                            <p className="font-medium">لا توجد دفعات مستحقة للشركاء</p>
                        </div>
                    </div>
                )}
            </CardContent>
            </Card>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>تأكيد دفع مستحقات الشركة</DialogTitle>
                    <DialogDescription>
                        هل أنت متأكد أنك تريد دفع مبلغ
                        <span className="font-bold text-primary"> {`ج.م ${Math.round(selectedCompany?.totalAmount || 0).toLocaleString('en-US')}`}</span>
                        <span className="font-bold text-foreground"> لشركة {selectedCompany?.name}</span>؟
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">إلغاء</Button>
                    </DialogClose>
                    <Button onClick={() => handlePayCompany(selectedCompany.name)}>
                        <CheckCircle className="w-4 h-4 ml-2" />
                        تأكيد الدفع
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
        <Dialog open={!!selectedDistributor} onOpenChange={(isOpen) => !isOpen && setSelectedDistributor(null)}>
            <Card className="bg-blue-50 dark:bg-blue-900/20">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <User className="h-6 w-6 text-primary" />
                    <CardTitle>دفع جماعي للموزعين</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="min-h-[108px]">
                {distributorPayments.length > 0 ? (
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>الموزع</TableHead>
                                <TableHead>العمولة</TableHead>
                                <TableHead className="text-left">الإجراء</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {distributorPayments.map(distributor => (
                                <TableRow key={distributor.name}>
                                    <TableCell className="font-medium">{distributor.name}</TableCell>
                                    <TableCell>{`ج.م ${Math.round(distributor.totalCommission).toLocaleString('en-US')}`}</TableCell>
                                    <TableCell className="text-left">
                                        <DialogTrigger asChild>
                                            <Button size="sm" onClick={() => setSelectedDistributor(distributor)}>
                                                <Wallet className="w-4 h-4 ml-1" />
                                                دفع
                                            </Button>
                                        </DialogTrigger>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                ) : (
                    <div className="flex items-center justify-center h-full text-center text-muted-foreground">
                        <div>
                            <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-2" />
                            <p className="font-medium">جميع الموزعين مدفوع لهم</p>
                        </div>
                    </div>
                )}
            </CardContent>
            </Card>
             <DialogContent>
                <DialogHeader>
                    <DialogTitle>تأكيد دفع عمولة الموزع</DialogTitle>
                    <DialogDescription>
                        هل أنت متأكد أنك تريد دفع مبلغ
                        <span className="font-bold text-primary"> {`ج.م ${Math.round(selectedDistributor?.totalCommission || 0).toLocaleString('en-US')}`}</span>
                        <span className="font-bold text-foreground"> للموزع {selectedDistributor?.name}</span>؟
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">إلغاء</Button>
                    </DialogClose>
                    <Button onClick={() => handlePayDistributor(selectedDistributor.name)}>
                        <CheckCircle className="w-4 h-4 ml-2" />
                        تأكيد الدفع
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
      </div>

       <Dialog open={!!selectedClient} onOpenChange={(isOpen) => !isOpen && setSelectedClient(null)}>
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>مديونيه العملاء</CardTitle>
                <CardDescription>
                    نظرة مجمعة على الفواتير المستحقة لكل عميل.
                </CardDescription>
            </CardHeader>
            <CardContent>
               {clientPayments.length > 0 ? (
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>العميل</TableHead>
                            <TableHead>عدد الفواتير</TableHead>
                            <TableHead>الموزعين</TableHead>
                            <TableHead>إجمالي الضريبة</TableHead>
                            <TableHead>إجمالي الربح</TableHead>
                            <TableHead>الإجمالي المستحق</TableHead>
                            <TableHead className="text-left">الإجراء</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {clientPayments.map((client) => (
                            <TableRow key={client.name}>
                                <TableCell className="font-medium">{client.name}</TableCell>
                                <TableCell>{client.invoiceCount}</TableCell>
                                <TableCell>{client.distributors.join(', ')}</TableCell>
                                <TableCell>{`ج.م ${Math.round(client.totalTax).toLocaleString('en-US')}`}</TableCell>
                                <TableCell>{`ج.م ${Math.round(client.totalProfit).toLocaleString('en-US')}`}</TableCell>
                                <TableCell className="font-bold text-primary">{`ج.م ${Math.round(client.totalAmount).toLocaleString('en-US')}`}</TableCell>
                                <TableCell className="text-left">
                                    <div className="flex gap-2 justify-end">
                                        <Button variant="outline" size="sm" onClick={() => handleWhatsAppClick(client)}>
                                            <MessageSquare className="w-4 h-4 ml-1" />
                                            واتساب
                                        </Button>
                                        <DialogTrigger asChild>
                                            <Button size="sm" onClick={() => setSelectedClient(client)}>
                                                <Wallet className="w-4 h-4 ml-1" />
                                                دفع
                                            </Button>
                                        </DialogTrigger>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
               ) : (
                <div className="flex items-center justify-center h-full min-h-[108px] text-center text-muted-foreground">
                    <div>
                        <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-2" />
                        <p className="font-medium">لا توجد مديونيات على العملاء</p>
                    </div>
                </div>
               )}
            </CardContent>
        </Card>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>تأكيد دفع مديونية</DialogTitle>
                <DialogDescription>
                    هل أنت متأكد من أنك تريد تسجيل دفع كامل مديونية العميل 
                    <span className="font-bold text-foreground"> {selectedClient?.name} </span>
                        بمبلغ إجمالي قدره
                    <span className="font-bold text-primary"> {`ج.م ${Math.round(selectedClient?.totalAmount || 0).toLocaleString('en-US')}`}</span>؟
                        سيتم تحديث كل الفواتير المرتبطة كـ "مدفوعة".
                </DialogDescription>
            </DialogHeader>
            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline">إلغاء</Button>
                </DialogClose>
                <Button onClick={() => handlePayClient(selectedClient.name)}>
                    <CheckCircle className="w-4 h-4 ml-2" />
                    تأكيد الدفع
                </Button>
            </DialogFooter>
        </DialogContent>
    </Dialog>
    </div>
  );
}
