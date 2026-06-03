"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export default function CTABanner() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-24 overflow-hidden bg-navy-950">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950" />
      <div className="absolute inset-0 shimmer" />
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,168,76,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.4) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="orb orb-gold w-96 h-96 top-0 right-0 opacity-10" />
      <div className="orb orb-gold w-64 h-64 bottom-0 left-0 opacity-10" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-subtitle mb-4">Ready to Secure Your Business?</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Get a Free Security{" "}
            <span className="text-gradient-gold">Consultation</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto mb-10">
            Contact Royal Kings Securities today. Our security experts will assess your requirements
            and provide a customized solution tailored to your needs and budget.
          </p>
          <div className="flex flex-wrap justify-center gap-5">
            <Link href="/contact" id="cta-get-quote-btn" className="btn-primary">
              Get Free Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="tel:+919983831205" id="cta-call-btn" className="btn-outline">
              <Phone className="w-4 h-4" />
              +91 99838 31205
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-8 mt-14">
            {[
              "ISO Certified Security Training",
              "Police Verified Staff",
              "24/7 Operations Support",
              "Pan-India Deployment",
            ].map((badge) => (
              <div key={badge} className="flex items-center gap-2 text-sm text-white/50">
                <div className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                {badge}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
