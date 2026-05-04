import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CodeXml } from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { SectionHeading } from "@/components/section-heading";
import { siteData } from "@/data/site-data";

export default function PortfolioPage() {
  return (
    <section className="container-section">
      <SectionHeading
        eyebrow="Portfolio"
        title="Some of my finest work"
        description="A mix of production products and practical builds focused on responsive UI, performance, and real user value."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {siteData.projects.map((project) => (
          <GlassCard key={project.title} className="group overflow-hidden p-0">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/10 to-transparent" />
            </div>

            <div className="space-y-5 p-6">
              <div>
                <h2 className="text-2xl font-semibold text-white">{project.title}</h2>
                <p className="mt-3 leading-7 text-slate-300">{project.description}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span key={tech} className="glass-subtle rounded-full px-4 py-2 text-sm text-slate-200">
                    {tech}
                  </span>
                ))}
              </div>

              {/* <div className="flex flex-wrap gap-3">
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2 text-sm text-white transition hover:border-cyan-200/40 hover:bg-white/[0.14]"
                >
                  <CodeXml size={16} />
                  GitHub
                </Link>
                <Link
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-200/10 px-4 py-2 text-sm text-cyan-50 transition hover:border-cyan-200/40 hover:bg-cyan-200/[0.14]"
                >
                  <ArrowUpRight size={16} />
                  Live Preview
                </Link>
              </div> */}
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
