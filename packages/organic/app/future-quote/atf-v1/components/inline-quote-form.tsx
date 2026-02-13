'use client';

import { useState } from 'react';
import { ArrowRight, Phone, Mail, User, BookOpen } from 'lucide-react';
import type { SubjectConfig } from './subject-data';

interface InlineQuoteFormProps {
  subject: SubjectConfig;
}

export default function InlineQuoteForm({ subject }: InlineQuoteFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: subject.name,
    phone: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  if (submitted) {
    return (
      <section className="mx-auto max-w-[1200px] px-4 py-3 md:px-8">
        <div className="rounded-2xl bg-gradient-to-br from-[#0f2744] to-[#1e3a5f] px-6 py-6 text-center">
          <div className="mb-2 text-3xl">🎉</div>
          <h3 className="mb-1 text-lg font-bold text-white">
            Thanks! We&apos;ll be in touch shortly.
          </h3>
          <p className="text-sm text-[#94a3b8]">
            A {subject.name} specialist will reach out within 1 business hour.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-3 md:px-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0f2744] to-[#1e3a5f] px-4 py-4 md:px-6 md:py-5">
        <div className="mb-3 text-center">
          <h3 className="text-base font-bold text-white md:text-lg">
            Get Your Free {subject.name} Quote in Minutes
          </h3>
          <p className="text-xs text-[#94a3b8]">
            No commitment required. See pricing and meet your tutor match.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mx-auto max-w-[700px]">
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-3">
            {/* Name */}
            <div className="relative">
              <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748b]" />
              <input
                type="text"
                name="name"
                placeholder={subject.formPlaceholders.name}
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-[#334155] bg-[#1e293b] py-2.5 pl-9 pr-3 text-sm text-white placeholder-[#64748b] outline-none transition-colors focus:border-[#7c3aed] focus:ring-1 focus:ring-[#7c3aed]"
              />
            </div>

            {/* Email */}
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748b]" />
              <input
                type="email"
                name="email"
                placeholder={subject.formPlaceholders.email}
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-[#334155] bg-[#1e293b] py-2.5 pl-9 pr-3 text-sm text-white placeholder-[#64748b] outline-none transition-colors focus:border-[#7c3aed] focus:ring-1 focus:ring-[#7c3aed]"
              />
            </div>

            {/* Subject */}
            <div className="relative">
              <BookOpen className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748b]" />
              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full appearance-none rounded-lg border border-[#334155] bg-[#1e293b] py-2.5 pl-9 pr-3 text-sm text-white outline-none transition-colors focus:border-[#7c3aed] focus:ring-1 focus:ring-[#7c3aed]"
              >
                <option value="SAT Prep">SAT Prep</option>
                <option value="ACT Prep">ACT Prep</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Calculus">Calculus</option>
                <option value="Reading">Reading</option>
              </select>
            </div>

            {/* Phone */}
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748b]" />
              <input
                type="tel"
                name="phone"
                placeholder={subject.formPlaceholders.phone}
                value={formData.phone}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#334155] bg-[#1e293b] py-2.5 pl-9 pr-3 text-sm text-white placeholder-[#64748b] outline-none transition-colors focus:border-[#7c3aed] focus:ring-1 focus:ring-[#7c3aed]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-[#10b981] to-[#059669] px-6 py-3 text-sm font-bold text-white shadow-[0_6px_20px_rgba(16,185,129,0.35)] transition-all hover:-translate-y-[2px] hover:shadow-[0_10px_30px_rgba(16,185,129,0.45)]"
          >
            {subject.ctaText}
            <ArrowRight className="h-4 w-4" />
          </button>

          <p className="mt-2 text-center text-[10px] text-[#64748b]">
            No credit card required. Free consultation. Cancel anytime.
          </p>
        </form>
      </div>
    </section>
  );
}
