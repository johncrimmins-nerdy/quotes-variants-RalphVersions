'use client';

import type { SubjectConfig } from './subject-data';
import { TrendingUp, GraduationCap } from 'lucide-react';

interface ResultsGalleryProps {
  subject: SubjectConfig;
}

export default function ResultsGallery({ subject }: ResultsGalleryProps) {
  return (
    <section className="py-16 md:py-20 px-5 md:px-[60px]">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-[1.8rem] md:text-[2.4rem] font-black text-[#0f2744] leading-tight mb-4">
            Real{' '}
            <span className="bg-gradient-to-r from-[#7c3aed] to-[#ec4899] bg-clip-text text-transparent">
              Student Results
            </span>
          </h2>
          <p className="text-[#64748b] text-lg max-w-2xl mx-auto">
            See the score improvements our {subject.name.toLowerCase()} students achieve with expert 1:1 tutoring.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {subject.results.map((result, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 border border-[#e2e8f0] shadow-[0_4px_15px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-[5px] hover:shadow-[0_15px_40px_rgba(0,0,0,0.1)]"
            >
              {/* Student Avatar & Name */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#7c3aed] to-[#ec4899] flex items-center justify-center">
                  <span className="text-white font-bold text-lg">{result.name[0]}</span>
                </div>
                <div>
                  <div className="font-bold text-[#0f2744]">{result.name}</div>
                  <div className="text-xs text-[#64748b] flex items-center gap-1">
                    <GraduationCap className="h-3 w-3" />
                    {result.school}
                  </div>
                </div>
              </div>

              {/* Score Improvement */}
              <div className="flex items-center justify-between bg-gradient-to-r from-[#f8fafc] to-[#ecfdf5] rounded-xl p-4">
                <div className="text-center">
                  <div className="text-xs text-[#94a3b8] font-medium mb-1">Before</div>
                  <div className="text-xl font-bold text-[#64748b]">{result.before}</div>
                </div>
                <div className="flex flex-col items-center">
                  <TrendingUp className="h-5 w-5 text-[#10b981] mb-1" />
                  <div className="text-lg font-black text-[#10b981]">{result.gain}</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-[#94a3b8] font-medium mb-1">After</div>
                  <div className="text-xl font-bold text-[#0f2744]">{result.after}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
