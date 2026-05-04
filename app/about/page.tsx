import Image from "next/image";
import { GlassCard } from "@/components/glass-card";
import { SectionHeading } from "@/components/section-heading";
import { SocialLinks } from "@/components/social-links";
import { siteData } from "@/data/site-data";
import { fadeUpClass } from "@/lib/utils";
import { MapPinIcon } from "lucide-react";

export default function AboutPage() {
  return (
    <section className="container-section">
      <SectionHeading
        eyebrow="About"
        title={`Meet ${siteData.profile.firstName}`}
        description="A practical full stack developer blending mobile apps, responsive interfaces, and scalable backend services into focused digital products."
      />

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <GlassCard className={`${fadeUpClass} overflow-hidden`}>
          <div className="relative mx-auto aspect-square max-w-md overflow-hidden rounded-full border border-white/12 bg-slate-900/35 p-3">
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.12),_transparent_48%)]" />
            <Image
              src={siteData.profile.profileImage}
              alt={siteData.profile.name}
              fill
              priority
              className="rounded-full object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </GlassCard>

        <GlassCard className={`${fadeUpClass} space-y-6`}>
          <p className="text-lg leading-8 text-slate-200">{siteData.profile.about}</p>
          <p className="leading-8 text-slate-300">{siteData.profile.longBio}</p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="glass-subtle rounded-3xl p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Location {<MapPinIcon className="inline h-4 w-4" />}</p>
              <p className="mt-3 text-lg font-semibold text-white">{siteData.profile.location}</p>
            </div>
            <div className="glass-subtle rounded-3xl p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Currently Focusing In</p>
              <p className="mt-3 text-lg font-semibold text-white">
                MERN, React Native, Langchain, MySQL
              </p>
            </div>
          </div>

          <SocialLinks />
        </GlassCard>
      </div>
    </section>
  );
}
