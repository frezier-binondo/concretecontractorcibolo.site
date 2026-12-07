import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone, MapPin, ArrowRight, ExternalLink, Building2 } from 'lucide-react';
import { LOCATIONS } from '@/data/locations';
import {
  LOCATIONS_HUB_METADATA,
  LOCATIONS_HUB_SECTIONS,
  LOCATIONS_HUB_FAQS,
} from '@/data/locations-hub';
import { SITE_CONFIG } from '@/lib/site-config';
import { EditorialSection } from '@/components/EditorialSection';
import { PhoneBanner } from '@/components/PhoneCta';
import { QuoteForm } from '@/components/QuoteForm';
import { FaqAccordion } from '@/components/FaqAccordion';
import { JsonLd } from '@/components/JsonLd';
import {
  FadeInUp,
  StaggerContainer,
  StaggerItem,
  HoverCard,
} from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: LOCATIONS_HUB_METADATA.title,
  description: LOCATIONS_HUB_METADATA.description,
  alternates: {
    canonical: `${SITE_CONFIG.domain}/locations`,
  },
};

export default function LocationsHubPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
      { '@type': 'ListItem', position: 2, name: 'Locations', item: `${SITE_CONFIG.domain}/locations` },
    ],
  };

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
            <span className="text-orange-400">Locations</span>
          </nav>

          <FadeInUp className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/35 bg-orange-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
              <MapPin className="h-3.5 w-3.5" />
              Guadalupe, Bexar &amp; Comal Counties
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
              {LOCATIONS_HUB_METADATA.h1}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-stone-300">
              {LOCATIONS_HUB_METADATA.heroLead}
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
                href="/services"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
              >
                Explore Our 9 Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Cibolo + 5 Nearby Market Cards */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp className="mb-10 max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-copper">
              Cibolo Home Market &amp; 5 Nearby Cities
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-ink">
              Select Your City for Local Soil, Neighborhood &amp; Permit Details
            </h2>
          </FadeInUp>

          <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Cibolo Primary Card */}
            <StaggerItem>
              <HoverCard className="flex h-full flex-col overflow-hidden rounded-3xl border-2 border-copper-bright bg-copper-soft shadow-md">
                <div className="relative h-44 overflow-hidden">
                  <img
                    src="/images/hero-concrete.jpg"
                    alt="Concrete driveway crew pouring in Cibolo, TX"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-copper-bright px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    Home Base · Cibolo, TX
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-copper">
                    Guadalupe County
                  </p>
                  <h3 className="mt-1 font-display text-xl font-extrabold text-slate-ink">
                    Cibolo, TX (Home Market)
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-700">
                    Serving Turning Stone, Deer Creek, Bentwood Ranch, Falcon Ridge, Saratoga, and
                    Mesa Verde with rebar-reinforced driveways, patios, slabs, and pre-pour
                    inspection coordination.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 border-t border-orange-200 pt-4">
                    <a
                      href="https://cibolotx.gov/business/building_permits___inspections/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="body-link inline-flex items-center gap-1 text-xs"
                    >
                      Cibolo Permits Portal
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </HoverCard>
            </StaggerItem>

            {LOCATIONS.map((loc) => (
              <StaggerItem key={loc.slug}>
                <HoverCard className="group flex h-full flex-col overflow-hidden rounded-3xl border border-stone-border bg-white shadow-sm transition-shadow hover:shadow-xl">
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={loc.heroImage}
                      alt={loc.heroImageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-slate-ink/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-orange-300">
                      Nearby Market
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-copper">
                      <Building2 className="h-3.5 w-3.5" />
                      {loc.county}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-extrabold text-slate-ink">
                      <Link href={`/locations/${loc.slug}`} className="hover:text-copper">
                        Concrete Contractor in {loc.city}, {loc.state}
                      </Link>
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                      {loc.heroSummary}
                    </p>
                    <div className="mt-4 border-t border-stone-border/70 pt-4">
                      <Link href={`/locations/${loc.slug}`} className="body-link text-sm">
                        Explore {loc.city}, TX Concrete Services →
                      </Link>
                    </div>
                  </div>
                </HoverCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Deep Locally Optimized Locations Hub Editorial (2,000+ words) */}
      {LOCATIONS_HUB_SECTIONS.map((section, idx) => (
        <EditorialSection
          key={section.id}
          section={section}
          reverse={idx % 2 === 1}
          tinted={idx % 2 === 0}
        />
      ))}

      {/* Locations Hub Free Estimate Form */}
      <section className="border-t border-stone-border bg-stone-soft/75 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <QuoteForm
            sourcePage="Locations Hub"
            defaultCity="Cibolo, TX"
            heading="Request a Free Estimate Anywhere in Our Service Area"
            subheading="Serving Cibolo, Schertz, Selma, New Braunfels, Universal City, Converse, and nearby neighborhoods. Send your project details or call +1 (726) 268-4248."
          />
        </div>
      </section>

      {/* Locations FAQ */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-center font-display text-3xl font-extrabold text-slate-ink">
            Service Area &amp; Permit Questions
          </h2>
          <FaqAccordion items={LOCATIONS_HUB_FAQS} />
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <PhoneBanner
          heading="Check Your Street Address & Schedule a Free Laser Measurement"
          subheading="Call +1 (726) 268-4248 right now. Tell us your city and neighborhood and speak straight to our Cibolo estimator."
        />
      </div>
    </>
  );
}
