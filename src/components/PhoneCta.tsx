import React from 'react';
import { Phone, CheckCircle2, AlertTriangle, ClipboardList, Clock } from 'lucide-react';
import { CALLER_CHECKLIST, SITE_CONFIG } from '@/lib/site-config';
import { FadeInUp } from './MotionPrimitives';

interface PhoneBannerProps {
  heading?: string;
  subheading?: string;
  eyebrow?: string;
}

export function PhoneBanner({
  eyebrow = 'Direct Local Concrete Estimator — Cibolo & NE San Antonio',
  heading = 'Ready for Straight Concrete Pricing in Cibolo & NE San Antonio?',
  subheading = 'Speak directly with our local Cibolo crew lead or submit your project details on our Home, Locations, or Contact page for honest ballpark ranges and a free on-site laser elevation check.',
}: PhoneBannerProps) {
  return (
    <FadeInUp>
      <section className="relative overflow-hidden rounded-3xl bg-slate-ink px-6 py-10 text-white shadow-2xl sm:px-10 sm:py-12">
        <div className="bg-architectural-grid-dark pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
              <Phone className="h-3.5 w-3.5" />
              {eyebrow}
            </span>
            <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {heading}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-stone-300">
              {subheading}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-semibold text-stone-300">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-orange-400" />
                Mon–Fri 7 AM – 7 PM · Sat 8 AM – 5 PM
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-orange-400" />
                Free On-Site Measurements
              </span>
            </div>
          </div>

          <div className="flex flex-col items-stretch justify-center gap-3 lg:col-span-5 lg:items-end">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center justify-center gap-3 rounded-2xl bg-copper-bright px-7 py-5 text-center font-display text-xl font-extrabold text-white shadow-xl shadow-orange-600/30 transition hover:-translate-y-0.5 hover:bg-orange-500 sm:text-2xl"
            >
              <Phone className="h-6 w-6 shrink-0" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <p className="text-center text-xs text-stone-400 lg:text-right">
              Tap to dial directly on mobile · Free on-site measurements · Local Cibolo crew
            </p>
          </div>
        </div>
      </section>
    </FadeInUp>
  );
}

interface DiagnosticGridProps {
  problemTitle?: string;
  problemText: string;
  whenProItems: string[];
  callerNotes?: string[];
}

export function ProblemProCallerGrid({
  problemTitle = 'The Problem Locally',
  problemText,
  whenProItems,
  callerNotes,
}: DiagnosticGridProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Column 1: Explain the Problem */}
      <FadeInUp delay={0.04} className="flex flex-col rounded-2xl border border-stone-border bg-white p-6 shadow-sm">
        <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <h3 className="font-display text-lg font-extrabold text-slate-ink">{problemTitle}</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">{problemText}</p>
      </FadeInUp>

      {/* Column 2: When Professional Help Is Needed */}
      <FadeInUp delay={0.1} className="flex flex-col rounded-2xl border border-stone-border bg-white p-6 shadow-sm">
        <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-copper">
          <CheckCircle2 className="h-5 w-5" />
        </div>
        <h3 className="font-display text-lg font-extrabold text-slate-ink">
          When Professional Help Is Needed
        </h3>
        <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600">
          {whenProItems.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper-bright" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </FadeInUp>

      {/* Column 3: What Callers Should Have Ready */}
      <FadeInUp delay={0.16} className="flex flex-col rounded-2xl border border-orange-200 bg-copper-soft p-6 shadow-sm">
        <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-copper-bright text-white">
          <ClipboardList className="h-5 w-5" />
        </div>
        <h3 className="font-display text-lg font-extrabold text-slate-ink">
          What to Have Ready When You Call
        </h3>
        <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
          {(callerNotes || CALLER_CHECKLIST.slice(0, 4).map((c) => `${c.title}: ${c.detail}`)).map(
            (note, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-copper-bright text-[10px] font-bold text-white">
                  {idx + 1}
                </span>
                <span>{note}</span>
              </li>
            )
          )}
        </ul>
        <a
          href={SITE_CONFIG.phoneHref}
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-ink px-4 py-3 text-sm font-bold text-white transition hover:bg-copper"
        >
          <Phone className="h-4 w-4 text-orange-400" />
          Call {SITE_CONFIG.phoneDisplay}
        </a>
      </FadeInUp>
    </div>
  );
}
