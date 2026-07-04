"use client";

import * as React from "react";
import { toast } from "sonner";
import { BRANCHES } from "@/lib/data/branches";
import { EMPLOYEES, initials } from "@/lib/data/employees";
import { PageHeader } from "@/components/shared/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function saveToast(section: string) {
  toast.success(`${section} saved`);
}

export default function SettingsPage() {
  return (
    <div>
      <PageHeader title="Settings" description="Configure restaurant details, taxes, branches and access." />

      <Tabs defaultValue="restaurant">
        <TabsList className="mb-6">
          <TabsTrigger value="restaurant">Restaurant Details</TabsTrigger>
          <TabsTrigger value="tax">Tax &amp; Invoicing</TabsTrigger>
          <TabsTrigger value="branches">Branches</TabsTrigger>
          <TabsTrigger value="users">Users &amp; Permissions</TabsTrigger>
        </TabsList>

        <TabsContent value="restaurant">
          <Card className="max-w-2xl rounded-2xl">
            <CardHeader>
              <CardTitle className="text-[15px]">Restaurant Details</CardTitle>
              <CardDescription>Basic information shown on bills and reports.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Restaurant name</Label>
                  <Input defaultValue="Shapur Family Restaurant" className="rounded-xl" />
                </div>
                <div className="space-y-1.5">
                  <Label>Contact phone</Label>
                  <Input defaultValue="+91 98765 10000" className="rounded-xl" />
                </div>
                <div className="space-y-1.5">
                  <Label>Contact email</Label>
                  <Input defaultValue="owner@restaurantos.in" className="rounded-xl" />
                </div>
                <div className="space-y-1.5">
                  <Label>Cuisine type</Label>
                  <Input defaultValue="North Indian, Biryani" className="rounded-xl" />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Registered address</Label>
                <Textarea
                  defaultValue="8-2-293, Road No. 3, Shapur, Nizamabad Rd, Hyderabad, Telangana 503001"
                  className="rounded-xl"
                />
              </div>
              <div className="flex justify-end">
                <Button className="rounded-xl" onClick={() => saveToast("Restaurant details")}>
                  Save changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tax">
          <Card className="max-w-2xl rounded-2xl">
            <CardHeader>
              <CardTitle className="text-[15px]">Tax &amp; Invoicing</CardTitle>
              <CardDescription>GST configuration and invoice numbering.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>GSTIN</Label>
                  <Input defaultValue="36AABCU9603R1ZM" className="rounded-xl font-mono" />
                </div>
                <div className="space-y-1.5">
                  <Label>Invoice prefix</Label>
                  <Input defaultValue="INV-2026-" className="rounded-xl font-mono" />
                </div>
                <div className="space-y-1.5">
                  <Label>CGST %</Label>
                  <Input type="number" defaultValue={2.5} className="rounded-xl" />
                </div>
                <div className="space-y-1.5">
                  <Label>SGST %</Label>
                  <Input type="number" defaultValue={2.5} className="rounded-xl" />
                </div>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-border p-4">
                <div>
                  <p className="text-[13.5px] font-medium">Prices are tax-inclusive</p>
                  <p className="text-[12px] text-muted-foreground">Menu prices already include GST</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex justify-end">
                <Button className="rounded-xl" onClick={() => saveToast("Tax settings")}>
                  Save changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="branches">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {BRANCHES.map((b) => (
              <Card key={b.id} className="rounded-2xl">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-[14px]">{b.name}</CardTitle>
                    <Badge className={b.status === "online" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}>
                      {b.status}
                    </Badge>
                  </div>
                  <CardDescription>{b.area}, {b.city}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-[13px]">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Manager</span>
                    <span className="font-medium">{b.manager}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Phone</span>
                    <span className="font-mono">{b.managerPhone}</span>
                  </div>
                  <div className="pt-2">
                    <Button variant="outline" size="sm" className="rounded-xl" onClick={() => toast.info(`Editing ${b.name}`)}>
                      Edit branch
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="users">
          <Card className="rounded-2xl">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-[15px]">Users &amp; Permissions</CardTitle>
                <CardDescription>Manage roles and access across your team.</CardDescription>
              </div>
              <Button className="rounded-xl" onClick={() => toast.success("Invite sent")}>
                Invite user
              </Button>
            </CardHeader>
            <CardContent>
              <ul className="divide-y divide-border">
                {EMPLOYEES.slice(0, 8).map((e) => (
                  <li key={e.id} className="flex items-center gap-3 py-3">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback className="bg-primary text-primary-foreground text-[12px]">
                        {initials(e.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13.5px] font-medium">{e.name}</p>
                      <p className="text-[12px] text-muted-foreground">{e.phone}</p>
                    </div>
                    <Select defaultValue={e.role}>
                      <SelectTrigger className="h-8 w-40 rounded-xl text-[12.5px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Manager">Manager</SelectItem>
                        <SelectItem value="Cashier">Cashier</SelectItem>
                        <SelectItem value="Chef">Chef</SelectItem>
                        <SelectItem value="Waiter">Waiter</SelectItem>
                        <SelectItem value="Delivery Staff">Delivery Staff</SelectItem>
                      </SelectContent>
                    </Select>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
