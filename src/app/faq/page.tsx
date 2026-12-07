import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone, HelpCircle } from 'lucide-react';
import { FAQ_METADATA, FAQ_INTRO_PARAGRAPHS, MAIN_TEN_FAQS } from '@/data/faq';
import { SITE_CONFIG } from '@/lib/site-config';
import { RichText } from '@/components/RichText';
import { FaqAccordion } from '@/components/FaqAccordion';
import { PhoneBanner, ProblemProCallerGrid } from '@/components/PhoneCta';
import { JsonLd } from '@/components/JsonLd';
import { FadeInUp } from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: FAQ_METADATA.title,
  description: FAQ_METADATA.description,
  alternates: {
    canonical: `${SITE_CONFIG.domain}/faq`,
  },
};

export default function FaqPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: MAIN_TEN_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
      { '@type': 'ListItem', position: 2, name: 'FAQ', item: `${SITE_CONFIG.domain}/faq` },
    ],
  };

  return (
    <>
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-ink py-16 text-white sm:py-20">
        <div className="bg-architectural-grid-dark pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs font-semibold text-stone-400">
            <Link href="/" className="hover:text-orange-400">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-orange-400">FAQ</span>
          </nav>

          <FadeInUp>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/35 bg-orange-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
              <HelpCircle className="h-3.5 w-3.5" />
              10 Essential Homeowner Answers
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
              {FAQ_METADATA.h1}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-stone-300">
              {FAQ_METADATA.heroLead}
            </p>
            <div className="mt-7">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2.5 rounded-2xl bg-copper-bright px-6 py-3.5 font-display text-base font-extrabold text-white shadow-lg shadow-orange-600/30 transition hover:bg-orange-500"
              >
                <Phone className="h-5 w-5" />
                Ask an Estimator: {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Intro with Internal & External Links */}
      <section className="border-b border-stone-border bg-white py-12">
        <div className="mx-auto max-w-4xl space-y-4 px-4 text-base leading-relaxed text-slate-700 sm:px-6 lg:px-8">
          {FAQ_INTRO_PARAGRAPHS.map((paragraph, idx) => (
            <RichText key={idx} text={paragraph} />
          ))}
        </div>
      </section>

      {/* 10 Questions & Answers */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-extrabold text-slate-ink sm:text-3xl">
              10 Frequently Asked Concrete Questions
            </h2>
            <span className="rounded-full bg-copper-soft px-3 py-1 text-xs font-bold text-copper">
              10 Answers
            </span>
          </div>
          <FaqAccordion items={MAIN_TEN_FAQS} />
        </div>
      </section>

      {/* Quick Problem / When Pro / Caller Prep Summary */}
      <section className="border-t border-stone-border bg-stone-soft/75 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProblemProCallerGrid
            problemTitle="Still Unsure What Is Happening Under Your Concrete?"
            problemText="Expansive Cibolo clay and poor builder drainage often disguise bigger voids beneath simple-looking cracks. A quick phone walkthrough helps narrow down whether you need sealing, slab lifting, or reinforced replacement."
            whenProItems={[
              'Cracks exceed 1/4 inch or show a noticeable height lip across the joint.',
              'Stormwater flows back toward your garage threshold or brick foundation.',
              'You need stamped rebar specs or pre-pour city inspections for a slab or driveway.',
              'DIY patches have popped loose after one Texas summer.',
            ]}
          />
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <PhoneBanner
          heading="Have a Question Not Listed Above? Call or Request a Quote"
          subheading="Tap +1 (726) 268-4248 to talk straight to Valleyrock Concrete Cibolo, or submit your project details on our Contact page."
        />
      </div>
    </>
  );
}
