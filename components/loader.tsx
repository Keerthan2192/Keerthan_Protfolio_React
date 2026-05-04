"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { siteData } from "@/data/site-data";
import { Sparkles, Zap, Coffee, Eye } from "lucide-react";
import React from "react";

export function SiteLoader() {
  const [loading, setLoading] = useState<boolean | null>(null);

  useEffect(() => {
    const hasSeenLoader = window.sessionStorage.getItem("site-loader-seen");
    const frame = window.requestAnimationFrame(() => {
      setLoading(!hasSeenLoader);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (loading !== true) {
      return;
    }

    const timeout = window.setTimeout(() => {
      window.sessionStorage.setItem("site-loader-seen", "true");
      setLoading(false);
    }, 1080);

    return () => window.clearTimeout(timeout);
  }, [loading]);

  const loadingMessages = [
    { text: "Compiling awesomeness...", icon: Sparkles },
    { text: "Pushing pixels into place...", icon: Zap },
    { text: "Brewing some fresh code", icon: Coffee },
    { text: "Waking up the servers...", icon: Zap },
    { text: "Optimizing vibes...", icon: Sparkles },
    { text: "Fetching cool stuff...", icon: Zap },
    { text: "Loading… but make it fast", icon: Zap },
    { text: "Almost there, don't blink", icon: Eye },
    { text: "Summoning Divyakeerthan...", icon: Sparkles },
    { text: "Making things look premium", icon: Sparkles },
  ];

  const [randomMessage, setRandomMessage] = useState<{text: string, icon: React.ComponentType<{size?: number}>}>(loadingMessages[0]);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * loadingMessages.length);
    setRandomMessage(loadingMessages[randomIndex]);
  }, []);

  return (
    <AnimatePresence>
      {loading === true ? (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeOut" } }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(125,211,252,0.12),_transparent_35%),linear-gradient(135deg,#1f2e39_0%,#334756_55%,#202d38_100%)]"
        >
          <div className="flex flex-col items-center gap-5">
            <motion.div
              animate={{ scale: [1, 1.08, 1], opacity: [0.8, 1, 0.8] }}
              transition={{
                duration: 1.4,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              className="relative flex h-[6.5rem] w-[6.5rem] items-center justify-center rounded-[2rem] border border-white/15 bg-white/10 p-4 shadow-[0_20px_80px_rgba(15,23,42,0.45)] backdrop-blur-xl"
            >
              <Image
                src={siteData.profile.logo}
                alt={`${siteData.profile.name} logo`}
                width={72}
                height={72}
                priority
                className="h-auto w-auto border-2 border-white/20 rounded-full"
              />
            </motion.div>
            <div className="text-center">
              <p className="text-lg font-semibold text-white">
                Hello, I&apos;m Divyakeerthan
              </p>
              <p className="mt-2 text-sm uppercase tracking-[0.3em] text-slate-300 flex items-center justify-center gap-2">
                {React.createElement(randomMessage.icon, { size: 14 })}
                {randomMessage.text}
              </p>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
