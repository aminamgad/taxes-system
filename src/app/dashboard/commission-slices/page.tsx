
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ArrowRight, Info, Lightbulb } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CommissionSlicesPage() {
    const router = useRouter();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold">إضافة شريحة عمولة جديدة</h1>
        <Button variant="outline" onClick={() => router.back()}>
          العودة لجميع الشرائح
          <ArrowRight className="mr-2 h-4 w-4" />
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>بيانات مستوى العمولة</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="commission-type">نوع العمولة*</Label>
                <Select dir="rtl">
                  <SelectTrigger id="commission-type">
                    <SelectValue placeholder="اختر نوع..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="client">عميل</SelectItem>
                    <SelectItem value="distributor">موزع</SelectItem>
                    <SelectItem value="company">شركة</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="entity">الكيان*</Label>
                <Select dir="rtl">
                  <SelectTrigger id="entity">
                    <SelectValue placeholder="اختر الكيان..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="test-client-1">تجربة عميل 1</SelectItem>
                    <SelectItem value="test-client-2">تجربة عميل 2</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="min-amount">الحد الأدنى للمبلغ (جنيه)*</Label>
                <Input id="min-amount" type="number" placeholder="مثال: 1000" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="max-amount">الحد الأقصى للمبلغ (جنيه)</Label>
                <Input id="max-amount" type="number" placeholder="مثال: 2000" />
              </div>
              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="commission-percentage">نسبة العمولة (%)*</Label>
                <Input id="commission-percentage" type="number" placeholder="مثال: 5" />
                <p className="text-sm text-muted-foreground">
                  أدخل نسبة العمولة (مثال: 5 تعني 5%)
                </p>
              </div>
            </CardContent>
            <CardFooter className="border-t pt-6 justify-start gap-2">
                <Button>حفظ مستوى العمولة</Button>
                <Button variant="ghost" onClick={() => router.back()}>إلغاء</Button>
            </CardFooter>
          </Card>
        </div>

        <div className="space-y-6">
            <Alert>
                <Info className="h-4 w-4" />
                <AlertTitle>تعليمات</AlertTitle>
                <AlertDescription>
                    <ul className="list-disc pr-4 space-y-1 mt-2">
                        <li>اختر نوع الكيان أولاً ثم الكيان المحدد.</li>
                        <li>تأكد من عدم تداخل النطاقات مع شرائح أخرى لنفس الكيان.</li>
                        <li>النسبة ستطبق على الفواتير في هذا النطاق.</li>
                    </ul>
                </AlertDescription>
            </Alert>

            <Alert>
                <Lightbulb className="h-4 w-4" />
                <AlertTitle>مثال</AlertTitle>
                <AlertDescription>
                   <div className="space-y-1 mt-2">
                    <p><b>النطاق:</b> 1000 - 2000 جنيه</p>
                    <p><b>النسبة:</b> 1%</p>
                    <p><b>المعنى:</b> أي فاتورة بمبلغ بين 1000 و 2000 جنيه ستحصل على عمولة 1%.</p>
                   </div>
                </AlertDescription>
            </Alert>
        </div>
      </div>
    </div>
  );
}
