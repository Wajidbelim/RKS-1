"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Shield, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Clients", href: "/clients" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "nav-glass shadow-navy" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <div className="absolute inset-0 bg-gold-500/20 rounded-full group-hover:bg-gold-500/30 transition-colors" />
              <Shield className="w-6 h-6 text-gold-400 relative z-10" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-xl font-bold text-gold-400 tracking-wide">
                RKS
              </span>
              <span className="text-[10px] text-white/60 uppercase tracking-[0.2em] font-medium">
                Royal Kings Securities
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-200 rounded-sm group",
                  pathname === link.href
                    ? "text-gold-400"
                    : "text-white/80 hover:text-gold-300"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gold-400 transition-all duration-300",
                    pathname === link.href ? "w-full" : "w-0 group-hover:w-3/4"
                  )}
                />
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+919983831205"
              className="flex items-center gap-2 text-sm text-white/70 hover:text-gold-400 transition-colors"
            >
              <Phone className="w-4 h-4" />
              +91 99838 31205
            </a>
            <Link href="/contact" className="btn-primary text-xs py-2.5 px-5">
              Get Quote
            </Link>
          </div>

          {/* Hamburger */}
          <button
            id="mobile-menu-toggle"
            className="lg:hidden p-2 text-white hover:text-gold-400 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden nav-glass border-t border-gold-500/20"
          >
            <div className="px-4 py-6 space-y-2">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "block px-4 py-3 rounded-sm text-sm font-medium transition-colors",
                      pathname === link.href
                        ? "text-gold-400 bg-gold-500/10"
                        : "text-white/80 hover:text-gold-400 hover:bg-white/5"
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <a
                  href="tel:+919983831205"
                  className="flex items-center gap-2 px-4 py-3 text-sm text-white/70 hover:text-gold-400 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  +91 99838 31205
                </a>
                <Link href="/contact" className="btn-primary w-full justify-center text-xs">
                  Get a Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
