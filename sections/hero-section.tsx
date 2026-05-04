"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BriefcaseBusiness } from "lucide-react";
import { motion } from "framer-motion";
import { siteData } from "@/data/site-data";

export function HeroSection() {
  return (
    <section className="container-section grid min-h-[calc(100vh-7rem)] items-center gap-10 pt-8 lg:grid-cols-[0.95fr_1.05fr] lg:pt-14">
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="order-2 space-y-8 lg:order-1"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.08] px-4 py-2 text-sm text-slate-200">
          <BriefcaseBusiness size={16} />
          {siteData.profile.title}
        </div>

        <div className="space-y-6">
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-6xl">
            {siteData.profile.tagline}
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            {siteData.profile.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-200/10 px-6 py-3.5 text-sm font-medium text-cyan-50 transition hover:border-cyan-200/45 hover:bg-cyan-200/[0.16]"
          >
            Start Work
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-6 py-3.5 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white/[0.12]"
          >
            View Portfolio
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {siteData.stats.map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="glass-subtle rounded-3xl p-5"
            >
              <p className="text-3xl font-semibold text-white">{stat.value}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
        className="order-1 lg:order-2"
      >
        <div className="relative mx-auto max-w-2xl">
          <motion.div
            animate={{ scale: [1, 1.06, 1], opacity: [0.55, 0.75, 0.55] }}
            transition={{ duration: 5.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="absolute inset-10 rounded-full bg-cyan-300/10 blur-[90px]"
          />
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 1.25, 0] }}
            transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="glass-card relative mx-auto aspect-square w-full max-w-[32rem] overflow-hidden rounded-full p-4 sm:p-6"
          >
            <div className="absolute inset-x-8 top-8 h-16 rounded-full bg-white/[0.06] blur-2xl" />
            <div className="relative h-full overflow-hidden rounded-full border border-white/12 bg-slate-900/35">
              <Image
                src={siteData.profile.profileImage}
                alt={siteData.profile.name}
                width={860}
                height={980}
                priority
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
