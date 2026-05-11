"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/60 backdrop-blur-xl border-b border-white/10">
      <div className="container-custom h-20 flex items-center justify-between">
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="KRNL"
            width={32}
            height={32}
            // unoptimized wajib untuk static export agar gambar muncul di XAMPP/Hosting
            unoptimized
          />
          <span className="font-heading text-2xl tracking-[0.2em]">KRNL</span>
        </Link>

        {/* MENU DESKTOP */}
        <div className="hidden md:flex items-center gap-10 text-xs tracking-[0.3em] uppercase text-zinc-400">
          <Link href="/" className="hover:text-white transition">
            Home
          </Link>
          <Link href="/about" className="hover:text-white transition">
            About
          </Link>
          <Link href="/shop" className="hover:text-white transition">
            Shop
          </Link>
          <Link href="/contact" className="hover:text-white transition">
            Contact
          </Link>
        </div>

        {/* MOBILE ICON */}
        <button className="md:hidden text-white">
          <Menu size={26} />
        </button>
      </div>
    </nav>
  );
}
