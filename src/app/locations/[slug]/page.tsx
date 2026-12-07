import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Phone, MapPin, ExternalLink, Building2, Layers, CheckCircle2 } from 'lucide-react';
import { LOCATIONS, getLocationBySlug } from '@/data/locations';
import { SERVICES } from '@/data/services';
import { SITE_CONFIG } from '@/lib/site-config';
import { EditorialSection } from '@/components/EditorialSection';
import { PhoneBanner, ProblemProCallerGrid } from '@/components/PhoneCta';
import { QuoteForm } from '@/components/QuoteForm';
import { FaqAccordion } from '@/components/FaqAccordion';
import { JsonLd } from '@/components/JsonLd';
import { FadeInUp, HoverCard } from '@/components/MotionPrimitives';

export function generateStaticParams() {
  return LOCATIONS.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) return {};
  return {
    title: location.metaTitle,
    description: location.metaDescription,
    alternates: {
      canonical: `${SITE_CONFIG.domain}/locations/${location.slug}`,
    },
    openGraph: {
      title: location.metaTitle,
      description: location.metaDescription,
      images: [{ url: location.heroImage, alt: location.heroImageAlt }],
    },
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);

  if (!loc) {
    notFound();
  }

  const neighbors = LOCATIONS.filter((l) => loc.neighborSlugs.includes(l.slug));

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: loc.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
      { '@type': 'ListItem', position: 2, name: 'Locations', item: `${SITE_CONFIG.domain}/locations` },
      {
        '@type': 'ListItem',
        position: 3,
        name: `${loc.city}, ${loc.state}`,
        item: `${SITE_CONFIG.domain}/locations/${loc.slug}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* Location Hero */}
      <section className="relative overflow-hidden bg-slate-ink py-16 text-white sm:py-20">
        <div className="absolute inset-0">
          <img
            src={loc.heroImage}
            alt={loc.heroImageAlt}
            className="h-full w-full object-cover opacity-22"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-ink via-slate-ink/94 to-slate-ink/75" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs font-semibold text-stone-400">
            <Link href="/" className="hover:text-orange-400">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/locations" className="hover:text-orange-400">
              Locations
            </Link>
            <span className="mx-2">/</span>
            <span className="text-orange-400">
              {loc.city}, {loc.state}
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <FadeInUp className="lg:col-span-8">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/35 bg-orange-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
                <MapPin className="h-3.5 w-3.5" />
                {loc.county}
              </span>
              <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
                Concrete Contractor in {loc.city}, {loc.state}
              </h1>
              <p className="mt-3 font-display text-lg font-semibold text-orange-300">
                {loc.heroTagline}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-300">
                {loc.heroSummary}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2.5 rounded-2xl bg-copper-bright px-6 py-4 font-display text-lg font-extrabold text-white shadow-xl shadow-orange-600/30 transition hover:bg-orange-500"
                >
                  <Phone className="h-5 w-5" />
                  Call {SITE_CONFIG.phoneDisplay}
                </a>
                <a
                  href={loc.permitUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 py-4 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  {loc.city} Permit Office
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.1} className="lg:col-span-4">
              <div className="rounded-3xl border border-white/15 bg-slate-deep/90 p-6 shadow-2xl">
                <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-orange-400">
                  <Building2 className="h-3.5 w-3.5" />
                  {loc.city} Local Snapshot
                </p>
                <div className="mt-4 space-y-3.5 text-sm">
                  <div className="border-b border-white/10 pb-3">
                    <p className="text-xs text-stone-400">Corridor &amp; Dispatch</p>
                    <p className="mt-0.5 font-semibold text-white">{loc.corridorNote}</p>
                  </div>
                  <div className="border-b border-white/10 pb-3">
                    <p className="text-xs text-stone-400">Local Soil Profile</p>
                    <p className="mt-0.5 text-stone-200">{loc.soilProfile}</p>
                  </div>
                  <div>
                    <p className="text-xs text-stone-400">ZIP Codes Served</p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {loc.zipCodes.map((zip) => (
                        <span
                          key={zip}
                          className="rounded-md bg-white/10 px-2.5 py-0.5 text-xs font-bold text-orange-300"
                        >
                          {zip}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Problem / When Pro Needed / Caller Checklist */}
      <section className="border-b border-stone-border bg-stone-soft/75 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProblemProCallerGrid
            problemTitle={`Local Concrete Challenges in ${loc.city}, TX`}
            problemText={loc.problemSummary}
            whenProItems={loc.whenToCallPro}
          />
        </div>
      </section>

      {/* Neighborhoods & Permit Callout Bar */}
      <section className="border-b border-stone-border bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-lg font-extrabold text-slate-ink">
                {loc.city} Neighborhoods &amp; Corridors We Serve
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {loc.neighborhoods.map((nb) => (
                  <span
                    key={nb}
                    className="inline-flex items-center gap-1.5 rounded-full border border-stone-border bg-stone-bg px-3.5 py-1.5 text-xs font-bold text-slate-700"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-copper-bright" />
                    {nb}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-orange-200 bg-copper-soft p-5 lg:col-span-5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-copper">
                Municipal Permit Reference
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {loc.permitSummary}
              </p>
              <a
                href={loc.permitUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="body-link mt-3 inline-flex items-center gap-1.5 text-xs"
              >
                {loc.permitDepartment}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Locally Optimized City Sections */}
      {loc.sections.map((section, idx) => (
        <EditorialSection
          key={section.id}
          section={section}
          reverse={idx % 2 === 1}
          tinted={idx % 2 === 0}
        />
      ))}

      {/* All 9 Services Available in This City + Neighboring Cities */}
      <section className="border-y border-stone-border bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-copper">
                <Layers className="h-3.5 w-3.5" />
                Full 9-Service Lineup in {loc.city}
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold text-slate-ink">
                Concrete Services Available Across {loc.city}, TX
              </h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {SERVICES.map((svc) => (
                  <HoverCard
                    key={svc.slug}
                    className="rounded-xl border border-stone-border bg-stone-bg p-3.5"
                  >
                    <Link href={`/services/${svc.slug}`} className="body-link text-sm">
                      {svc.name}
                    </Link>
                  </HoverCard>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4">
              <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-copper">
                <MapPin className="h-3.5 w-3.5" />
                Nearby Service Areas
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold text-slate-ink">
                Adjacent Cities We Serve
              </h2>
              <ul className="mt-5 space-y-3">
                <li>
                  <Link href="/locations" className="body-link text-sm">
                    Cibolo, TX (Home Base &amp; Full Map)
                  </Link>
                </li>
                {neighbors.map((nb) => (
                  <li key={nb.slug}>
                    <Link href={`/locations/${nb.slug}`} className="body-link text-sm">
                      Concrete Contractor in {nb.city}, {nb.state}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* City Free Estimate Form */}
      <section className="border-t border-stone-border bg-stone-soft/75 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <QuoteForm
            sourcePage={`Location: ${loc.city}, ${loc.state}`}
            defaultCity={`${loc.city}, ${loc.state}`}
            heading={`Request a Free Concrete Estimate in ${loc.city}, ${loc.state}`}
            subheading={`Tell us about your driveway, patio, slab, or repair project in ${loc.city}. Our Cibolo estimator will respond quickly, or call ${SITE_CONFIG.phoneDisplay} directly.`}
          />
        </div>
      </section>

      {/* City FAQ */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-center font-display text-3xl font-extrabold text-slate-ink">
            {loc.city}, TX Concrete FAQ
          </h2>
          <FaqAccordion items={loc.faqs} />
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <PhoneBanner
          heading={`Need a Reliable Concrete Contractor in ${loc.city}, TX?`}
          subheading={`Call ${SITE_CONFIG.phoneDisplay} or submit the ${loc.city} estimate form above for honest specs and a free on-site laser check.`}
        />
      </div>
    </>
  );
}
