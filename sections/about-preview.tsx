import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { GlassCard } from "@/components/glass-card";
import { siteData } from "@/data/site-data";

export function AboutPreview() {
  return (
    <AnimatedSection className="container-section pt-0" delay={0.1}>
      <GlassCard className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-cyan-100/75">About</p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            Building products that feel clean, useful, and production ready.
          </h2>
          <p className="mt-5 max-w-2xl leading-8 text-slate-300">{siteData.profile.about}</p>
        </div>

        <div className="space-y-5">
          <div className="glass-subtle rounded-3xl p-5">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Current role</p>
            <p className="mt-3 text-xl font-semibold text-white">Full Stack Developer</p>
            <p className="mt-2 text-slate-300">Nuvolance Technologies</p>
          </div>
          <div className="glass-subtle rounded-3xl p-5">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Core stack</p>
            <p className="mt-3 text-slate-300">
              React, React Native, Node.js, Express, MySQL, REST APIs
            </p>
          </div>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-medium text-white transition hover:border-cyan-200/40 hover:bg-white/[0.14]"
          >
            Explore more
            <ArrowRight size={16} />
          </Link>
        </div>
      </GlassCard>
    </AnimatedSection>
  );
}
