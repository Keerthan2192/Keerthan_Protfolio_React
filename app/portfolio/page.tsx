import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CodeXml } from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { SectionHeading } from "@/components/section-heading";
import { siteData } from "@/data/site-data";
import { getTechIcon } from "@/lib/tech-icons";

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
                {project.techStack.map((tech) => {
                  const Icon = getTechIcon(tech);
                  return (
                    <span 
                      key={tech} 
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-600/30 bg-slate-800/40 px-3 py-1.5 text-xs font-mono text-slate-300 backdrop-blur-sm transition-all duration-200 hover:border-slate-500/50 hover:bg-slate-700/50 hover:text-white hover:scale-105 hover:shadow-md hover:shadow-slate-900/20"
                    >
                      <Icon size={12} className="opacity-80" />
                      {tech}
                    </span>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-3">
                {project.github && project.github !== "#" && (
                  <Link
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-r from-white/10 to-white/5 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-white/30 hover:from-white/15 hover:to-white/10 hover:shadow-lg hover:shadow-white/10"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <CodeXml size={16} className="transition-transform duration-300 group-hover:scale-110" />
                      GitHub
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </Link>
                )}
                {project.live && project.live !== "#" && (
                  <Link
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl border border-cyan-200/30 bg-gradient-to-r from-cyan-200/15 to-blue-200/10 px-5 py-2.5 text-sm font-medium text-cyan-50 backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-cyan-200/50 hover:from-cyan-200/25 hover:to-blue-200/20 hover:shadow-lg hover:shadow-cyan-200/20"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-45" />
                      Live
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-300/30 to-blue-300/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </Link>
                )}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
