
"use client";

import { useState, useEffect } from "react";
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

interface PermissionGroup {
    name: string;
}

export default function NewDistributorPage() {
  const router = useRouter();
  const [permissionGroups, setPermissionGroups] = useState<PermissionGroup[]>([]);

  useEffect(() => {
    try {
        const storedGroups = localStorage.getItem("permissionGroups");
        if (storedGroups) {
            setPermissionGroups(JSON.parse(storedGroups));
        }
    } catch (error) {
        console.error("Failed to parse permission groups from localStorage", error);
    }
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-bold">إضافة موزع جديد</h1>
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
              <Label htmlFor="email">البريد الإلكتروني</Label>
              <Input id="email" type="email" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="password">كلمة المرور</Label>
                <Input id="password" type="password" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="confirm-password">تأكيد كلمة المرور</Label>
                <Input id="confirm-password" type="password" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="special-distributor">موزع مميز</Label>
                <Select>
                    <SelectTrigger id="special-distributor">
                        <SelectValue placeholder="اختر..." />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="yes">نعم</SelectItem>
                        <SelectItem value="no">لا</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <Label htmlFor="vodafone-cash">رقم فودافون كاش</Label>
                <Input id="vodafone-cash" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="instapay">رابط Instapay</Label>
                <Input id="instapay" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="permissions-group">مجموعة الصلاحيات</Label>
              <Select>
                <SelectTrigger id="permissions-group">
                  <SelectValue placeholder="اختر مجموعة الصلاحيات" />
                </SelectTrigger>
                <SelectContent>
                    {permissionGroups.length > 0 ? (
                        permissionGroups.map(group => (
                            <SelectItem key={group.name} value={group.name}>{group.name}</SelectItem>
                        ))
                    ) : (
                        <SelectItem value="none" disabled>لا توجد مجموعات صلاحيات</SelectItem>
                    )}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="notes">ملاحظات</Label>
              <Textarea id="notes" rows={4} />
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
