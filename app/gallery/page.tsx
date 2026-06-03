import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera } from "lucide-react";

export const metadata: Metadata = {
  title: "Gallery | Royal Kings Securities (RKS)",
  description:
    "View the RKS gallery — professional security guards, event security, bouncers, PSO protection, housekeeping and valet services across India.",
};

const galleryItems = [
  {
    src: "/images/hero_security_guard.png",
    alt: "Professional RKS Security Guard with badge",
    caption: "Security Guards",
    category: "Guard",
    size: "tall",
  },
  {
    src: "/images/team_guards.png",
    alt: "RKS Security Team in formation",
    caption: "Security Team",
    category: "Team",
    size: "wide",
  },
  {
    src: "/images/event_security.png",
    alt: "Event Security Management",
    caption: "Event Security",
    category: "Event",
    size: "normal",
  },
  {
    src: "/images/pso_bodyguard.png",
    alt: "PSO Personal Security Officer",
    caption: "PSO Protection",
    category: "PSO",
    size: "tall",
  },
  {
    src: "/images/housekeeping_staff.png",
    alt: "Professional Housekeeping Staff",
    caption: "Housekeeping",
    category: "HK",
    size: "normal",
  },
  {
    src: "/images/rks_logo.png",
    alt: "Royal Kings Securities RKS Logo",
    caption: "RKS Branding",
    category: "Brand",
    size: "normal",
  },
  {
    src: "/images/hero_security_guard.png",
    alt: "Corporate Security Guard",
    caption: "Corporate Security",
    category: "Corporate",
    size: "wide",
  },
  {
    src: "/images/event_security.png",
    alt: "Hotel Security Personnel",
    caption: "Hotel Security",
    category: "Hotel",
    size: "normal",
  },
];

const categories = ["All", "Guard", "Team", "Event", "PSO", "HK", "Corporate", "Hotel"];

export default function GalleryPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 bg-hero-gradient overflow-hidden">
        <div className="orb orb-gold w-96 h-96 top-0 right-0 opacity-8" />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(201,168,76,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="section-subtitle">Visual Showcase</p>
          <h1 className="section-title mb-4">
            Our <span className="text-gradient-gold">Gallery</span>
          </h1>
          <div className="gold-divider" />
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            A glimpse into the professionalism and dedication of Royal Kings Securities — our people,
            our operations and our commitment to excellence.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-navy-900 border-b border-white/10 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 overflow-x-auto pb-1 scrollbar-none">
            <Camera className="w-4 h-4 text-gold-400 flex-shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm whitespace-nowrap flex-shrink-0 transition-all ${
                  cat === "All"
                    ? "bg-gold-500 text-navy-950"
                    : "border border-white/20 text-white/60 hover:border-gold-400 hover:text-gold-400"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry Gallery */}
      <section className="py-16 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="masonry-grid">
            {galleryItems.map((item, i) => (
              <div
                key={i}
                className="masonry-item group relative overflow-hidden rounded-lg border border-white/10 hover:border-gold-500/50 transition-all duration-300 cursor-pointer"
              >
                <div
                  className={`relative w-full overflow-hidden ${
                    item.size === "tall" ? "h-80" : item.size === "wide" ? "h-52" : "h-60"
                  }`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {/* Caption */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-[10px] text-gold-400 font-semibold uppercase tracking-widest block mb-1">
                      {item.category}
                    </span>
                    <span className="text-white font-semibold text-sm">{item.caption}</span>
                  </div>
                  {/* Category badge */}
                  <div className="absolute top-3 right-3 bg-navy-900/80 backdrop-blur-sm border border-gold-500/30 px-2 py-1 rounded-sm">
                    <span className="text-gold-400 text-[10px] font-bold uppercase">{item.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Note about more images */}
          <div className="mt-12 text-center p-8 border border-dashed border-gold-500/30 rounded-lg">
            <Camera className="w-8 h-8 text-gold-400/50 mx-auto mb-3" />
            <p className="text-white/50 text-sm mb-4">
              More photos available on our social media channels and upon request.
            </p>
            <a
              href="https://wa.me/919983831205"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-sm py-2.5 px-6 inline-flex"
            >
              Request Full Portfolio <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-navy-900 border-t border-gold-500/20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            See RKS in Action at Your{" "}
            <span className="text-gradient-gold">Next Event</span>
          </h2>
          <p className="text-white/60 mb-8">
            Contact us to arrange a site visit or to discuss your security requirements.
          </p>
          <Link href="/contact" className="btn-primary">
            Get in Touch <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
