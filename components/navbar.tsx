"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteData } from "@/data/site-data";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-4 py-4 md:px-8">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between rounded-[1.75rem] border border-white/15 bg-white/[0.08] px-5 py-3 shadow-[0_16px_60px_rgba(15,23,42,0.28)] backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-3">
          <span className="rounded-2xl border border-white/15 bg-white/10 p-2">
            <Image
              src={siteData.profile.logo}
              alt={`${siteData.profile.name} logo`}
              width={35}
              height={38}
              className="h-9 w-8 rounded-full"
            />
          </span>
          <span className="text-lg font-semibold tracking-[0.02em] text-white">
            {/* {siteData.profile.firstName} */}
            Keerthan...
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative text-sm font-medium text-slate-300 transition hover:text-white",
                  active && "text-white",
                )}
              >
                {item.label}
                {active ? (
                  <span className="absolute -bottom-4 left-1/2 h-px w-9 -translate-x-1/2 bg-white/70" />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/contact"
            className="rounded-full border border-white/15 bg-white/[0.12] px-5 py-3 text-sm font-medium text-white transition hover:border-cyan-200/40 hover:bg-white/[0.16]"
          >
            Hire Me
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          className="inline-flex rounded-full border border-white/15 bg-white/10 p-3 text-white transition hover:bg-white/[0.16] md:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mx-auto mt-3 w-full max-w-7xl rounded-[1.75rem] border border-white/15 bg-slate-900/80 p-4 shadow-[0_16px_60px_rgba(15,23,42,0.28)] backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "rounded-2xl px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white",
                    pathname === item.href && "bg-white/10 text-white",
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-4 inline-flex w-full justify-center rounded-full border border-cyan-200/20 bg-cyan-200/10 px-5 py-3 text-sm font-medium text-cyan-50"
            >
              Start Work
            </Link>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
