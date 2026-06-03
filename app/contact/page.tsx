import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle, ArrowRight, Clock } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import FAQSection from "@/components/contact/FAQSection";

export const metadata: Metadata = {
  title: "Contact Us | Royal Kings Securities (RKS)",
  description:
    "Contact Royal Kings Securities for security guard services, PSO, event security, bouncers and more. Call +91 99838 31205 or send us an enquiry.",
};

const contactDetails = [
  {
    icon: Phone,
    title: "Phone",
    value: "+91 99838 31205",
    sub: "Call us anytime",
    href: "tel:+919983831205",
    cta: "Call Now",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "+91 99838 31205",
    sub: "Quick chat for fast response",
    href: "https://wa.me/919983831205",
    cta: "WhatsApp Us",
  },
  {
    icon: Mail,
    title: "Email",
    value: "info@royalkingssecurities.com",
    sub: "Expect reply within 24 hours",
    href: "mailto:info@royalkingssecurities.com",
    cta: "Send Email",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Jaipur, Rajasthan",
    sub: "Pan-India operations",
    href: "#map",
    cta: "View Map",
  },
];

export default function ContactPage() {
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
          <p className="section-subtitle">Get in Touch</p>
          <h1 className="section-title mb-4">
            Contact <span className="text-gradient-gold">Royal Kings Securities</span>
          </h1>
          <div className="gold-divider" />
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Ready to secure your business, event or property? Our team is available 24/7. Reach
            out and we&apos;ll respond within hours.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-14 bg-navy-900 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactDetails.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.title}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group card-dark p-6 hover:border-gold-500/50 hover:shadow-gold hover:-translate-y-1 transition-all duration-300 block"
                >
                  <div className="w-12 h-12 rounded-sm bg-gold-500/10 border border-gold-500/20 flex items-center justify-center mb-4 group-hover:bg-gold-500/20 transition-colors">
                    <Icon className="w-6 h-6 text-gold-400" />
                  </div>
                  <h3 className="font-display text-sm font-bold text-white/60 uppercase tracking-wider mb-1">
                    {item.title}
                  </h3>
                  <p className="text-white font-semibold text-sm mb-1 break-all">{item.value}</p>
                  <p className="text-white/40 text-xs mb-3">{item.sub}</p>
                  <span className="inline-flex items-center gap-1 text-gold-400 text-xs font-semibold">
                    {item.cta} <ArrowRight className="w-3 h-3" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>

            {/* Sidebar Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Office Hours */}
              <div className="card-dark p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-sm bg-gold-500/10 border border-gold-500/20 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-gold-400" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">Office Hours</h3>
                </div>
                <div className="space-y-3">
                  {[
                    { day: "Monday – Friday", time: "9:00 AM – 7:00 PM" },
                    { day: "Saturday", time: "9:00 AM – 5:00 PM" },
                    { day: "Sunday", time: "Emergency only" },
                    { day: "Operations", time: "24/7 Available" },
                  ].map((row) => (
                    <div key={row.day} className="flex justify-between text-sm">
                      <span className="text-white/50">{row.day}</span>
                      <span className="text-gold-400 font-medium">{row.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="card-dark p-6 space-y-3">
                <h3 className="font-display text-lg font-semibold text-white mb-4">Quick Actions</h3>
                <a
                  href="tel:+919983831205"
                  id="contact-call-btn"
                  className="flex items-center gap-3 w-full p-3 bg-gold-500/10 border border-gold-500/20 rounded-sm hover:bg-gold-500/20 transition-colors group"
                >
                  <Phone className="w-5 h-5 text-gold-400" />
                  <div>
                    <div className="text-white text-sm font-semibold">Call Now</div>
                    <div className="text-white/50 text-xs">+91 99838 31205</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gold-400 ml-auto group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="https://wa.me/919983831205?text=Hello%20Royal%20Kings%20Securities%2C%20I%20would%20like%20to%20enquire%20about%20your%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-whatsapp-btn"
                  className="flex items-center gap-3 w-full p-3 bg-green-500/10 border border-green-500/20 rounded-sm hover:bg-green-500/20 transition-colors group"
                >
                  <MessageCircle className="w-5 h-5 text-green-400" />
                  <div>
                    <div className="text-white text-sm font-semibold">WhatsApp Chat</div>
                    <div className="text-white/50 text-xs">Quick response guaranteed</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-green-400 ml-auto group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              {/* Services quick list */}
              <div className="card-dark p-6">
                <h3 className="font-display text-lg font-semibold text-white mb-4">Our Services</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Security Guards", "PSO", "Bouncers", "Gunman",
                    "Event Security", "Housekeeping", "Valet", "Porter",
                    "Labour", "Escort Team", "Electrician", "Plumber",
                  ].map((svc) => (
                    <span
                      key={svc}
                      className="text-xs px-3 py-1.5 bg-white/5 border border-white/10 rounded-sm text-white/60 hover:border-gold-400/40 hover:text-gold-400 transition-colors cursor-default"
                    >
                      {svc}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section id="map" className="py-10 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative h-72 rounded-lg overflow-hidden border border-white/10">
            <div className="absolute inset-0 bg-navy-800 flex flex-col items-center justify-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center">
                <MapPin className="w-8 h-8 text-gold-400" />
              </div>
              <div className="text-center">
                <p className="text-white font-semibold text-lg">Royal Kings Securities</p>
                <p className="text-white/50 text-sm">Jaipur, Rajasthan, India</p>
              </div>
              <a
                href="https://maps.google.com/?q=Jaipur,Rajasthan,India"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline text-xs py-2 px-5"
              >
                Open in Google Maps <ArrowRight className="w-3 h-3" />
              </a>
            </div>
            {/* Decorative grid */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(201,168,76,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.3) 1px, transparent 1px)",
                backgroundSize: "30px 30px",
              }}
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection />
    </div>
  );
}
