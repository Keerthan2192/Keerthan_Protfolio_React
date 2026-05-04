import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { GlassCard } from "@/components/glass-card";
import { siteData } from "@/data/site-data";

export function PortfolioPreview() {
  const featuredProjects = siteData.projects.slice(0, 2);

  return (
    <AnimatedSection className="container-section pt-0" delay={0.2}>
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-cyan-100/75">Portfolio</p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            Real projects, product thinking, and clean execution.
          </h2>
        </div>
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-200 transition hover:text-white"
        >
          View all work
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {featuredProjects.map((project) => (
          <GlassCard key={project.title} className="group overflow-hidden p-0">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{project.description}</p>
            </div>
          </GlassCard>
        ))}
      </div>
    </AnimatedSection>
  );
}
