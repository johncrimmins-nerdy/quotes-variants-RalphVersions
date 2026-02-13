'use client';

import { Star, Quote } from 'lucide-react';
import type { SubjectConfig } from './subject-data';

interface TestimonialsGridProps {
  subject: SubjectConfig;
}

export default function TestimonialsGrid({ subject }: TestimonialsGridProps) {
  return (
    <section className="bg-[#f8fafc] px-5 py-16 md:px-[60px] md:py-20">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-[2rem] font-black text-[#0f2744] md:text-[2.5rem]">
            What Parents Are{' '}
            <span className="bg-gradient-to-br from-[#7c3aed] to-[#ec4899] bg-clip-text text-transparent">
              Saying
            </span>
          </h2>
          <p className="mx-auto max-w-[600px] text-[1.05rem] leading-relaxed text-[#64748b]">
            Real results from real families. Here&apos;s what parents say about their child&apos;s {subject.name.toLowerCase()} tutoring experience.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {subject.testimonials.map((testimonial, i) => (
            <div
              key={i}
              className="group relative rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(0,0,0,0.08)]"
            >
              {/* Quote icon */}
              <Quote className="absolute right-5 top-5 h-8 w-8 text-[#7c3aed] opacity-10" />

              {/* Stars */}
              <div className="mb-4 flex gap-[2px]">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <Star key={j} className="h-[18px] w-[18px] fill-[#f59e0b] text-[#f59e0b]" />
                ))}
              </div>

              {/* Quote text */}
              <p className="mb-5 text-[0.95rem] leading-relaxed text-[#334155]">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Author & result */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-[#0f2744]">{testimonial.name}</div>
                  <div className="text-xs text-[#64748b]">{testimonial.role}</div>
                </div>
                <div className="rounded-full bg-gradient-to-br from-[#ecfdf5] to-[#d1fae5] px-3 py-[6px] text-xs font-bold text-[#059669]">
                  {testimonial.result}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
