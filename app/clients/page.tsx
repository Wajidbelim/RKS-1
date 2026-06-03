import type { Metadata } from "next";
import Link from "next/link";
import {
  Users, Calendar, Building2, Clock, Trophy, Star, Newspaper, Zap,
  Award, Globe, ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Experience & Clients | Royal Kings Securities (RKS)",
  description:
    "RKS experience: 1000+ staff deployed, 100+ events managed for Rajasthan Royals, Dainik Bhaskar, Mahindra, TEDx and more.",
};

const stats = [
  { icon: Users, value: "1000+", label: "Staff Deployed", desc: "Trained professionals across India" },
  { icon: Calendar, value: "100+", label: "Events Managed", desc: "Corporate, sports & cultural" },
  { icon: Building2, value: "50+", label: "Corporate Clients", desc: "Trusted nationwide brands" },
  { icon: Clock, value: "24/7", label: "Support", desc: "Round-the-clock operations" },
];

const clients = [
  { name: "Dainik Bhaskar", category: "Media", icon: Newspaper, desc: "Leading Hindi newspaper group — corporate security." },
  { name: "Rajasthan Royals", category: "Sports", icon: Trophy, desc: "IPL cricket team — event security & personnel." },
  { name: "SSPARK", category: "Corporate", icon: Zap, desc: "Corporate security and facility staffing." },
  { name: "Legends League", category: "Sports", icon: Star, desc: "Premier cricket league — complete event security." },
  { name: "Uttarakhand Premier League", category: "Sports", icon: Trophy, desc: "State cricket league — security and management." },
  { name: "TEDx", category: "Events", icon: Globe, desc: "TEDx event security — crowd management & access." },
  { name: "Ajit Bhawan", category: "Hospitality", icon: Building2, desc: "Heritage palace hotel — security & hospitality staff." },
  { name: "Suryagarh", category: "Hospitality", icon: Building2, desc: "Luxury heritage property — guards, housekeeping." },
  { name: "SSPPL Solar Plant", category: "Industrial", icon: Zap, desc: "Solar energy facility — perimeter & industrial security." },
  { name: "Mahindra", category: "Automotive", icon: Award, desc: "Corporate security and manpower solutions." },
  { name: "SG Mart", category: "Retail", icon: Building2, desc: "Retail chain — comprehensive security deployment." },
  { name: "The Jaipur Dialogues", category: "Events", icon: Globe, desc: "Cultural event — complete security management." },
];

const timeline = [
  { year: "2018", title: "Founded", desc: "Royal Kings Securities established in Jaipur, Rajasthan with a core team of 20 professionals." },
  { year: "2019", title: "First Major Event", desc: "Successfully managed security for a 10,000-attendee corporate event — earning our first marquee reference." },
  { year: "2020", title: "Sports Partnership", desc: "Partnered with Rajasthan Royals IPL team for event security and personnel management." },
  { year: "2021", title: "Pan-India Expansion", desc: "Expanded operations beyond Rajasthan to Uttarakhand, Delhi NCR and Gujarat." },
  { year: "2022", title: "500+ Staff Milestone", desc: "Crossed 500 active deployed staff with clients across hospitality, retail and industrial sectors." },
  { year: "2024", title: "1000+ Staff & 50+ Clients", desc: "Reached 1000+ deployed personnel and 50+ active corporate clients across India." },
];

export default function ClientsPage() {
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
          <p className="section-subtitle">Our Portfolio</p>
          <h1 className="section-title mb-4">
            Experience &amp; <span className="text-gradient-gold">Clients</span>
          </h1>
          <div className="gold-divider" />
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Trusted by India&apos;s leading brands, sports leagues and hospitality establishments.
            Our track record speaks for itself.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-navy-900 border-y border-gold-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="stat-card group text-center">
                  <div className="w-12 h-12 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center mx-auto mb-3 group-hover:bg-gold-500/20 transition-colors">
                    <Icon className="w-6 h-6 text-gold-400" />
                  </div>
                  <div className="font-display text-4xl font-bold text-gold-400 mb-1">{stat.value}</div>
                  <div className="text-white font-semibold text-sm mb-1">{stat.label}</div>
                  <div className="text-white/40 text-xs">{stat.desc}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Grid */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-subtitle">Worked With</p>
            <h2 className="section-title">Our <span className="text-gradient-gold">Valued Clients</span></h2>
            <div className="gold-divider" />
            <p className="text-white/60 max-w-xl mx-auto">
              From IPL franchises and media giants to luxury hotels and solar energy plants — we&apos;ve
              delivered trusted security for India&apos;s most prominent organizations.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {clients.map((client) => {
              const Icon = client.icon;
              return (
                <div
                  key={client.name}
                  className="group card-dark p-5 hover:border-gold-500/50 hover:shadow-gold hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-sm bg-gold-500/10 border border-gold-500/20 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-gold-400" />
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold text-white leading-tight">{client.name}</h3>
                      <span className="text-[10px] text-gold-400/70 uppercase tracking-wider">{client.category}</span>
                    </div>
                  </div>
                  <p className="text-white/50 text-xs leading-relaxed">{client.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-navy-900 overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-subtitle">Our Journey</p>
            <h2 className="section-title">Company <span className="text-gradient-gold">Timeline</span></h2>
            <div className="gold-divider" />
          </div>

          <div className="relative">
            {/* Center line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-gold-500 to-transparent" />

            <div className="space-y-10">
              {timeline.map((item, i) => (
                <div
                  key={item.year}
                  className={`relative flex flex-col md:flex-row gap-6 md:gap-12 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  {/* Content */}
                  <div className={`md:w-1/2 ${i % 2 === 0 ? "md:text-right md:pr-10" : "md:pl-10"} pl-16 md:pl-auto`}>
                    <div className="card-dark p-5 hover:border-gold-500/40 transition-all">
                      <span className="text-gold-400 text-xs font-bold uppercase tracking-widest">{item.year}</span>
                      <h3 className="font-display text-lg font-bold text-white mt-1 mb-2">{item.title}</h3>
                      <p className="text-white/55 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>

                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 top-6 w-4 h-4 rounded-full bg-gold-400 border-2 border-navy-900 md:-translate-x-1/2 z-10" />

                  {/* Spacer for opposite side */}
                  <div className="hidden md:block md:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-navy-950 border-t border-gold-500/20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Join Our <span className="text-gradient-gold">Growing Client Family</span>
          </h2>
          <p className="text-white/60 mb-8">
            Over 50 companies trust Royal Kings Securities for their security and manpower needs.
          </p>
          <Link href="/contact" className="btn-primary">
            Get Started Today <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
