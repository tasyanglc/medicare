import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 gap-6 max-w-2xl mx-auto">
      <Image
        src="/logo.png"
        alt="Medicare Logo"
        width={120}
        height={120}
        className="animate-bounce"
        priority
      />
      <h1 className="text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl">
        Selamat Datang di <span className="text-rose-600">Medicare Dental Clinic</span>
      </h1>
      <p className="text-xl text-zinc-600 dark:text-zinc-400">
        Pelayanan kesehatan gigi operasional modern, terintegrasi, dan profesional. 
        Pilih jadwal konsultasi Anda dengan dokter spesialis gigi terbaik kami sekarang.
      </p>
      <div className="flex gap-4">
        <Link href="/doctors">
          <Button
            variant="outline"
            className="rounded-lg h-11 px-6 text-base cursor-pointer"
          >
            Lihat Spesialis
          </Button>
        </Link>
        <Link href="/appointment">
          <Button
            className="bg-rose-600 hover:bg-rose-700 text-white rounded-lg h-11 px-6 text-base cursor-pointer"
          >
            Buat Janji Temu
          </Button>
        </Link>
      </div>
    </div>
  );
}
