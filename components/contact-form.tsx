"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { siteData } from "@/data/site-data";

export function ContactForm() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    setFormState((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(`Portfolio enquiry from ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`,
    );

    window.location.href = `mailto:${siteData.profile.email}?subject=${subject}&body=${body}`;
    setStatus("Your mail app is ready. Send the drafted message when you're set.");
  }

  return (
    <GlassCard>
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="grid gap-5 md:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm uppercase tracking-[0.22em] text-slate-400">Name</span>
            <input
              required
              name="name"
              value={formState.name}
              onChange={handleChange}
              className="w-full rounded-2xl border border-white/12 bg-white/[0.07] px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-200/40 focus:bg-white/10"
              placeholder="Your name"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm uppercase tracking-[0.22em] text-slate-400">Email</span>
            <input
              required
              type="email"
              name="email"
              value={formState.email}
              onChange={handleChange}
              className="w-full rounded-2xl border border-white/12 bg-white/[0.07] px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-200/40 focus:bg-white/10"
              placeholder="your@email.com"
            />
          </label>
        </div>

        <label className="space-y-2">
          <span className="text-sm uppercase tracking-[0.22em] text-slate-400">Message</span>
          <textarea
            required
            name="message"
            rows={7}
            value={formState.message}
            onChange={handleChange}
            className="w-full rounded-[1.6rem] border border-white/12 bg-white/[0.07] px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-200/40 focus:bg-white/10"
            placeholder="Tell me about your project, timeline, or role."
          />
        </label>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-200/10 px-6 py-3 text-sm font-medium text-cyan-50 transition hover:border-cyan-200/45 hover:bg-cyan-200/[0.14]"
        >
          <Send size={16} />
          Send Message
        </button>

        {status ? <p className="text-sm text-slate-300">{status}</p> : null}
      </form>
    </GlassCard>
  );
}
