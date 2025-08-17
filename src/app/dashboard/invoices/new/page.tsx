
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, X, Plus, Percent } from "lucide-react";
import { DatePicker } from "@/components/date-picker";
import { Separator } from "@/components/ui/separator";

export default function NewInvoicePage() {
  const router = useRouter();

  // --- State Management ---
  const [totalAmount, setTotalAmount] = useState(0);
  const [discount, setDiscount] = useState(0);

  const [taxRate, setTaxRate] = useState(15); // Example: 15%
  const [distributorRate, setDistributorRate] = useState(10); // Example: 10%
  const [companyRate, setCompanyRate] = useState(75); // Example: 75%

  // --- Calculated Values ---
  const initialTaxValue = (totalAmount * taxRate) / 100;
  const initialDistributorValue = (totalAmount * distributorRate) / 100;
  const initialCompanyValue = (totalAmount * companyRate) / 100;

  const totalRate = taxRate + distributorRate + companyRate;

  const taxDiscount = totalRate > 0 ? (discount * taxRate) / totalRate : 0;
  const distributorDiscount = totalRate > 0 ? (discount * distributorRate) / totalRate : 0;
  const companyDiscount = totalRate > 0 ? (discount * companyRate) / totalRate : 0;

  const finalTaxValue = initialTaxValue - taxDiscount;
  const finalDistributorValue = initialDistributorValue - distributorDiscount;
  const finalCompanyValue = initialCompanyValue - companyDiscount;

  const finalAmount = totalAmount - discount;

  // --- Handlers ---
  const handleTotalAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTotalAmount(Number(e.target.value) || 0);
  };
  const handleDiscountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDiscount(Number(e.target.value) || 0);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-bold">إصدار فاتورة جديدة</h1>
        <Button variant="outline" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          الرجوع إلى الفواتير
        </Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>بيانات الفاتورة</CardTitle>
                    <CardDescription>أدخل البيانات الأساسية للفاتورة والحسابات.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                    {/* Basic Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="invoice-number">رقم الفاتورة*</Label>
                            <Input id="invoice-number" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="date">تاريخ الفاتورة*</Label>
                            <DatePicker />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="client">العميل*</Label>
                            <div className="flex items-center">
                                <Button variant="outline" size="icon" aria-label="إضافة عميل جديد" className="rounded-r-md rounded-l-none border-r-0">
                                    <Plus className="h-4 w-4" />
                                </Button>
                                <Select>
                                    <SelectTrigger id="client" className="rounded-l-md rounded-r-none focus:ring-0 focus:ring-offset-0">
                                    <SelectValue placeholder="ابحث عن العميل..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                    <SelectItem value="C001">شركة إينوفيت</SelectItem>
                                    <SelectItem value="C002">شركة الحلول</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="distributor">الموزع*</Label>
                            <Select>
                                <SelectTrigger id="distributor">
                                <SelectValue placeholder="اختر الموزع" />
                                </SelectTrigger>
                                <SelectContent>
                                <SelectItem value="D001">علي حسن</SelectItem>
                                <SelectItem value="D002">فاطمة أحمد</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2 md:col-span-2">
                            <Label htmlFor="file">الملف</Label>
                             <div className="flex items-center">
                                <Button variant="outline" size="icon" aria-label="إضافة ملف جديد" className="rounded-r-md rounded-l-none border-r-0">
                                    <Plus className="h-4 w-4" />
                                </Button>
                                <Select>
                                    <SelectTrigger id="file" className="rounded-l-md rounded-r-none focus:ring-0 focus:ring-offset-0">
                                    <SelectValue placeholder="ابحث عن الملف..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                    <SelectItem value="F001">اتفاقية_اينوفيت.pdf</SelectItem>
                                    <SelectItem value="F002">طلب_شراء.docx</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </div>
                    <Separator />
                    {/* Financials */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                        <div className="space-y-2 md:col-span-2">
                            <Label htmlFor="total-amount">اجمالى الفاتوره (جنيه)</Label>
                            <Input id="total-amount" type="number" placeholder="0" value={totalAmount} onChange={handleTotalAmountChange} />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="tax-rate">نسبة الضريبة</Label>
                            <div className="relative">
                                <Input id="tax-rate" type="number" value={taxRate} onChange={e => setTaxRate(Number(e.target.value) || 0)} className="pl-7" />
                                <Percent className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            </div>
                        </div>
                         <div className="space-y-1 text-center bg-muted rounded-md p-2">
                            <Label className="text-xs">قيمة الضريبة</Label>
                            <p className="font-bold text-sm">{Math.round(finalTaxValue).toLocaleString('en-US')} جنيه</p>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="distributor-rate">نسبه الموزع</Label>
                            <div className="relative">
                                <Input id="distributor-rate" type="number" value={distributorRate} onChange={e => setDistributorRate(Number(e.target.value) || 0)} className="pl-7" />
                                <Percent className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            </div>
                        </div>
                        <div className="space-y-1 text-center bg-muted rounded-md p-2">
                            <Label className="text-xs">عمولة الموزع</Label>
                            <p className="font-bold text-sm">{Math.round(finalDistributorValue).toLocaleString('en-US')} جنيه</p>
                        </div>
                        
                        <div className="space-y-2">
                            <Label htmlFor="company-rate">نسبه الشركه</Label>
                           <div className="relative">
                                <Input id="company-rate" type="number" value={companyRate} onChange={e => setCompanyRate(Number(e.target.value) || 0)} className="pl-7" />
                                <Percent className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            </div>
                        </div>
                         <div className="space-y-1 text-center bg-muted rounded-md p-2">
                            <Label className="text-xs">حصة الشركة</Label>
                            <p className="font-bold text-sm">{Math.round(finalCompanyValue).toLocaleString('en-US')} جنيه</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
        <div className="space-y-6 lg:col-span-1">
            <Card>
                <CardHeader>
                    <CardTitle>الملخص والخصم</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="discount">خصم اضافى (قيمة)</Label>
                        <Input id="discount" type="number" placeholder="0" value={discount} onChange={handleDiscountChange} />
                    </div>
                    <Separator />
                    <div className="space-y-2 pt-2">
                        <div className="flex justify-between items-center text-muted-foreground">
                            <span>الإجمالي قبل الخصم</span>
                            <span>{Math.round(totalAmount).toLocaleString('en-US')} جنيه</span>
                        </div>
                        <div className="flex justify-between items-center text-muted-foreground">
                            <span>مجموع الخصم</span>
                            <span className="text-destructive">-{Math.round(discount).toLocaleString('en-US')} جنيه</span>
                        </div>
                         <Separator className="my-2" />
                        <div className="flex justify-between items-center font-bold text-lg">
                            <span>المبلغ النهائي</span>
                            <span className="text-primary">{Math.round(finalAmount).toLocaleString('en-US')} جنيه</span>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="flex-col gap-2 pt-4">
                    <Button className="w-full">
                        <Check className="mr-2 h-4 w-4" />
                        إنشاء الفاتورة
                    </Button>
                    <Button variant="ghost" onClick={() => router.back()} className="w-full">
                        <X className="mr-2 h-4 w-4" />
                        إلغاء
                    </Button>
                </CardFooter>
            </Card>
        </div>
      </div>
    </div>
  );
}
