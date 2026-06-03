"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Users, Calendar, Building2, Clock } from "lucide-react";

const stats = [
  { icon: Users, value: "1000+", label: "Staff Deployed", desc: "Trained professionals placed across India" },
  { icon: Calendar, value: "100+", label: "Events Managed", desc: "Corporate, sports and cultural events" },
  { icon: Building2, value: "50+", label: "Corporate Clients", desc: "Trusted by leading companies" },
  { icon: Clock, value: "24/7", label: "Support Available", desc: "Round-the-clock service assurance" },
];

export default function StatsBar() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-16 bg-navy-900 border-y border-gold-500/20 overflow-hidden">
      <div className="absolute inset-0 shimmer" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="stat-card group"
              >
                <div className="flex items-center justify-center mb-3">
                  <div className="w-12 h-12 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center group-hover:bg-gold-500/20 transition-colors">
                    <Icon className="w-6 h-6 text-gold-400" />
                  </div>
                </div>
                <div className="font-display text-4xl font-bold text-gold-400 counter-value mb-1">
                  {stat.value}
                </div>
                <div className="text-white font-semibold text-sm mb-1">{stat.label}</div>
                <div className="text-white/40 text-xs">{stat.desc}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
