import { ContactForm } from "@/components/contact-form";
import { GlassCard } from "@/components/glass-card";
import { SectionHeading } from "@/components/section-heading";
import { SocialLinks } from "@/components/social-links";
import { siteData } from "@/data/site-data";

export default function ContactPage() {
  return (
    <section className="container-section">
      <SectionHeading
        eyebrow="Contact"
        title="Let&apos;s build something thoughtful"
        description="Reach out for product builds, full stack collaboration, or frontend experiences that need both polish and performance."
      />

      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <GlassCard className="space-y-6">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Email</p>
            <a
              href={`mailto:${siteData.profile.email}`}
              className="mt-3 inline-block text-xl font-semibold text-white transition hover:text-cyan-200"
            >
              {siteData.profile.email}
            </a>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Phone</p>
            <a
              href={`tel:${siteData.profile.phone.replace(/\s+/g, "")}`}
              className="mt-3 inline-block text-xl font-semibold text-white transition hover:text-cyan-200"
            >
              {siteData.profile.phone}
            </a>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Location</p>
            <p className="mt-3 text-xl font-semibold text-white">{siteData.profile.location}</p>
          </div>

          <SocialLinks />
        </GlassCard>

        <ContactForm />
      </div>
    </section>
  );
}
