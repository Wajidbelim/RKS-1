import type { Metadata } from "next";
import Link from "next/link";
import {
  Shield, Car, Package, Sparkles, Accessibility, Users, Zap, Crosshair,
  UserCheck, Eye, Wrench, Plug, Droplets, Building, Star, HardHat, ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Services | Royal Kings Securities (RKS)",
  description:
    "Explore RKS security services — Security Guards, PSOs, Bouncers, Gunmen, Housekeeping, Valet, Event Security and more across India.",
};

const services = [
  {
    code: "G",
    icon: Shield,
    title: "Security Guard",
    desc: "Armed and unarmed security guards for residential complexes, commercial spaces, factories and institutions. Trained in access control, surveillance and emergency response.",
    color: "border-blue-500/30 hover:border-blue-500/60",
    badgeColor: "bg-blue-500/10 text-blue-400",
  },
  {
    code: "VD",
    icon: Car,
    title: "Valet Driver",
    desc: "Professional and courteous valet drivers for luxury hotels, corporate events and high-end establishments. Licensed, trained in vehicle handling and customer service.",
    color: "border-green-500/30 hover:border-green-500/60",
    badgeColor: "bg-green-500/10 text-green-400",
  },
  {
    code: "P",
    icon: Package,
    title: "Porter",
    desc: "Trained porters for hotels, hospitals and corporate offices. Efficient luggage handling, guest assistance and concierge support with professional conduct.",
    color: "border-yellow-500/30 hover:border-yellow-500/60",
    badgeColor: "bg-yellow-500/10 text-yellow-400",
  },
  {
    code: "HK",
    icon: Sparkles,
    title: "House Keeping",
    desc: "Experienced housekeeping staff for hotels, hospitals, offices and residential complexes. Trained in hygiene standards, cleaning protocols and courteous service.",
    color: "border-purple-500/30 hover:border-purple-500/60",
    badgeColor: "bg-purple-500/10 text-purple-400",
  },
  {
    code: "WCB",
    icon: Accessibility,
    title: "Wheel Chair Boys",
    desc: "Compassionate and professionally trained wheelchair assistance personnel for airports, hospitals and events. Focused on patient dignity and safe mobility.",
    color: "border-pink-500/30 hover:border-pink-500/60",
    badgeColor: "bg-pink-500/10 text-pink-400",
  },
  {
    code: "ET",
    icon: Users,
    title: "Escort Team",
    desc: "Professional escort teams for VIP movements, celebrity visits and high-value asset transport. Coordinated, discreet and highly trained in protective escort protocols.",
    color: "border-orange-500/30 hover:border-orange-500/60",
    badgeColor: "bg-orange-500/10 text-orange-400",
  },
  {
    code: "B",
    icon: Zap,
    title: "Bouncer",
    desc: "Professionally trained bouncers for clubs, events and private venues. Expert in crowd control, conflict de-escalation and maintaining order with authority.",
    color: "border-red-500/30 hover:border-red-500/60",
    badgeColor: "bg-red-500/10 text-red-400",
  },
  {
    code: "GM",
    icon: Crosshair,
    title: "Gunman",
    desc: "Licensed and highly trained armed gunmen for high-security requirements. Deployed for VIP protection, cash transit and threat-sensitive environments.",
    color: "border-gray-500/30 hover:border-gray-500/60",
    badgeColor: "bg-gray-500/10 text-gray-400",
  },
  {
    code: "PSO",
    icon: UserCheck,
    title: "PSO (Personal Security Officer)",
    desc: "Elite Personal Security Officers for executives, politicians and high-net-worth individuals. Trained in threat assessment, route planning and close protection techniques.",
    color: "border-gold-500/30 hover:border-gold-500/60",
    badgeColor: "bg-gold-500/10 text-gold-400",
  },
  {
    code: "SH",
    icon: Eye,
    title: "Shadows",
    desc: "Discreet close-protection shadows for sensitive assignments. Trained to blend with the environment while maintaining constant vigilance and protection.",
    color: "border-indigo-500/30 hover:border-indigo-500/60",
    badgeColor: "bg-indigo-500/10 text-indigo-400",
  },
  {
    code: "LB",
    icon: HardHat,
    title: "Labour",
    desc: "Skilled and semi-skilled labour for construction sites, warehouses and industrial facilities. Supervised, safety-trained and performance-monitored.",
    color: "border-amber-500/30 hover:border-amber-500/60",
    badgeColor: "bg-amber-500/10 text-amber-400",
  },
  {
    code: "UT",
    icon: Wrench,
    title: "UT Staff",
    desc: "Multi-skilled utility staff for hotels, hospitals and corporate campuses. Trained in general maintenance, support operations and facility upkeep.",
    color: "border-teal-500/30 hover:border-teal-500/60",
    badgeColor: "bg-teal-500/10 text-teal-400",
  },
  {
    code: "SS",
    icon: Star,
    title: "Service Staff",
    desc: "Professional F&B and event service staff for banquets, conferences and high-end events. Groomed, trained in service etiquette and client interaction.",
    color: "border-cyan-500/30 hover:border-cyan-500/60",
    badgeColor: "bg-cyan-500/10 text-cyan-400",
  },
  {
    code: "EL",
    icon: Plug,
    title: "Electrician",
    desc: "Certified electricians for facility maintenance, event setup and industrial applications. Safety-compliant, licensed and experienced across all electrical systems.",
    color: "border-yellow-400/30 hover:border-yellow-400/60",
    badgeColor: "bg-yellow-400/10 text-yellow-300",
  },
  {
    code: "PL",
    icon: Droplets,
    title: "Plumber",
    desc: "Skilled plumbers for hotels, residential and commercial facilities. Expert in installation, maintenance and emergency plumbing repairs.",
    color: "border-sky-500/30 hover:border-sky-500/60",
    badgeColor: "bg-sky-500/10 text-sky-400",
  },
  {
    code: "ES",
    icon: Building,
    title: "External Security",
    desc: "Perimeter security teams for large campuses, industrial plants and gated communities. Patrol-based security with surveillance monitoring and incident reporting.",
    color: "border-emerald-500/30 hover:border-emerald-500/60",
    badgeColor: "bg-emerald-500/10 text-emerald-400",
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 bg-hero-gradient overflow-hidden">
        <div className="orb orb-gold w-96 h-96 top-0 right-0 opacity-8" />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "linear-gradient(rgba(201,168,76,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="section-subtitle">What We Offer</p>
          <h1 className="section-title mb-4">
            Our <span className="text-gradient-gold">Security Services</span>
          </h1>
          <div className="gold-divider" />
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            16 specialized security and manpower services — all delivered with professionalism,
            discipline and unwavering commitment to your safety.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((svc, i) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.code}
                  className={`group card-dark ${svc.color} p-6 transition-all duration-300 hover:shadow-gold hover:-translate-y-2`}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-sm bg-gold-500/10 border border-gold-500/20 flex items-center justify-center group-hover:bg-gold-500/20 transition-colors">
                      <Icon className="w-6 h-6 text-gold-400" />
                    </div>
                    <span className={`text-xs font-bold px-2 py-1 rounded-sm ${svc.badgeColor} border border-current/20`}>
                      {svc.code}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white mb-3">{svc.title}</h3>
                  <p className="text-white/55 text-sm leading-relaxed mb-5">{svc.desc}</p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-gold-400 text-xs font-semibold uppercase tracking-wide hover:gap-2.5 transition-all group/link"
                  >
                    Enquire Now
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-navy-900 border-t border-gold-500/20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Need a Custom <span className="text-gradient-gold">Security Solution?</span>
          </h2>
          <p className="text-white/60 mb-8">
            We tailor our services to your specific requirements. Contact us for a free consultation
            and quote.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-primary">Get Free Quote <ArrowRight className="w-4 h-4" /></Link>
            <a href="tel:+919983831205" className="btn-outline">Call +91 99838 31205</a>
          </div>
        </div>
      </section>
    </div>
  );
}
