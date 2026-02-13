'use client';

import type { SubjectConfig } from './subject-data';
import { Check, X, Minus } from 'lucide-react';

interface ComparisonTableProps {
  subject: SubjectConfig;
}

const rows = [
  { key: 'format', label: 'Format' },
  { key: 'accountability', label: 'Accountability' },
  { key: 'personalization', label: 'Personalization' },
  { key: 'guarantee', label: 'Score Guarantee' },
  { key: 'investment', label: 'Investment' },
  { key: 'avgImprovement', label: 'Avg Improvement' },
];

function getValueIndicator(value: string) {
  const lower = value.toLowerCase();
  if (lower === 'none' || lower === 'minimal') {
    return <X className="h-5 w-5 text-[#f87171] mx-auto" />;
  }
  return null;
}

export default function ComparisonTable({ subject }: ComparisonTableProps) {
  const { varsity, competitors } = subject.comparison;

  return (
    <section className="py-16 md:py-20 px-5 md:px-[60px] bg-[#f8fafc]">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-[1.8rem] md:text-[2.4rem] font-black text-[#0f2744] leading-tight mb-4">
            How We{' '}
            <span className="bg-gradient-to-r from-[#7c3aed] to-[#ec4899] bg-clip-text text-transparent">
              Compare
            </span>
          </h2>
          <p className="text-[#64748b] text-lg max-w-2xl mx-auto">
            See why families choose Varsity Tutors over other {subject.name.toLowerCase()} prep options.
          </p>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="text-left py-4 px-6 text-[#64748b] font-semibold text-sm" />
                <th className="py-4 px-6 bg-gradient-to-br from-[#10b981] to-[#059669] text-white font-bold text-sm rounded-t-2xl">
                  Varsity Tutors
                </th>
                {competitors.map((comp) => (
                  <th key={comp.name} className="py-4 px-6 text-[#64748b] font-semibold text-sm bg-white">
                    {comp.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={row.key} className={i % 2 === 0 ? 'bg-white' : 'bg-[#f8fafc]'}>
                  <td className="py-4 px-6 font-semibold text-[#0f2744] text-sm">{row.label}</td>
                  <td className="py-4 px-6 text-center text-sm font-medium text-[#059669] bg-[#ecfdf5]/50 border-x border-[#d1fae5]">
                    {varsity[row.key]}
                  </td>
                  {competitors.map((comp) => (
                    <td key={comp.name} className="py-4 px-6 text-center text-sm text-[#64748b]">
                      {getValueIndicator(comp.values[row.key]) || comp.values[row.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-4">
          {/* Varsity Card */}
          <div className="bg-white rounded-2xl p-6 border-2 border-[#10b981] shadow-[0_4px_20px_rgba(16,185,129,0.15)]">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-gradient-to-br from-[#10b981] to-[#059669] text-white px-3 py-1 rounded-full text-xs font-bold">
                BEST VALUE
              </div>
              <h3 className="font-bold text-[#0f2744]">Varsity Tutors</h3>
            </div>
            {rows.map((row) => (
              <div key={row.key} className="flex justify-between py-2 border-b border-[#e2e8f0] last:border-0">
                <span className="text-sm text-[#64748b]">{row.label}</span>
                <span className="text-sm font-medium text-[#059669]">{varsity[row.key]}</span>
              </div>
            ))}
          </div>
          {/* Competitor Cards */}
          {competitors.map((comp) => (
            <div key={comp.name} className="bg-white rounded-2xl p-6 border border-[#e2e8f0]">
              <h3 className="font-bold text-[#0f2744] mb-4">{comp.name}</h3>
              {rows.map((row) => (
                <div key={row.key} className="flex justify-between py-2 border-b border-[#e2e8f0] last:border-0">
                  <span className="text-sm text-[#64748b]">{row.label}</span>
                  <span className="text-sm text-[#64748b]">
                    {comp.values[row.key]}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
