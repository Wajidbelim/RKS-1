"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import {
  Shield, UserCheck, Zap, Clock, Star, Award, CheckCircle, Globe,
} from "lucide-react";

const features = [
  {
    icon: UserCheck,
    title: "Verified Personnel",
    desc: "All our staff undergo thorough background verification, police checks, and identity validation before deployment.",
  },
  {
    icon: Shield,
    title: "Trained Professionals",
    desc: "Rigorous training programs covering physical fitness, communication, legal awareness and emergency protocols.",
  },
  {
    icon: Zap,
    title: "Quick Deployment",
    desc: "We respond fast — providing trained staff within 24–48 hours for urgent requirements across India.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    desc: "Our operations team is available round the clock to address any concerns or emergencies.",
  },
  {
    icon: Star,
    title: "Proven Track Record",
    desc: "Trusted by top-tier clients including Rajasthan Royals, Dainik Bhaskar, Mahindra and TEDx events.",
  },
  {
    icon: Globe,
    title: "Pan-India Coverage",
    desc: "With networks across multiple states, we provide seamless security coverage wherever you need it.",
  },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-24 bg-navy-950 overflow-hidden">
      <div className="orb orb-gold w-96 h-96 top-0 right-0 opacity-5" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-subtitle">Why Choose Us</p>
          <h2 className="section-title">
            The RKS <span className="text-gradient-gold">Advantage</span>
          </h2>
          <div className="gold-divider" />
          <p className="text-white/60 max-w-2xl mx-auto">
            We are not just another security company. We are a trusted partner committed to protecting
            what matters most to you — with professionalism, integrity and excellence.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group card-dark p-6 hover:bg-navy-800 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-sm bg-gold-500/10 border border-gold-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-500/20 group-hover:border-gold-500/40 transition-all">
                    <Icon className="w-6 h-6 text-gold-400" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white mb-2">{feature.title}</h3>
                    <p className="text-white/55 text-sm leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="text-center mt-12"
        >
          <Link href="/about" className="btn-outline">
            Learn More About RKS
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
