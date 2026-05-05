"use client";

import { motion } from "framer-motion";
import { GitBranch, Mail, Phone, MapPin, Bug, Coffee, Lightbulb, Ghost, Beer, Laptop, Flag, Frown, Hash, Apple, Sofa, Sprout, Music, Heart, Wand2, Trees, Bug as BugIcon, Brain, RefreshCw, Zap, Monitor } from "lucide-react";
import { siteData } from "@/data/site-data";
import { useState, useEffect } from "react";
import React from "react";

const devJokes = [
  { text: "Why do programmers prefer dark mode? Because light attracts bugs!", icon: Bug },
  { text: "Why do Java developers wear glasses? Because they don't C#!", icon: Frown },
  { text: "How many programmers does it take to change a light bulb? None, that's a hardware problem!", icon: Lightbulb },
  { text: "Why do programmers always mix up Halloween and Christmas? Because Oct 31 = Dec 25!", icon: Ghost },
  { text: "What's a programmer's favorite hangout place? Foo Bar!", icon: Beer },
  { text: "Why did the programmer quit his job? Because he didn't get arrays!", icon: Laptop },
  { text: "What do you call a programmer from Finland? Nulldian!", icon: Flag },
  { text: "Why was the JavaScript developer sad? Because he didn't Node how to Express himself!", icon: Frown },
  { text: "What's the best thing about a Boolean? Even if you're wrong, you're only off by a bit!", icon: Hash },
  { text: "Why do programmers prefer iOS development? Because they're more Swift!", icon: Apple },
  { text: "How do you comfort a JavaScript bug? You console it!", icon: Sofa },
  { text: "Why was the CSS developer so good at gardening? They had great root selectors!", icon: Sprout },
  { text: "What's a programmer's least favorite song? 'Handlebars' - they prefer templating engines!", icon: Music },
  { text: "Why did the database administrator leave his wife? She had too many relations!", icon: Heart },
  { text: "What do you call a developer who fixes bugs? A debugger, but also a magician!", icon: Wand2 },
  { text: "Why was the Python programmer so happy? Because life is better when you're not typing semicolons!", icon: Zap },
  { text: "What's a programmer's favorite type of music? Algo-rhythm!", icon: Music },
  { text: "Why do programmers hate nature? It has too many bugs!", icon: Trees },
  { text: "What's the difference between a programmer and a non-programmer? The programmer thinks 99 little bugs in the code is a good start!", icon: BugIcon },
  { text: "Why was the function so sad? It had no purpose!", icon: Frown },
  { text: "What do you call a developer who can't remember their own code? A victim of codenesia!", icon: Brain },
  { text: "Programming is like sex. One mistake and you have to support it for the rest of your life.", icon: Heart },
  { text: "Debugging is like being the detective in a crime movie where you’re also the murderer.", icon: Brain },
  { text: "What’s the first step in understanding Recursion? To understand recursion, you have to first understand recursion.", icon: Brain },
  { text: "Life of a programmer 'It doesn't work.... why?' - 'It works..... Why?'", icon: Trees },
  { text: "It works on my machine", icon: Monitor },
  { text: "In case of fire, Git commit, Git push, exit building", icon: Monitor },
  { text: "Programer's life: Coffee > Code > Repeat", icon: Monitor },
  { text: "Programmer - /'pro'-'gra'-'mer'| noun | an organism that turns coffee into code", icon: Wand2 },
];

export function Footer() {
  const [currentJoke, setCurrentJoke] = useState<{text: string, icon: React.ComponentType<{size?: number}>}>({text: "", icon: Bug});

  const getRandomJoke = () => {
    const randomIndex = Math.floor(Math.random() * devJokes.length);
    return devJokes[randomIndex];
  };

  const refreshJoke = () => {
    setCurrentJoke(getRandomJoke());
  };

  useEffect(() => {
    setCurrentJoke(getRandomJoke());

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        setCurrentJoke(getRandomJoke());
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const socialLinks = [
    { icon: GitBranch, href: siteData.profile.github, label: "GitHub" },
    { icon: Mail, href: `mailto:${siteData.profile.email}`, label: "Email" },
  ];

  return (
    <footer className="relative z-10 border-t border-white/10 bg-white/[0.02] backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-semibold text-white">
              {siteData.profile.firstName}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {siteData.profile.tagline}
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/15 bg-white/5 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            <h4 className="text-lg font-medium text-white">Get in Touch</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <Mail size={16} className="text-slate-400" />
                <span>{siteData.profile.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <Phone size={16} className="text-slate-400" />
                <span>{siteData.profile.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <MapPin size={16} className="text-slate-400" />
                <span>{siteData.profile.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Developer Joke Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            <h4 className="text-lg font-medium text-white flex items-center gap-2">
              Dev Humor <Laptop size={18} />
            </h4>
            <div className="rounded-lg border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
              <div className="flex items-start gap-3">
                <div className="mt-1 text-cyan-400">
                  {React.createElement(currentJoke.icon, { size: 16 })}
                </div>
                <p className="text-sm text-slate-300 italic leading-relaxed flex-1">
                  "{currentJoke.text}"
                </p>
              </div>
              <button
                onClick={refreshJoke}
                className="mt-3 text-xs text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-1 group cursor-pointer"
                aria-label="Get a new joke"
              >
                <RefreshCw size={12} className="group-hover:rotate-180 transition-transform duration-500" />
                <span>Click here for a new joke!</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 border-t border-white/10 pt-8 text-center"
        >
          <p className="text-xs text-slate-400 flex items-center justify-center gap-1">
            <Coffee size={12} />
            © {new Date().getFullYear()} {siteData.profile.name}. Built with passion, coffee, and lots of debugging.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}