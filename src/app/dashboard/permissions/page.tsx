
"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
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
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const initialPermissions = [
  { id: 'companies', module: "الشركات", viewOwn: true, viewAll: true, create: true, edit: true, del: false },
  { id: 'clients', module: "العملاء", viewOwn: true, viewAll: false, create: true, edit: true, del: false },
  { id: 'files', module: "الملفات", viewOwn: true, viewAll: false, create: true, edit: false, del: false },
  { id: 'invoices', module: "الفواتير", viewOwn: true, viewAll: true, create: true, edit: true, del: false },
  { id: 'distributors', module: "الموزعين", viewOwn: false, viewAll: true, create: true, edit: true, del: false },
  { id: 'reports', module: "التقارير", viewOwn: true, viewAll: true, create: false, edit: false, del: false, isSpecial: true },
];

export default function PermissionsPage() {
  const { toast } = useToast();
  const [groupName, setGroupName] = useState("");
  const [permissions, setPermissions] = useState(initialPermissions);

  const handleSwitchChange = (moduleId: string, key: string, value: boolean) => {
    setPermissions(prev => 
        prev.map(p => p.id === moduleId ? { ...p, [key]: value } : p)
    );
  }

  const handleSave = () => {
    if (!groupName.trim()) {
        toast({
            title: "خطأ",
            description: "الرجاء إدخال اسم لمجموعة الصلاحيات.",
            variant: "destructive"
        })
        return;
    }

    const newPermissionGroup = {
        name: groupName,
        permissions,
    };

    try {
        const existingGroupsRaw = localStorage.getItem("permissionGroups");
        const existingGroups = existingGroupsRaw ? JSON.parse(existingGroupsRaw) : [];
        
        // Check if group with same name already exists and update it, or add new
        const groupIndex = existingGroups.findIndex((g: any) => g.name === groupName);
        if (groupIndex > -1) {
            existingGroups[groupIndex] = newPermissionGroup;
        } else {
            existingGroups.push(newPermissionGroup);
        }

        localStorage.setItem("permissionGroups", JSON.stringify(existingGroups));

        toast({
            title: "تم الحفظ بنجاح",
            description: `تم حفظ مجموعة الصلاحيات "${groupName}".`,
        });

    } catch (error) {
        toast({
            title: "حدث خطأ",
            description: "لم نتمكن من حفظ الصلاحيات. قد يكون المتصفح لا يدعم التخزين المحلي.",
            variant: "destructive"
        })
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">إدارة مجموعات صلاحيات الموزعين</CardTitle>
          <CardDescription>
            أنشئ مجموعات صلاحيات وخصصها للموزعين.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6 space-y-2">
            <Label htmlFor="permission-group-name">اسم مجموعة الصلاحيات</Label>
            <Input 
                id="permission-group-name" 
                placeholder="مثال: مدير النظام، موزع محدود..."
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
            />
          </div>
          <div className="overflow-x-auto rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[150px]">المورد</TableHead>
                  <TableHead className="text-center">عرض الخاصة</TableHead>
                  <TableHead className="text-center">عرض الكل</TableHead>
                  <TableHead className="text-center">إنشاء</TableHead>
                  <TableHead className="text-center">تعديل</TableHead>
                  <TableHead className="text-center">حذف</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {permissions.map((permission) => (
                  <TableRow key={permission.id}>
                    <TableCell className="font-medium">{permission.module}</TableCell>
                    <TableCell className="text-center">
                      <Switch checked={permission.viewOwn} onCheckedChange={(val) => handleSwitchChange(permission.id, 'viewOwn', val)} disabled={permission.isSpecial} />
                    </TableCell>
                    <TableCell className="text-center">
                       <Switch checked={permission.viewAll} onCheckedChange={(val) => handleSwitchChange(permission.id, 'viewAll', val)} disabled={permission.isSpecial} />
                    </TableCell>
                    <TableCell className="text-center">
                       <Switch checked={permission.create} onCheckedChange={(val) => handleSwitchChange(permission.id, 'create', val)} disabled={permission.isSpecial} />
                    </TableCell>
                    <TableCell className="text-center">
                       <Switch checked={permission.edit} onCheckedChange={(val) => handleSwitchChange(permission.id, 'edit', val)} disabled={permission.isSpecial} />
                    </TableCell>
                    <TableCell className="text-center">
                       <Switch checked={permission.del} onCheckedChange={(val) => handleSwitchChange(permission.id, 'del', val)} disabled={permission.isSpecial} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
        <CardFooter className="justify-start gap-2 border-t pt-6">
          <Button onClick={handleSave}>حفظ مجموعة الصلاحيات</Button>
          <Button variant="ghost">إلغاء</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
