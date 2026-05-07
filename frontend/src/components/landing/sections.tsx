"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, Mic, Search, FileUp, Image, PenTool, Code2, Briefcase } from "lucide-react";

const features = [
  { title: "AI Chat", icon: Sparkles },
  { title: "Voice Assistant", icon: Mic },
  { title: "Smart Search", icon: Search },
  { title: "File Upload", icon: FileUp },
  { title: "Image Understanding", icon: Image },
  { title: "AI Writing", icon: PenTool },
  { title: "Coding Assistant", icon: Code2 },
  { title: "Productivity Tools", icon: Briefcase }
];

export default function LandingSections() {
  return (
    <main className="min-h-screen bg-brand-softBlack text-white overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-mesh" />
      <section className="relative px-6 py-24 md:py-32 text-center max-w-6xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold leading-tight"
        >
          The Future of <span className="text-brand-yellow">Artificial Intelligence</span>
        </motion.h1>
        <p className="mt-6 text-lg text-gray-300">
          Meet SHAHZAIN AI — your next-generation intelligent assistant.
        </p>
        <div className="mt-10 flex justify-center gap-4 flex-wrap">
          <Link href="/dashboard" className="rounded-full px-6 py-3 bg-brand-yellow text-black shadow-glow hover:scale-105 transition">Start Chatting</Link>
          <a href="#features" className="rounded-full px-6 py-3 glass hover:bg-white/20 transition">Explore Features</a>
        </div>
      </section>

      <section className="relative z-10 px-6 py-12 max-w-6xl mx-auto">
        <p className="text-center text-gray-300">Trusted by creators worldwide</p>
        <div className="grid md:grid-cols-5 gap-4 mt-6">{["Nova","Helix","Quantum","Orbit","Spark"].map(c => <div key={c} className="glass rounded-2xl p-4 text-center">{c}</div>)}</div>
      </section>

      <section id="features" className="relative z-10 px-6 py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6">Features</h2>
        <div className="grid md:grid-cols-4 gap-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return <motion.div whileHover={{ y: -8 }} key={feature.title} className="glass rounded-2xl p-6">
              <p className="text-brand-yellow text-sm">0{index + 1}</p>
              <Icon className="my-3 text-brand-yellow" />
              <h3 className="text-xl">{feature.title}</h3>
            </motion.div>;
          })}
        </div>
      </section>

      <section className="relative z-10 px-6 py-16 max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        <div className="glass p-6 rounded-3xl"><h3 className="text-2xl mb-4">AI Demo</h3><p className="text-gray-300">User: Build a GTM plan for my AI app. AI: Delivered launch timeline, positioning strategy, and campaign outline.</p></div>
        <div className="glass p-6 rounded-3xl"><h3 className="text-2xl mb-4">Testimonials</h3><p>“Feels like the premium future of AI products.”</p><p className="text-gray-400 mt-2">— Founder, StudioOS</p></div>
      </section>

      <section className="relative z-10 px-6 py-16 max-w-6xl mx-auto">
        <h3 className="text-3xl mb-6">Pricing</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {["Free", "Pro", "Enterprise"].map(plan => <div key={plan} className="glass rounded-2xl p-6"><h4 className="text-2xl">{plan}</h4><p className="text-gray-300 mt-2">Advanced AI capabilities for {plan.toLowerCase()} users.</p></div>)}
        </div>
      </section>

      <footer className="relative z-10 px-6 py-12 border-t border-white/15 text-sm text-gray-400 flex flex-wrap gap-4 justify-between">
        <span>© SHAHZAIN AI</span><div className="flex gap-4"><a href="#">Contact</a><a href="#">Terms</a><a href="#">Privacy</a><a href="#">Social</a></div>
      </footer>
    </main>
  );
}
