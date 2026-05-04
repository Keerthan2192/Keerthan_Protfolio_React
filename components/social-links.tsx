import Link from "next/link";
import { ExternalLink, Globe, Mail, Phone } from "lucide-react";
import { siteData } from "@/data/site-data";

const socials = [
  { label: "Website", href: siteData.profile.website, icon: Globe },
  { label: "GitHub", href: siteData.profile.github, icon: ExternalLink },
  { label: "LinkedIn", href: siteData.profile.linkedin, icon: ExternalLink },
  { label: "Email", href: `mailto:${siteData.profile.email}`, icon: Mail },
  { label: "Phone", href: `tel:${siteData.profile.phone.replace(/\s+/g, "")}`, icon: Phone },
];

export function SocialLinks() {
  return (
    <div className="flex flex-wrap gap-3">
      {socials.map((social) => {
        const Icon = social.icon;

        return (
          <Link
            key={social.label}
            href={social.href}
            target={social.href.startsWith("http") ? "_blank" : undefined}
            rel={social.href.startsWith("http") ? "noreferrer" : undefined}
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.07] px-4 py-2.5 text-sm text-slate-200 transition hover:border-cyan-200/35 hover:bg-white/[0.12] hover:text-white"
          >
            <Icon size={15} />
            {social.label}
          </Link>
        );
      })}
    </div>
  );
}
