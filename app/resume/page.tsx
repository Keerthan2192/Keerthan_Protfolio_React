import { GlassCard } from "@/components/glass-card";
import { SectionHeading } from "@/components/section-heading";
import { siteData } from "@/data/site-data";
import { Download } from "lucide-react";
import Link from "next/link";

export default function ResumePage() {
  return (
    <section className="container-section">
      <div className="mb-8 flex items-center justify-between">
        <SectionHeading
          eyebrow="Resume"
          title="Experience shaped by shipping"
          description="A focused mix of production work, hands-on training, and modern full stack tools."
        />
        <Link
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-200/10 px-6 py-3.5 text-sm font-medium text-cyan-50 transition hover:border-cyan-200/45 hover:bg-cyan-200/16"
        >
          <Download size={16} />
          Download Resume
        </Link>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-6">
          <GlassCard>
            <h2 className="text-2xl font-semibold text-white">Experience</h2>
            <div className="mt-8 space-y-6">
              {siteData.experience.map((item) => (
                <div
                  key={`${item.company}-${item.period}`}
                  className="relative border-l border-white/10 pl-6"
                >
                  <span className="absolute -left-[7px] top-1 h-3.5 w-3.5 rounded-full border border-cyan-200/40 bg-cyan-300/80 shadow-[0_0_18px_rgba(103,232,249,0.45)]" />
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{item.period}</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">{item.role}</h3>
                  <p className="mt-1 text-slate-300">{`${item.company} / ${item.location}`}</p>
                  <ul className="mt-4 space-y-3 text-slate-300">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="leading-7">
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <h2 className="text-2xl font-semibold text-white">Education</h2>
            <div className="mt-8 grid gap-4">
              {siteData.education.map((item) => (
                <div key={`${item.institution}-${item.period}`} className="glass-subtle rounded-3xl p-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{item.period}</p>
                  <h3 className="mt-2 text-lg font-semibold text-white">{item.degree}</h3>
                  <p className="mt-1 text-slate-300">{item.institution}</p>
                  <p className="mt-1 text-sm text-slate-400">{item.location}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        <GlassCard>
          <h2 className="text-2xl font-semibold text-white">Skills</h2>
          <div className="mt-8 space-y-6">
            {siteData.skillGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-[1.75rem] border border-white/8 bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-200/20 hover:bg-white/[0.06] hover:shadow-[0_18px_50px_rgba(8,145,178,0.15)]"
              >
                <div className="mb-4">
                  <h3 className="text-lg font-medium text-white">{group.title}</h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span key={skill} className="skill-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
