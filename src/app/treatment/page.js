import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Treatment() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
          Pilihan Perawatan Gigi
        </h2>
        <p className="text-lg text-zinc-500 dark:text-zinc-400">
          Kami menyediakan pelayanan perawatan gigi lengkap untuk menjaga senyum sehat Anda.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {[
          { title: "Scaling & Pembersihan Karang", desc: "Membersihkan karang gigi untuk mencegah radang gusi dan bau mulut." },
          { title: "Konservasi Gigi (Tambal & Perawatan Saraf)", desc: "Merawat gigi berlubang agar bisa berfungsi kembali dengan baik." },
          { title: "Ortodonti (Behel Gigi)", desc: "Merapikan susunan gigi untuk estetika dan fungsi kunyah maksimal." },
          { title: "Pencabutan & Bedah Mulut Minor", desc: "Pencabutan gigi bungsu impaksi dengan kenyamanan pasien sebagai prioritas." }
        ].map((treat, idx) => (
          <Card key={idx} className="border border-zinc-250/50">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-xl font-bold">{treat.title}</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 text-base text-zinc-500 dark:text-zinc-400">
              {treat.desc}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
