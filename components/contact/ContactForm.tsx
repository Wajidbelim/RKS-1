"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, CheckCircle, Loader2 } from "lucide-react";

const serviceOptions = [
  "Security Guard",
  "Valet Driver",
  "Porter",
  "Housekeeping",
  "Wheel Chair Boys",
  "Escort Team",
  "Bouncer",
  "Gunman",
  "PSO (Personal Security Officer)",
  "Shadows",
  "Labour",
  "UT Staff",
  "Service Staff",
  "Electrician",
  "Plumber",
  "External Security",
  "Multiple Services / Custom Package",
];

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  mobile: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  email: z.string().email("Enter a valid email address"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(10, "Message must be at least 10 characters").max(1000),
});

type FormData = z.infer<typeof schema>;

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Form submitted:", data);
    setLoading(false);
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="card-dark p-10 text-center">
        <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-green-400" />
        </div>
        <h3 className="font-display text-2xl font-bold text-white mb-3">
          Enquiry Received!
        </h3>
        <p className="text-white/60 text-sm mb-6">
          Thank you for contacting Royal Kings Securities. Our team will get back to you within
          2–4 business hours.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="btn-outline text-sm py-2.5 px-6"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      id="contact-form"
      onSubmit={handleSubmit(onSubmit)}
      className="card-dark p-8 space-y-6"
    >
      <div className="pb-4 border-b border-white/10">
        <h3 className="font-display text-2xl font-bold text-white">Send an Enquiry</h3>
        <p className="text-white/50 text-sm mt-1">
          Fill the form and we&apos;ll respond within 24 hours
        </p>
      </div>

      {/* Name + Mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-xs text-white/60 font-semibold uppercase tracking-wider mb-2">
            Full Name *
          </label>
          <input
            id="name"
            type="text"
            placeholder="Your full name"
            {...register("name")}
            className={`w-full bg-white/5 border rounded-sm px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-gold-400 transition-colors ${
              errors.name ? "border-red-500/60" : "border-white/20"
            }`}
          />
          {errors.name && (
            <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="mobile" className="block text-xs text-white/60 font-semibold uppercase tracking-wider mb-2">
            Mobile Number *
          </label>
          <input
            id="mobile"
            type="tel"
            placeholder="10-digit mobile number"
            {...register("mobile")}
            className={`w-full bg-white/5 border rounded-sm px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-gold-400 transition-colors ${
              errors.mobile ? "border-red-500/60" : "border-white/20"
            }`}
          />
          {errors.mobile && (
            <p className="text-red-400 text-xs mt-1">{errors.mobile.message}</p>
          )}
        </div>
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-xs text-white/60 font-semibold uppercase tracking-wider mb-2">
          Email Address *
        </label>
        <input
          id="email"
          type="email"
          placeholder="your@email.com"
          {...register("email")}
          className={`w-full bg-white/5 border rounded-sm px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-gold-400 transition-colors ${
            errors.email ? "border-red-500/60" : "border-white/20"
          }`}
        />
        {errors.email && (
          <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
        )}
      </div>

      {/* Service */}
      <div>
        <label htmlFor="service" className="block text-xs text-white/60 font-semibold uppercase tracking-wider mb-2">
          Service Required *
        </label>
        <select
          id="service"
          {...register("service")}
          className={`w-full bg-navy-900 border rounded-sm px-4 py-3 text-white text-sm focus:outline-none focus:border-gold-400 transition-colors appearance-none cursor-pointer ${
            errors.service ? "border-red-500/60" : "border-white/20"
          }`}
        >
          <option value="" className="bg-navy-900">Select a service...</option>
          {serviceOptions.map((svc) => (
            <option key={svc} value={svc} className="bg-navy-900">
              {svc}
            </option>
          ))}
        </select>
        {errors.service && (
          <p className="text-red-400 text-xs mt-1">{errors.service.message}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-xs text-white/60 font-semibold uppercase tracking-wider mb-2">
          Message *
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Describe your security requirements, number of staff needed, location, duration..."
          {...register("message")}
          className={`w-full bg-white/5 border rounded-sm px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-gold-400 transition-colors resize-none ${
            errors.message ? "border-red-500/60" : "border-white/20"
          }`}
        />
        {errors.message && (
          <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>
        )}
      </div>

      {/* Submit */}
      <button
        id="contact-submit-btn"
        type="submit"
        disabled={loading}
        className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            Send Enquiry
            <Send className="w-4 h-4" />
          </>
        )}
      </button>

      <p className="text-white/30 text-xs text-center">
        By submitting this form, you agree to be contacted by our team regarding your security requirements.
      </p>
    </form>
  );
}
