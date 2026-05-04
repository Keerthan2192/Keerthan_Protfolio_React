"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { SiteLoader } from "@/components/loader";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { pageTransition } from "@/lib/animations";

type ClientShellProps = {
  children: ReactNode;
};

export function ClientShell({ children }: ClientShellProps) {
  const pathname = usePathname();

  return (
    <>
      <SiteLoader />
      <div className="site-bg" />
      <div className="site-radial" />
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          key={pathname}
          variants={pageTransition}
          initial="initial"
          animate="enter"
          exit="exit"
          className="relative z-10 pb-16"
        >
          {children}
        </motion.main>
      </AnimatePresence>
      <Footer />
    </>
  );
}
