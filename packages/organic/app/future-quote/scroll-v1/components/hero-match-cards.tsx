'use client';

import { Check, ArrowRight, Star } from 'lucide-react';
import type { SubjectConfig } from './subject-data';

interface HeroMatchCardsProps {
  subject: SubjectConfig;
}

export default function HeroMatchCards({ subject }: HeroMatchCardsProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-5 py-10 md:grid-cols-2 md:px-[60px] md:py-[40px]">
        {/* Left Content */}
        <div className="text-center md:text-left">
          <h1 className="mb-4 text-[2rem] font-black leading-[1.15] text-[#0f2744] md:text-[3rem]">
            {subject.headline}{' '}
            <span className="bg-gradient-to-br from-[#7c3aed] to-[#ec4899] bg-clip-text text-transparent">
              {subject.highlightText}
            </span>
          </h1>
          <p className="mb-[18px] text-[1.1rem] leading-relaxed text-[#64748b]">
            {subject.subhead}
          </p>

          <ul className="mb-[18px] inline-block space-y-[5px] text-left">
            {subject.benefits.map((benefit, i) => (
              <li
                key={i}
                className="flex items-center gap-[10px] text-[0.95rem] font-medium text-[#1e3a5f]"
              >
                <Check className="h-[22px] w-[22px] flex-shrink-0 text-[#10b981]" />
                {benefit}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-center gap-5 md:justify-start">
            <a
              href="#quote"
              className="inline-flex items-center gap-2 rounded-[10px] bg-gradient-to-br from-[#10b981] to-[#059669] px-[30px] py-[14px] text-base font-bold text-white shadow-[0_6px_25px_rgba(16,185,129,0.35)] transition-all hover:-translate-y-[3px] hover:shadow-[0_10px_35px_rgba(16,185,129,0.45)]"
            >
              {subject.ctaText}
              <ArrowRight className="h-5 w-5" />
            </a>
            <div className="flex items-center gap-[10px]">
              <div className="flex gap-[2px] text-[#f59e0b]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-[18px] w-[18px] fill-current" />
                ))}
              </div>
              <span className="text-sm text-[#64748b]">
                <strong className="text-[#1e3a5f]">4.9/5</strong> from 11,500+ Reviews
              </span>
            </div>
          </div>
        </div>

        {/* Right Visual - Match Cards */}
        <div className="flex items-center justify-center gap-5 p-5">
          {/* Tutor Card */}
          <div className="w-[240px] -rotate-3 rounded-[20px] bg-white p-5 shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition-transform hover:-translate-y-[5px] hover:-rotate-3 max-md:w-[200px] max-md:rotate-0">
            <div className="mb-2 text-[10px] font-bold uppercase tracking-[1px] text-[#7c3aed]">
              {subject.tutor.credential}
            </div>
            <div className="mb-3 h-[160px] overflow-hidden rounded-xl bg-gradient-to-br from-gray-100 to-gray-200">
              <div className="flex h-full items-center justify-center text-4xl">
                👩‍🏫
              </div>
            </div>
            <div className="mb-[6px] text-sm font-bold text-[#1e3a5f]">
              {subject.tutor.name}
            </div>
            <div className="mb-[10px] flex flex-wrap gap-2">
              {subject.tutor.school.split(' • ').map((s, i) => (
                <span key={i} className="text-[11px] font-bold text-[#1e3a5f] opacity-70">
                  {s}
                  {i < subject.tutor.school.split(' • ').length - 1 && (
                    <span className="ml-2">•</span>
                  )}
                </span>
              ))}
            </div>
            <span className="inline-block rounded-[20px] bg-[#f8fafc] px-3 py-[6px] text-[11px] font-semibold text-[#64748b]">
              <strong className="text-[#1e3a5f]">{subject.tutor.stat}</strong> {subject.tutor.statLabel}
            </span>
          </div>

          {/* Match Connector */}
          <div className="flex flex-col items-center gap-2 px-[10px]">
            <div className="flex h-[50px] w-[50px] items-center justify-center rounded-full bg-gradient-to-br from-[#10b981] to-[#059669] text-2xl text-white shadow-[0_8px_25px_rgba(16,185,129,0.4)]">
              +
            </div>
            <span className="text-[11px] font-bold uppercase tracking-[1px] text-[#10b981]">
              Perfect Match
            </span>
          </div>

          {/* Student Card */}
          <div className="w-[240px] rotate-3 rounded-[20px] bg-white p-5 shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition-transform hover:-translate-y-[5px] hover:rotate-3 max-md:w-[200px] max-md:rotate-0">
            <div className="mb-2 text-[10px] font-bold uppercase tracking-[1px] text-[#10b981]">
              Ambitious Student
            </div>
            <div className="mb-3 h-[160px] overflow-hidden rounded-xl bg-gradient-to-br from-gray-100 to-gray-200">
              <div className="flex h-full items-center justify-center text-4xl">
                🎓
              </div>
            </div>
            <div className="mb-[6px] text-sm font-bold text-[#1e3a5f]">
              {subject.student.name}
            </div>
            <div className="mb-[10px] flex items-center gap-[6px]">
              <span className="text-[13px] text-[#64748b] line-through">
                {subject.student.scoreBefore}
              </span>
              <span className="font-bold text-[#10b981]">→</span>
              <span className="text-[15px] font-extrabold text-[#10b981]">
                {subject.student.scoreAfter}
              </span>
            </div>
            <span className="inline-block rounded-[20px] bg-gradient-to-br from-[#10b981] to-[#059669] px-3 py-[6px] text-[11px] font-semibold text-white">
              <strong>{subject.student.improvement}</strong>{' '}
              {subject.slug === 'sat' || subject.slug === 'act' ? 'points' : ''}
            </span>
            <div className="mt-2 flex items-center gap-[6px] rounded-lg bg-gradient-to-br from-[#fef3c7] to-[#fde68a] px-[10px] py-[6px]">
              <Check className="h-[14px] w-[14px] text-[#d97706]" />
              <span className="text-[10px] font-bold text-[#92400e]">
                {subject.student.achievement}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
