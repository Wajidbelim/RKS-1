"use client";

import Link from "next/link";
import {
  Shield,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  ArrowRight,
} from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Clients & Experience", href: "/clients" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
];

const services = [
  "Security Guards",
  "PSO / Bodyguard",
  "Event Security",
  "Bouncers",
  "Housekeeping",
  "Valet Drivers",
  "Gunman Services",
  "Facility Management",
];

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-white/10">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 flex items-center justify-center bg-gold-500/20 rounded-full">
                <Shield className="w-5 h-5 text-gold-400" />
              </div>
              <div>
                <div className="font-display text-xl font-bold text-gold-400">RKS</div>
                <div className="text-[10px] text-white/50 uppercase tracking-widest">Royal Kings Securities</div>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Professional manpower and security solutions company providing highly trained security personnel across India.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-full border border-white/20 text-white/50 hover:border-gold-400 hover:text-gold-400 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-gold-400" />
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 text-sm text-white/60 hover:text-gold-400 transition-colors group"
                  >
                    <ArrowRight className="w-3 h-3 text-gold-500 group-hover:translate-x-1 transition-transform" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-gold-400" />
              Our Services
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="flex items-center gap-2 text-sm text-white/60 hover:text-gold-400 transition-colors group"
                  >
                    <ArrowRight className="w-3 h-3 text-gold-500 group-hover:translate-x-1 transition-transform" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-gold-400" />
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
                <div>
                  <a href="tel:+919983831205" className="text-sm text-white/70 hover:text-gold-400 transition-colors block">
                    +91 99838 31205
                  </a>
                  <span className="text-xs text-white/40">24/7 Available</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
                <a href="mailto:info@royalkingssecurities.com" className="text-sm text-white/70 hover:text-gold-400 transition-colors">
                  info@royalkingssecurities.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-white/60">
                  Jaipur, Rajasthan, India
                </span>
              </li>
            </ul>
            <div className="mt-6">
              <Link href="/contact" className="btn-primary text-xs py-2.5 px-5 inline-flex">
                Get a Free Quote
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40 text-center sm:text-left">
            © {new Date().getFullYear()} Royal Kings Securities. All Rights Reserved.
          </p>
          <p className="text-xs text-white/30">
            Protecting India&apos;s Businesses &amp; Events Since 2018
          </p>
        </div>
      </div>
    </footer>
  );
}
