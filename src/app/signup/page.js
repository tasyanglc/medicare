import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import FormField from "@/components/FormField";

export default function SignUpPage() {
  return (
    <div className="max-w-sm mx-auto py-12">
      <Card className="border border-zinc-250/50">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Daftar Akun Baru</CardTitle>
          <CardDescription className="text-base">
            Buat akun pasien baru Anda di Medicare.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <FormField label="Nama Lengkap" id="reg-name">
            <Input type="text" placeholder="Ahmad Fauzi" className="bg-white h-11 text-base" />
          </FormField>
          <FormField label="Email" id="reg-email">
            <Input type="email" placeholder="nama@email.com" className="bg-white h-11 text-base" />
          </FormField>
          <FormField label="Password" id="reg-pass">
            <Input type="password" placeholder="Minimal 8 karakter" className="bg-white h-11 text-base" />
          </FormField>
          <Button className="bg-rose-600 hover:bg-rose-700 text-white w-full h-11 text-base mt-2 cursor-pointer">
            Daftar
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
