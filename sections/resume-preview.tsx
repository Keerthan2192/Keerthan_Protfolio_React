import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { GlassCard } from "@/components/glass-card";
import { siteData } from "@/data/site-data";

export function ResumePreview() {
  return (
    <AnimatedSection className="container-section pt-0" delay={0.15}>
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <GlassCard>
          <p className="text-sm uppercase tracking-[0.32em] text-cyan-100/75">Resume</p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            Production-ready skills across web, mobile, and backend.
          </h2>
          <p className="mt-5 leading-8 text-slate-300">
            I work across React ecosystems, Node.js services, SQL-backed applications, and API
            integrations with a strong focus on usability and maintainable structure.
          </p>
          <Link
            href="/resume"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-5 py-3 text-sm font-medium text-white transition hover:border-cyan-200/40 hover:bg-white/[0.14]"
          >
            Open full resume
            <ArrowRight size={16} />
          </Link>
        </GlassCard>

        <GlassCard>
          <div className="grid gap-5 md:grid-cols-2">
            {siteData.skillGroups.slice(0, 4).map((group) => (
              <div
                key={group.title}
                className="glass-subtle rounded-3xl p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-200/20 hover:bg-white/[0.14] hover:shadow-[0_18px_50px_rgba(8,145,178,0.15)]"
              >
                <h3 className="text-lg font-medium text-white">{group.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span key={skill} className="skill-pill text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </AnimatedSection>
  );
}
