"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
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
import { Textarea } from "@/components/ui/textarea";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, X } from "lucide-react";

export default function NewClientPage() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-bold">إضافة عميل جديد</h1>
        <Button variant="outline" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          الرجوع
        </Button>
      </div>
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name">الاسم</Label>
              <Input id="name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">رقم الهاتف</Label>
              <Input id="phone" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="commission">نسبة التعامل (%)</Label>
              <Input id="commission" type="number" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="special-client">عميل مميز</Label>
              <Select>
                <SelectTrigger id="special-client">
                  <SelectValue placeholder="اختر..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">نعم</SelectItem>
                  <SelectItem value="no">لا</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="notes">ملاحظات</Label>
              <Textarea id="notes" rows={4} />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="responsible-distributor">اختيار الموزع</Label>
              <Select>
                <SelectTrigger id="responsible-distributor">
                  <SelectValue placeholder="اختر الموزع" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ali-hassan">علي حسن</SelectItem>
                  <SelectItem value="fatima-ahmed">فاطمة أحمد</SelectItem>
                  <SelectItem value="youssef-ibrahim">يوسف إبراهيم</SelectItem>
                  <SelectItem value="mona-adel">منى عادل</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
        <CardFooter className="justify-start gap-2 border-t pt-6">
          <Button>
            <Check className="mr-2 h-4 w-4" />
            حفظ
          </Button>
          <Button variant="destructive" onClick={() => router.back()}>
            <X className="mr-2 h-4 w-4" />
            إلغاء
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
