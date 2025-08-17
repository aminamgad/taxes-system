
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select"

const reportData = [
    { month: 'يناير', revenue: 40000, commission: 2400, profit: 21000 },
    { month: 'فبراير', revenue: 30000, commission: 1398, profit: 22100 },
    { month: 'مارس', revenue: 20000, commission: 9800, profit: 12290 },
    { month: 'أبريل', revenue: 27800, commission: 3908, profit: 20000 },
    { month: 'مايو', revenue: 18900, commission: 4800, profit: 11810 },
    { month: 'يونيو', revenue: 23900, commission: 3800, profit: 15000 },
];

const summaryData = {
    totalInvoices: 1650000,
    totalTax: 95000,
    companyShare: 1250000,
    netProfit: 350700,
}

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-3xl font-bold">تقارير الأرباح</h1>
          <p className="text-muted-foreground">تحليل أدائك المالي.</p>
        </div>
        <Button>
          <Download className="mr-2 h-4 w-4" />
          تصدير التقرير
        </Button>
      </div>

       <Card>
        <CardHeader>
            <CardTitle>فلاتر التقرير</CardTitle>
            <CardDescription>استخدم الفلاتر لتخصيص بيانات التقرير.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex flex-wrap items-center gap-4">
                <Select dir="rtl">
                    <SelectTrigger className="flex-1 min-w-[150px]"><SelectValue placeholder="اختر العميل" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">كل العملاء</SelectItem>
                        <SelectItem value="C001">شركة إينوفيت</SelectItem>
                        <SelectItem value="C002">شركة الحلول</SelectItem>
                    </SelectContent>
                </Select>
                 <Select dir="rtl">
                    <SelectTrigger className="flex-1 min-w-[150px]"><SelectValue placeholder="اختر الموزع" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">كل الموزعين</SelectItem>
                        <SelectItem value="ali-hassan">علي حسن</SelectItem>
                        <SelectItem value="fatima-ahmed">فاطمة أحمد</SelectItem>
                    </SelectContent>
                </Select>
                 <Select dir="rtl">
                    <SelectTrigger className="flex-1 min-w-[150px]"><SelectValue placeholder="اختر الشركة" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">كل الشركات</SelectItem>
                        <SelectItem value="COM01">شريك رئيسي</SelectItem>
                        <SelectItem value="COM02">مزود ثانوي</SelectItem>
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
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>إجمالي الفواتير</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{`ج.م ${Math.round(summaryData.totalInvoices).toLocaleString('en-US')}`}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>إجمالي الضريبة</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{`ج.م ${Math.round(summaryData.totalTax).toLocaleString('en-US')}`}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>حصة الشركة</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{`ج.م ${Math.round(summaryData.companyShare).toLocaleString('en-US')}`}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>صافي الربح</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">{`ج.م ${Math.round(summaryData.netProfit).toLocaleString('en-US')}`}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>الأداء الشهري</CardTitle>
            <CardDescription>الإيرادات والعمولات والأرباح خلال آخر 6 أشهر.</CardDescription>
        </CardHeader>
        <CardContent>
            <ResponsiveContainer width="100%" height={350}>
                <BarChart data={reportData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" tickFormatter={(value) => `ج.م ${Math.round(value/1000).toLocaleString('en-US')}ألف`} />
                    <YAxis dataKey="month" type="category" width={80} />
                    <Tooltip formatter={(value: number, name: string) => [`ج.م ${value.toLocaleString('en-US')}`, name === 'revenue' ? 'الإيرادات' : name === 'commission' ? 'العمولة' : 'الربح' ]} />
                    <Legend formatter={(value) => value === 'revenue' ? 'الإيرادات' : value === 'commission' ? 'العمولة' : 'الربح'} />
                    <Bar dataKey="revenue" name="الإيرادات" fill="hsl(var(--secondary-foreground))" />
                    <Bar dataKey="commission" name="العمولة" fill="hsl(var(--accent))" />
                    <Bar dataKey="profit" name="الربح" fill="hsl(var(--primary))" />
                </BarChart>
            </ResponsiveContainer>
        </CardContent>
      </Card>

    </div>
  );
}
