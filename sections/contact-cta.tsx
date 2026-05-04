import Link from "next/link";
import { AnimatedSection } from "@/components/animated-section";
import { GlassCard } from "@/components/glass-card";

export function ContactCta() {
  return (
    <AnimatedSection className="container-section pt-0" delay={0.25}>
      <GlassCard className="overflow-hidden">
        <div className="relative">
          <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-cyan-300/[0.14] blur-3xl" />
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-100/75">Contact</p>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
              Ready to turn ideas into a polished product experience?
            </h2>
            <p className="mt-5 leading-8 text-slate-300">
              I enjoy collaborating on full stack builds, frontend improvements, and product
              features that need both reliability and visual clarity.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-full border border-cyan-200/20 bg-cyan-200/10 px-6 py-3 text-sm font-medium text-cyan-50 transition hover:border-cyan-200/40 hover:bg-cyan-200/[0.16]"
              >
                Start Work
              </Link>
              <Link
                href="/portfolio"
                className="rounded-full border border-white/15 bg-white/[0.08] px-6 py-3 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white/[0.12]"
              >
                See Projects
              </Link>
            </div>
          </div>
        </div>
      </GlassCard>
    </AnimatedSection>
  );
}
