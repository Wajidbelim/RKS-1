import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Shield, Eye, Target, CheckCircle, Users, Clock, Zap, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Royal Kings Securities (RKS)",
  description:
    "Learn about Royal Kings Securities — our mission, vision and why we are India's trusted security manpower provider.",
};

const values = [
  { icon: Shield, title: "Integrity", desc: "We operate with the highest ethical standards in every engagement." },
  { icon: Award, title: "Excellence", desc: "Continuous training and improvement define our service quality." },
  { icon: Users, title: "Teamwork", desc: "Our guards work as a cohesive unit for maximum effectiveness." },
  { icon: Clock, title: "Reliability", desc: "Consistent, punctual and dependable service — always." },
];

const whyUs = [
  { icon: CheckCircle, title: "Trained Staff", desc: "All personnel undergo intensive physical and tactical training programs." },
  { icon: Shield, title: "Verified Personnel", desc: "100% background-verified with police clearance and identity checks." },
  { icon: Clock, title: "24/7 Support", desc: "Our team is reachable around the clock for any security need." },
  { icon: Zap, title: "Quick Deployment", desc: "Staff deployed within 24–48 hours across all Indian cities." },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-28 bg-hero-gradient overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image src="/images/team_guards.png" alt="RKS Security Team" fill className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 to-navy-950/60" />
        </div>
        <div className="orb orb-gold w-96 h-96 top-0 right-1/4 opacity-8" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="section-subtitle">Who We Are</p>
          <h1 className="section-title max-w-3xl mb-6">
            About <span className="text-gradient-gold">Royal Kings Securities</span>
          </h1>
          <div className="w-20 h-0.5 bg-gradient-to-r from-gold-500 to-gold-300 mb-8" />
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed">
            Royal Kings Securities is a professional manpower and security solutions company providing
            highly trained security personnel, housekeeping staff, event security teams, PSOs, gunmen,
            bouncers and facility management services across India.
          </p>
        </div>
      </section>

      {/* Company Description */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-subtitle">Our Story</p>
              <h2 className="section-title mb-6">
                Protecting India&apos;s{" "}
                <span className="text-gradient-gold">Businesses &amp; Events</span>
              </h2>
              <div className="space-y-4 text-white/65 leading-relaxed">
                <p>
                  Founded with a vision to transform the security industry in India, Royal Kings Securities
                  has grown into a trusted name across corporates, hospitality, sports and entertainment sectors.
                </p>
                <p>
                  We believe security is not just about physical presence — it is about intelligent deployment,
                  professional conduct and continuous readiness. Our guards are trained not just to stand guard
                  but to actively protect and respond.
                </p>
                <p>
                  From managing large-scale events for the Rajasthan Royals to providing housekeeping staff
                  for heritage palace hotels, we bring the same level of dedication and professionalism to
                  every assignment.
                </p>
              </div>
              <div className="mt-8 flex gap-4">
                <Link href="/services" className="btn-primary">View Our Services</Link>
                <Link href="/contact" className="btn-outline">Contact Us</Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-lg overflow-hidden shadow-gold-lg">
                <Image
                  src="/images/team_guards.png"
                  alt="Royal Kings Securities Team"
                  width={600}
                  height={450}
                  className="w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-6 -left-6 bg-gold-500 text-navy-950 px-6 py-4 rounded-sm shadow-gold">
                <div className="font-display text-3xl font-bold">8+</div>
                <div className="text-xs font-semibold uppercase tracking-wider">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-subtitle">Our Direction</p>
            <h2 className="section-title">Mission &amp; <span className="text-gradient-gold">Vision</span></h2>
            <div className="gold-divider" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="relative card-dark p-8 group hover:border-gold-500/50 transition-all">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold-500 to-gold-300 rounded-t-lg" />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-sm bg-gold-500/10 border border-gold-500/20 flex items-center justify-center">
                  <Target className="w-6 h-6 text-gold-400" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white">Our Mission</h3>
              </div>
              <p className="text-white/65 leading-relaxed">
                To provide India&apos;s most reliable, professional and ethical security manpower solutions
                — deploying trained, verified personnel who uphold the safety and dignity of every client,
                premises and event they protect. We are committed to building a security workforce that is
                disciplined, responsive and trusted nationwide.
              </p>
            </div>
            {/* Vision */}
            <div className="relative card-dark p-8 group hover:border-gold-500/50 transition-all">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold-500 to-gold-300 rounded-t-lg" />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-sm bg-gold-500/10 border border-gold-500/20 flex items-center justify-center">
                  <Eye className="w-6 h-6 text-gold-400" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white">Our Vision</h3>
              </div>
              <p className="text-white/65 leading-relaxed">
                To become India&apos;s number one integrated security and manpower solutions brand — recognized
                for our uncompromising standards, innovative deployment strategies and contribution to
                creating a safer business environment. We envision a future where every corporate, event
                and institution in India has access to world-class security personnel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-subtitle">The RKS Edge</p>
            <h2 className="section-title">Why Choose <span className="text-gradient-gold">RKS</span></h2>
            <div className="gold-divider" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card-dark p-6 text-center group hover:border-gold-500/40 hover:bg-navy-800 transition-all">
                  <div className="w-14 h-14 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-gold-500/20 transition-colors">
                    <Icon className="w-7 h-7 text-gold-400" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white mb-3">{item.title}</h3>
                  <p className="text-white/55 text-sm leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-subtitle">What We Stand For</p>
            <h2 className="section-title">Our Core <span className="text-gradient-gold">Values</span></h2>
            <div className="gold-divider" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, i) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="relative card-dark p-6 text-center group hover:border-gold-500/40 transition-all"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-navy-950" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-2">{val.title}</h3>
                  <p className="text-white/55 text-sm leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
