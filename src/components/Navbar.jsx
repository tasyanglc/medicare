"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/treatment", label: "Treatment" },
    { href: "/doctors", label: "Doctors" },
    { href: "/appointment", label: "Appointment" }
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/95 backdrop-blur dark:border-zinc-800 dark:bg-black/95">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="Medicare Logo"
            width={42}
            height={42}
            className="object-contain"
            priority
          />
        </Link>

        {/* Navigation Links */}
        <nav className="flex items-center gap-6">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-base md:text-lg font-medium transition-colors hover:text-rose-600 ${
                  active
                    ? "text-rose-600 dark:text-rose-400 font-semibold"
                    : "text-zinc-600 dark:text-zinc-400"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          {/* Login & Sign Up Links */}
          <Link
            href="/login"
            className={`text-base md:text-lg font-medium transition-colors hover:text-rose-600 ${
              pathname === "/login" ? "text-rose-600 font-semibold" : "text-rose-600"
            }`}
          >
            Login
          </Link>
          
          <Link href="/signup">
            <Button
              className="bg-rose-600 text-white hover:bg-rose-700 dark:bg-rose-600 dark:text-white dark:hover:bg-rose-700 rounded-lg px-5 py-2.5 text-base md:text-lg"
            >
              Sign Up
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
