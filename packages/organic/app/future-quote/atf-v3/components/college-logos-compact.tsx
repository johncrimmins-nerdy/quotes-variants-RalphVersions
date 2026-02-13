'use client';

import type { SubjectConfig } from './subject-data';

interface CollegeLogosCompactProps {
  subject: SubjectConfig;
}

const logos = [
  { name: 'STANFORD', className: 'font-serif italic text-[#8C1515]' },
  { name: 'GEORGIA', className: 'font-serif text-[#BA0C2F]' },
  { name: 'DUKE', className: 'font-serif font-extrabold text-[#003087]' },
  { name: 'CLEMSON', className: 'font-sans font-extrabold text-[#F56600]' },
  { name: 'MICHIGAN', className: 'font-serif text-[#00274C] border-b-2 border-[#FFCB05] pb-0.5' },
  { name: 'TEXAS', className: 'font-serif text-[#BF5700]' },
  { name: 'UCLA', className: 'font-sans font-extrabold tracking-wider text-[#2774AE]' },
  { name: 'NYU', className: 'font-sans font-extrabold text-[#57068c]' },
  { name: 'VANDERBILT', className: 'font-serif italic text-[#866D4B]' },
  { name: 'RICE', className: 'font-serif font-bold text-[#00205B]' },
  { name: 'USC', className: 'font-serif text-[#990000]' },
  { name: 'UNC', className: 'font-serif text-[#7BAFD4]' },
  { name: 'NOTRE DAME', className: 'font-serif text-[#0C2340]' },
  { name: 'NORTHWESTERN', className: 'font-sans tracking-wide text-[#4E2A84]' },
  { name: 'SMU', className: 'font-serif text-[#C8102E]' },
  { name: 'GEORGIA TECH', className: 'font-sans font-extrabold tracking-wide text-[#B3A369]' },
  { name: 'FLORIDA', className: 'font-serif text-[#0021A5]' },
  { name: 'EMORY', className: 'font-serif italic text-[#012169]' },
  { name: 'TULANE', className: 'font-serif text-[#006747]' },
  { name: 'OHIO STATE', className: 'font-sans font-extrabold text-[#BB0000]' },
];

export default function CollegeLogosCompact({ subject }: CollegeLogosCompactProps) {
  return (
    <section className="overflow-hidden bg-[#f8fafc] py-2">
      <p className="mb-2 text-center text-[10px] font-bold uppercase tracking-widest text-[#94a3b8]">
        {subject.collegeLogosLabel}
      </p>
      <div className="relative">
        {/* Fade edges */}
        <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-12 bg-gradient-to-r from-[#f8fafc] to-transparent sm:w-20" />
        <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-12 bg-gradient-to-l from-[#f8fafc] to-transparent sm:w-20" />

        <div className="logos-scroll flex w-max items-center gap-6 sm:gap-10">
          {[...logos, ...logos].map((logo, i) => (
            <span
              key={i}
              className={`flex-shrink-0 whitespace-nowrap text-xs font-bold opacity-80 transition-all hover:scale-105 hover:opacity-100 sm:text-sm ${logo.className}`}
            >
              {logo.name}
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        .logos-scroll {
          animation: scrollLogos 45s linear infinite;
        }
        .logos-scroll:hover {
          animation-play-state: paused;
        }
        @keyframes scrollLogos {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
