import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Phone,
  ArrowRight,
  MapPin,
  ShieldCheck,
  Ruler,
  Layers,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import {
  HOME_METADATA,
  HOME_PROBLEM_TRIAD,
  HOME_SECTIONS,
  HOME_QUICK_FAQS,
} from '@/data/home';
import { SERVICES } from '@/data/services';
import { LOCATIONS } from '@/data/locations';
import { BLOG_POSTS } from '@/data/blog';
import { SITE_CONFIG } from '@/lib/site-config';
import { EditorialSection } from '@/components/EditorialSection';
import { PhoneBanner, ProblemProCallerGrid } from '@/components/PhoneCta';
import { FaqAccordion } from '@/components/FaqAccordion';
import { JsonLd } from '@/components/JsonLd';
import {
  FadeInUp,
  StaggerContainer,
  StaggerItem,
  HoverCard,
} from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: HOME_METADATA.title,
  description: HOME_METADATA.description,
  alternates: {
    canonical: `${SITE_CONFIG.domain}/`,
  },
};

export default function HomePage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_QUICK_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />

      {/* Architectural Hero */}
      <section className="relative overflow-hidden bg-slate-ink text-white">
        <div className="absolute inset-0">
          <img
            src="/images/hero-banner.jpg"
            alt="Valleyrock Concrete Cibolo crew pouring a reinforced concrete foundation with pump boom and mixer truck"
            className="h-full w-full object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-ink/85 via-slate-ink/55 to-slate-ink/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-ink/70 via-transparent to-slate-ink/30" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <FadeInUp className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/50 bg-slate-ink/75 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-orange-300 backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5" />
                Valleyrock Concrete Cibolo · Guadalupe, Bexar &amp; Comal Counties
              </div>

              <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-6xl">
                {HOME_METADATA.h1}
              </h1>

              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-100 drop-shadow-[0_1px_8px_rgba(0,0,0,0.65)]">
                {HOME_METADATA.heroLead}
              </p>

              {/* Strong Phone-Only Primary CTA */}
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-3 rounded-2xl bg-copper-bright px-7 py-4 font-display text-lg font-extrabold text-white shadow-xl shadow-orange-600/35 transition hover:-translate-y-0.5 hover:bg-orange-500"
                >
                  <Phone className="h-5 w-5" />
                  <span>Call {SITE_CONFIG.phoneDisplay}</span>
                </a>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/40 bg-slate-ink/70 px-6 py-4 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-slate-ink/90"
                >
                  <span>Explore All 9 Concrete Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5 text-xs font-semibold text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-orange-400" />
                  Phone-Only Estimating — No Lead Forms
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-4 w-4 text-orange-400" />
                  #3/#4 Rebar on Chairs · 3,500–4,000+ PSI
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Ruler className="h-4 w-4 text-orange-400" />
                  Laser-Checked Positive Drainage
                </span>
              </div>
            </FadeInUp>

            {/* Right Quick-Scan Phone Card */}
            <FadeInUp delay={0.12} className="lg:col-span-5">
              <div className="rounded-3xl border border-white/25 bg-slate-ink/80 p-6 shadow-2xl backdrop-blur-md sm:p-7">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange-400">
                  Fast Mobile Call Guide
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
                  Speak Directly to Our Cibolo Concrete Estimator
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-300">
                  Skip slow quote forms. One 5-minute call gives you realistic local pricing ranges
                  and books a free on-site laser elevation check.
                </p>

                <ul className="mt-5 space-y-2.5 text-sm text-stone-200">
                  {[
                    'Your city & neighborhood (Cibolo, Schertz, Selma, etc.)',
                    'Rough length & width (no exact tape needed yet)',
                    'Old concrete tear-out or fresh dirt excavation',
                    'Heaviest vehicle load & preferred finish',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-white py-3.5 font-display text-lg font-extrabold text-slate-ink transition hover:bg-orange-400 hover:text-slate-ink"
                  >
                    <Phone className="h-5 w-5 text-copper" />
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  <p className="mt-2 text-center text-xs text-stone-400">
                    Mon–Fri 7 AM–7 PM · Sat 8 AM–5 PM · Serving Cibolo &amp; NE San Antonio
                  </p>
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Problem / When Pro Needed / Caller Ready Triad */}
      <section className="border-b border-stone-border bg-stone-soft/75 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp className="mb-9 max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-copper">
              Honest Local Concrete Diagnostics
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-ink sm:text-3xl">
              Know the Problem, When to Call a Pro &amp; What to Have Ready
            </h2>
          </FadeInUp>
          <ProblemProCallerGrid
            problemTitle={HOME_PROBLEM_TRIAD.problemTitle}
            problemText={HOME_PROBLEM_TRIAD.problemText}
            whenProItems={HOME_PROBLEM_TRIAD.whenProItems}
          />
        </div>
      </section>

      {/* 9-Service Silo Showcase Grid */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <FadeInUp className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-copper">
                9 Core Concrete Specialties
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-ink sm:text-4xl">
                Concrete Services Built for Cibolo Homes &amp; Businesses
              </h2>
            </FadeInUp>
            <Link
              href="/services"
              className="body-link inline-flex w-fit items-center gap-1.5 text-sm"
            >
              View Complete Services Hub →
            </Link>
          </div>

          <StaggerContainer className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((svc) => (
              <StaggerItem key={svc.slug}>
                <HoverCard className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-border bg-white shadow-sm transition-shadow hover:shadow-xl">
                  <div className="relative h-48 overflow-hidden bg-slate-200">
                    <img
                      src={svc.heroImage}
                      alt={svc.heroImageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-slate-ink/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-orange-300 backdrop-blur-xs">
                      {svc.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-extrabold text-slate-ink">
                      <Link
                        href={`/services/${svc.slug}`}
                        className="transition hover:text-copper"
                      >
                        {svc.name}
                      </Link>
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                      {svc.heroSummary}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-stone-border/70 pt-4">
                      <Link
                        href={`/services/${svc.slug}`}
                        className="body-link text-sm"
                      >
                        Read Service Guide
                      </Link>
                      <a
                        href={SITE_CONFIG.phoneHref}
                        className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-copper"
                      >
                        <Phone className="h-3.5 w-3.5 text-copper-bright" />
                        Call Now
                      </a>
                    </div>
                  </div>
                </HoverCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Deep Locally Optimized Home Content (2,000+ words with alternating photos & active links) */}
      <div>
        {HOME_SECTIONS.map((section, idx) => (
          <EditorialSection
            key={section.id}
            section={section}
            reverse={idx % 2 === 1}
            tinted={idx % 2 === 0}
          />
        ))}
      </div>

      {/* Nearby Markets Quick Grid */}
      <section className="border-t border-stone-border bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <FadeInUp className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-copper">
                Cibolo Home Base + 5 Nearby Markets
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-ink sm:text-4xl">
                Local Concrete Crews Along the Northeast San Antonio Corridor
              </h2>
            </FadeInUp>
            <Link href="/locations" className="body-link w-fit text-sm">
              Explore All Service Areas →
            </Link>
          </div>

          <StaggerContainer className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {/* Cibolo Primary Card */}
            <StaggerItem>
              <HoverCard className="flex h-full flex-col justify-between rounded-2xl border-2 border-copper-bright bg-copper-soft p-6 shadow-sm">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-copper-bright px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    <MapPin className="h-3 w-3" />
                    Home Market
                  </span>
                  <h3 className="mt-3 font-display text-xl font-extrabold text-slate-ink">
                    Cibolo, TX
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    Guadalupe County HQ serving Turning Stone, Deer Creek, Bentwood Ranch, Falcon
                    Ridge, Mesa Verde, and FM 1103 acreage with rapid local dispatch.
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-orange-200">
                  <Link href="/locations" className="body-link text-sm">
                    Cibolo Permits &amp; Soil Guide →
                  </Link>
                </div>
              </HoverCard>
            </StaggerItem>

            {LOCATIONS.map((loc) => (
              <StaggerItem key={loc.slug}>
                <HoverCard className="flex h-full flex-col justify-between rounded-2xl border border-stone-border bg-stone-bg p-6 shadow-sm transition hover:border-orange-300 hover:bg-white">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-copper">
                      {loc.county}
                    </span>
                    <h3 className="mt-1.5 font-display text-xl font-extrabold text-slate-ink">
                      <Link href={`/locations/${loc.slug}`} className="hover:text-copper">
                        {loc.city}, {loc.state}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {loc.heroSummary}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-stone-border pt-4">
                    <Link href={`/locations/${loc.slug}`} className="body-link text-sm">
                      Concrete Contractor in {loc.city}, TX →
                    </Link>
                  </div>
                </HoverCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Latest Field Guides Preview */}
      <section className="border-t border-stone-border bg-stone-soft/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <FadeInUp>
              <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-copper">
                <BookOpen className="h-3.5 w-3.5" />
                Local Homeowner Resources
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-ink">
                Recent Concrete Guides From Our Cibolo Crew
              </h2>
            </FadeInUp>
            <Link href="/blog" className="body-link w-fit text-sm">
              Read All Concrete Blog Posts →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {BLOG_POSTS.map((post) => (
              <HoverCard
                key={post.slug}
                className="flex flex-col overflow-hidden rounded-2xl border border-stone-border bg-white shadow-sm"
              >
                <img
                  src={post.heroImage}
                  alt={post.heroImageAlt}
                  loading="lazy"
                  className="h-40 w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-copper">
                    {post.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-extrabold leading-snug text-slate-ink">
                    <Link href={`/blog/${post.slug}`} className="hover:text-copper">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">
                    {post.excerpt}
                  </p>
                  <Link href={`/blog/${post.slug}`} className="body-link mt-4 w-fit text-xs">
                    Read Article →
                  </Link>
                </div>
              </HoverCard>
            ))}
          </div>
        </div>
      </section>

      {/* Home Quick FAQ */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FadeInUp className="mb-8 text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-copper">
              Quick Answers Before You Dial
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-ink">
              Common Questions From Cibolo Property Owners
            </h2>
          </FadeInUp>
          <FaqAccordion items={HOME_QUICK_FAQS} />
          <div className="mt-6 text-center">
            <Link href="/faq" className="body-link text-sm">
              Read All 10 Cibolo Concrete FAQs →
            </Link>
          </div>
        </div>
      </section>

      {/* Final Phone Conversion Banner */}
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <PhoneBanner />
      </div>
    </>
  );
}
