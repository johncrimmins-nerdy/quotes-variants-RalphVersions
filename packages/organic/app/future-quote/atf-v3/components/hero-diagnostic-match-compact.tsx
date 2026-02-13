'use client';

import { Check, RefreshCw, UserPlus } from 'lucide-react';
import type { SubjectConfig } from './subject-data';

interface HeroDiagnosticMatchCompactProps {
  subject: SubjectConfig;
}

export default function HeroDiagnosticMatchCompact({
  subject,
}: HeroDiagnosticMatchCompactProps) {
  return (
    <section className="px-4 py-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-2 lg:gap-8">
          {/* Left: Content */}
          <div className="text-center lg:text-left">
            <h1 className="mb-2 text-2xl font-black leading-tight text-[#0f2744] sm:text-3xl">
              {subject.headline}{' '}
              <span className="bg-gradient-to-r from-[#7c3aed] to-[#ec4899] bg-clip-text text-transparent">
                {subject.highlightText}
              </span>
            </h1>
            <p className="mb-3 text-sm leading-relaxed text-[#64748b] sm:text-base">
              {subject.subhead}
            </p>
            <ul className="mb-3 space-y-1">
              {subject.benefits.map((benefit, i) => (
                <li key={i} className="flex items-center gap-2 text-xs font-medium text-[#1e3a5f] sm:text-sm">
                  <Check className="h-4 w-4 flex-shrink-0 text-[#10b981]" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Compact Assessment Card */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-[260px] rounded-2xl bg-white p-4 shadow-lg ring-1 ring-gray-100">
              <div className="mb-1 text-xs font-semibold tracking-wide text-[#1e3a5f]">
                {subject.name} Diagnostic
              </div>
              <div className="mb-0.5 text-4xl font-black leading-none text-[#0f2744]">
                {subject.diagnosticScore}
              </div>
              <div className="mb-3 text-[10px] font-bold uppercase tracking-widest text-[#94a3b8]">
                {subject.diagnosticLabel}
              </div>

              <div className="flex flex-col gap-1">
                {subject.diagnosticSteps.map((step, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-medium ${
                      step.status === 'complete'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                        : step.status === 'matched'
                          ? 'border-[#10b981] bg-gradient-to-r from-emerald-50 to-green-50 text-emerald-800'
                          : 'border-[#a78bfa] bg-gradient-to-r from-purple-50 to-violet-50 text-[#7c3aed]'
                    }`}
                  >
                    {step.status === 'complete' && (
                      <Check className="h-3 w-3 flex-shrink-0 text-[#10b981]" />
                    )}
                    {step.status === 'matched' && (
                      <UserPlus className="h-3 w-3 flex-shrink-0 text-[#10b981]" />
                    )}
                    {step.status === 'active' && (
                      <RefreshCw className="h-3 w-3 flex-shrink-0 animate-spin text-[#7c3aed]" />
                    )}
                    {step.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
