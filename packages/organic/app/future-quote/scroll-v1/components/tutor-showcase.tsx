'use client';

import { Star, Users, TrendingUp } from 'lucide-react';
import type { SubjectConfig } from './subject-data';

interface TutorShowcaseProps {
  subject: SubjectConfig;
}

export default function TutorShowcase({ subject }: TutorShowcaseProps) {
  return (
    <section className="bg-white px-5 py-16 md:px-[60px]">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-12 text-center">
          <p className="mb-3 text-[13px] font-bold uppercase tracking-[2px] text-[#7c3aed]">
            Meet Your Experts
          </p>
          <h2 className="mb-4 text-[2rem] font-extrabold text-[#0f2744] md:text-[2.5rem]">
            Top {subject.name} Tutors Ready For You
          </h2>
          <p className="mx-auto max-w-[600px] text-[1.05rem] text-[#64748b]">
            Every tutor is hand-selected, rigorously vetted, and proven to deliver results.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {subject.tutorShowcase.map((tutor, i) => (
            <div
              key={i}
              className="group rounded-2xl border border-[#e2e8f0] bg-white p-6 shadow-sm transition-all hover:-translate-y-[5px] hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
            >
              {/* Avatar */}
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#7c3aed] to-[#a78bfa] text-3xl text-white">
                👩‍🏫
              </div>

              {/* Name & Credential */}
              <h3 className="mb-1 text-center text-base font-bold text-[#0f2744]">
                {tutor.name}
              </h3>
              <p className="mb-3 text-center text-[13px] text-[#64748b]">
                {tutor.credential}
              </p>

              {/* Stat Badge */}
              <div className="mx-auto mb-4 w-fit rounded-full bg-gradient-to-br from-[#7c3aed] to-[#a78bfa] px-4 py-[6px] text-center text-[12px] font-bold text-white">
                {tutor.stat}
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-2 gap-3 border-t border-[#e2e8f0] pt-4">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#64748b]" />
                  <div>
                    <p className="text-sm font-bold text-[#0f2744]">{tutor.students}</p>
                    <p className="text-[10px] text-[#94a3b8]">Students</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-[#10b981]" />
                  <div>
                    <p className="text-sm font-bold text-[#10b981]">{tutor.avgGain}</p>
                    <p className="text-[10px] text-[#94a3b8]">Avg Gain</p>
                  </div>
                </div>
              </div>

              {/* Rating */}
              <div className="mt-3 flex items-center justify-center gap-1">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="h-3 w-3 fill-[#f59e0b] text-[#f59e0b]" />
                ))}
                <span className="ml-1 text-[11px] text-[#64748b]">5.0</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
