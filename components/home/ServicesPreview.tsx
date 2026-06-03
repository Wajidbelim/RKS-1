"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Shield, Users, Star, Zap } from "lucide-react";

const services = [
  {
    icon: Shield,
    title: "Security Guards",
    code: "G",
    desc: "Professional armed and unarmed security guards for residential, commercial and industrial premises.",
    color: "from-blue-900/50 to-navy-900",
  },
  {
    icon: Users,
    title: "Event Security",
    code: "ES",
    desc: "Complete event security solutions — crowd management, access control and VIP protection for any scale.",
    color: "from-gold-900/20 to-navy-900",
  },
  {
    icon: Star,
    title: "PSO / Bodyguard",
    code: "PSO",
    desc: "Highly trained Personal Security Officers for VIPs, executives, and high-net-worth individuals.",
    color: "from-purple-900/30 to-navy-900",
  },
  {
    icon: Zap,
    title: "Bouncer Services",
    code: "B",
    desc: "Professional bouncers for nightclubs, events, venues and private establishments requiring crowd control.",
    color: "from-red-900/20 to-navy-900",
  },
];

export default function ServicesPreview() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-24 bg-navy-900 overflow-hidden">
      <div className="orb orb-gold w-80 h-80 bottom-0 left-0 opacity-5" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="section-subtitle">What We Offer</p>
          <h2 className="section-title">
            Our <span className="text-gradient-gold">Core Services</span>
          </h2>
          <div className="gold-divider" />
          <p className="text-white/60 max-w-xl mx-auto">
            From frontline guards to elite PSOs — Royal Kings Securities delivers trained, verified
            professionals for every security requirement.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`group relative bg-gradient-to-b ${svc.color} border border-white/10 rounded-lg p-6 hover:border-gold-500/40 hover:shadow-gold transition-all duration-400 cursor-pointer`}
              >
                {/* Code badge */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-sm bg-gold-500/10 border border-gold-500/20 flex items-center justify-center">
                  <span className="text-gold-400 text-xs font-bold">{svc.code}</span>
                </div>
                <div className="w-12 h-12 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:bg-gold-500/10 group-hover:border-gold-500/20 transition-all">
                  <Icon className="w-6 h-6 text-gold-400" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white mb-3">{svc.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed mb-4">{svc.desc}</p>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 text-gold-400 text-xs font-semibold uppercase tracking-wide hover:gap-2 transition-all"
                >
                  Learn More <ArrowRight className="w-3 h-3" />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* View all */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <Link href="/services" id="view-all-services-btn" className="btn-primary">
            View All 16 Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
