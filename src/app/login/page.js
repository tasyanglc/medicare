import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import FormField from "@/components/FormField";

export default function LoginPage() {
  return (
    <div className="max-w-sm mx-auto py-12">
      <Card className="border border-zinc-250/50">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Masuk Akun</CardTitle>
          <CardDescription className="text-base">
            Masuk ke portal operasional Medicare Dental Clinic.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <FormField label="Email" id="login-email">
            <Input type="email" placeholder="nama@email.com" className="bg-white h-11 text-base" />
          </FormField>
          <FormField label="Password" id="login-pass">
            <Input type="password" placeholder="••••••••" className="bg-white h-11 text-base" />
          </FormField>
          <Button className="bg-rose-600 hover:bg-rose-700 text-white w-full h-11 text-base mt-2 cursor-pointer">
            Masuk
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
