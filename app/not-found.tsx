import Link from "next/link";
import { GlassCard } from "@/components/glass-card";

export default function NotFound() {
  return (
    <section className="container-section flex min-h-[60vh] items-center justify-center">
      <GlassCard className="max-w-xl text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">404</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">This page drifted away.</h1>
        <p className="mt-4 text-slate-300">
          The route you requested does not exist, but the portfolio is still one click away.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full border border-white/15 bg-white/[0.08] px-6 py-3 text-sm font-medium text-white transition hover:border-cyan-200/40 hover:bg-white/[0.14]"
        >
          Return Home
        </Link>
      </GlassCard>
    </section>
  );
}
