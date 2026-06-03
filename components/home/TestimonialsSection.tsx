"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Arjun Sharma",
    role: "Event Director, Legends League Cricket",
    rating: 5,
    text: "Royal Kings Securities provided exceptional event security for our premier cricket tournament. Their team was professional, disciplined and handled crowd management flawlessly. Highly recommended for large-scale sporting events.",
  },
  {
    name: "Priya Mehta",
    role: "Operations Head, Rajasthan Royals",
    rating: 5,
    text: "We have worked with RKS for multiple IPL-related events. Their security personnel are well-trained, punctual and maintain highest professional standards. The team's coordination during high-pressure situations is commendable.",
  },
  {
    name: "Vikram Rathore",
    role: "General Manager, Suryagarh Palace",
    rating: 5,
    text: "Our hotel's security requirements are very specific and RKS delivers every time. Their staff blends seamlessly with our luxury environment while maintaining strict security protocols. An invaluable partner for us.",
  },
  {
    name: "Sandeep Gupta",
    role: "CEO, SG Mart",
    rating: 5,
    text: "RKS handles all security for our retail chain. Response time is excellent, staff is well-behaved and professionally trained. We've seen a significant drop in security incidents since partnering with Royal Kings Securities.",
  },
  {
    name: "Meera Joshi",
    role: "TEDx Jaipur Organizer",
    rating: 5,
    text: "The RKS team managed our TEDx event security seamlessly. From access control to VIP escort, everything was handled with utmost professionalism. The audience had a safe and enjoyable experience throughout.",
  },
];

export default function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  return (
    <section ref={ref} className="relative py-24 bg-navy-900 overflow-hidden">
      <div className="orb orb-gold w-96 h-96 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-subtitle">Client Testimonials</p>
          <h2 className="section-title">
            What Our <span className="text-gradient-gold">Clients Say</span>
          </h2>
          <div className="gold-divider" />
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
                className="testimonial-card"
              >
                <Quote className="absolute top-6 right-6 w-8 h-8 text-gold-500/20" />
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold-400 fill-gold-400" />
                  ))}
                </div>
                <p className="text-white/80 text-lg leading-relaxed mb-6 italic">
                  &ldquo;{testimonials[current].text}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold-500/20 border border-gold-500/30 flex items-center justify-center">
                    <span className="text-gold-400 font-bold text-lg">
                      {testimonials[current].name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="text-white font-semibold">{testimonials[current].name}</div>
                    <div className="text-gold-400/70 text-sm">{testimonials[current].role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="flex items-center justify-between mt-8">
              <button
                onClick={prev}
                id="testimonial-prev-btn"
                className="w-11 h-11 rounded-full border border-gold-500/30 flex items-center justify-center text-gold-400 hover:bg-gold-500/10 transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === current ? "w-8 bg-gold-400" : "w-1.5 bg-white/30"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                id="testimonial-next-btn"
                className="w-11 h-11 rounded-full border border-gold-500/30 flex items-center justify-center text-gold-400 hover:bg-gold-500/10 transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
