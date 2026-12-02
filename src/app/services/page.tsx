import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone, ArrowRight, Layers, Wrench, Sparkles } from 'lucide-react';
import { SERVICES } from '@/data/services';
import {
  SERVICES_HUB_METADATA,
  SERVICES_HUB_SECTIONS,
  SERVICES_HUB_FAQS,
} from '@/data/services-hub';
import { SITE_CONFIG } from '@/lib/site-config';
import { EditorialSection } from '@/components/EditorialSection';
import { PhoneBanner } from '@/components/PhoneCta';
import { FaqAccordion } from '@/components/FaqAccordion';
import { JsonLd } from '@/components/JsonLd';
import {
  FadeInUp,
  StaggerContainer,
  StaggerItem,
  HoverCard,
} from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: SERVICES_HUB_METADATA.title,
  description: SERVICES_HUB_METADATA.description,
  alternates: {
    canonical: `${SITE_CONFIG.domain}/services`,
  },
};

export default function ServicesHubPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_CONFIG.domain}/services` },
    ],
  };

  const categories = [
    {
      name: 'Installation',
      icon: Layers,
      blurb: 'New rebar-reinforced driveways, patios, slabs, and code-compliant walkways.',
    },
    {
      name: 'Repair & Restoration',
      icon: Wrench,
      blurb: 'Diagnostic crack sealing, driveway panel repair, and fast sunken slab leveling.',
    },
    {
      name: 'Decorative & Structural',
      icon: Sparkles,
      blurb: 'UV-sealed architectural stamped concrete and engineered slab-on-grade foundations.',
    },
  ] as const;

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-ink py-16 text-white sm:py-20">
        <div className="bg-architectural-grid-dark pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs font-semibold text-stone-400">
            <Link href="/" className="hover:text-orange-400">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-orange-400">Concrete Services</span>
          </nav>

          <FadeInUp className="max-w-3xl">
            <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
              {SERVICES_HUB_METADATA.h1}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-stone-300">
              {SERVICES_HUB_METADATA.heroLead}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2.5 rounded-2xl bg-copper-bright px-6 py-3.5 font-display text-base font-extrabold text-white shadow-lg shadow-orange-600/30 transition hover:bg-orange-500"
              >
                <Phone className="h-5 w-5" />
                Call {SITE_CONFIG.phoneDisplay}
              </a>
              <Link
                href="/locations"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
              >
                Check Your Service Area
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Silo Grid of All 9 Service Sub-Pages */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 grid gap-4 md:grid-cols-3">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.name}
                  className="rounded-2xl border border-stone-border bg-white p-5 shadow-xs"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-copper-soft text-copper">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-3 font-display text-lg font-extrabold text-slate-ink">
                    {cat.name}
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600">{cat.blurb}</p>
                </div>
              );
            })}
          </div>

          <StaggerContainer className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((svc, idx) => (
              <StaggerItem key={svc.slug}>
                <HoverCard className="group flex h-full flex-col overflow-hidden rounded-3xl border border-stone-border bg-white shadow-sm transition-shadow hover:shadow-xl">
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={svc.heroImage}
                      alt={svc.heroImageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-slate-ink/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-orange-300">
                      0{idx + 1} · {svc.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-extrabold text-slate-ink">
                      <Link href={`/services/${svc.slug}`} className="hover:text-copper">
                        {svc.name}
                      </Link>
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                      {svc.heroSummary}
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-stone-bg p-3 text-xs">
                      {svc.specs.slice(0, 2).map((sp) => (
                        <div key={sp.label}>
                          <p className="font-semibold text-slate-500">{sp.label}</p>
                          <p className="font-bold text-slate-ink">{sp.value}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-stone-border/70 pt-4">
                      <Link href={`/services/${svc.slug}`} className="body-link text-sm">
                        Full {svc.shortName} Guide →
                      </Link>
                    </div>
                  </div>
                </HoverCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Locally Optimized Services Hub Content (1,000+ words) */}
      {SERVICES_HUB_SECTIONS.map((section, idx) => (
        <EditorialSection
          key={section.id}
          section={section}
          reverse={idx % 2 === 1}
          tinted={idx % 2 === 0}
        />
      ))}

      {/* Services Hub FAQ */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-center font-display text-3xl font-extrabold text-slate-ink">
            Choosing the Right Service — Quick FAQ
          </h2>
          <FaqAccordion items={SERVICES_HUB_FAQS} />
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <PhoneBanner
          heading="Not Sure Which Concrete Service Fits Your Slab?"
          subheading="Call +1 (726) 268-4248 and describe what you see. We handle installation, repair, and leveling—so you always get an unbiased recommendation."
        />
      </div>
    </>
  );
}
