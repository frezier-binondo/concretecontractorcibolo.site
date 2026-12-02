import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Phone, ExternalLink, MapPin, ArrowRight } from 'lucide-react';
import { SERVICES, getServiceBySlug, getRelatedServices } from '@/data/services';
import { LOCATIONS } from '@/data/locations';
import { SITE_CONFIG } from '@/lib/site-config';
import { EditorialSection } from '@/components/EditorialSection';
import { PhoneBanner, ProblemProCallerGrid } from '@/components/PhoneCta';
import { FaqAccordion } from '@/components/FaqAccordion';
import { JsonLd } from '@/components/JsonLd';
import { FadeInUp, HoverCard } from '@/components/MotionPrimitives';

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `${SITE_CONFIG.domain}/services/${service.slug}`,
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      images: [{ url: service.heroImage, alt: service.heroImageAlt }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = getRelatedServices(service.relatedServiceSlugs);
  const relatedLocations = LOCATIONS.filter((l) =>
    service.relatedLocationSlugs.includes(l.slug)
  );

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    serviceType: service.name,
    description: service.metaDescription,
    provider: {
      '@type': 'HomeAndConstructionBusiness',
      name: SITE_CONFIG.brandName,
      telephone: SITE_CONFIG.phoneRaw,
      url: SITE_CONFIG.domain,
    },
    areaServed: SITE_CONFIG.serviceCities.map((city) => `${city}, TX`),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqs.map((faq) => ({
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
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_CONFIG.domain}/services` },
      {
        '@type': 'ListItem',
        position: 3,
        name: service.name,
        item: `${SITE_CONFIG.domain}/services/${service.slug}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* Service Hero */}
      <section className="relative overflow-hidden bg-slate-ink py-16 text-white sm:py-20">
        <div className="absolute inset-0">
          <img
            src={service.heroImage}
            alt={service.heroImageAlt}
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
            <Link href="/services" className="hover:text-orange-400">
              Services
            </Link>
            <span className="mx-2">/</span>
            <span className="text-orange-400">{service.name}</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <FadeInUp className="lg:col-span-8">
              <span className="inline-block rounded-full border border-orange-400/35 bg-orange-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
                {service.category} · Cibolo &amp; NE San Antonio
              </span>
              <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
                {service.name} in Cibolo, TX
              </h1>
              <p className="mt-3 font-display text-lg font-semibold text-orange-300">
                {service.heroTagline}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-300">
                {service.heroSummary}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2.5 rounded-2xl bg-copper-bright px-6 py-4 font-display text-lg font-extrabold text-white shadow-xl shadow-orange-600/30 transition hover:bg-orange-500"
                >
                  <Phone className="h-5 w-5" />
                  Call {SITE_CONFIG.phoneDisplay}
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 py-4 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  Hours &amp; Cibolo Map
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.1} className="lg:col-span-4">
              <div className="rounded-3xl border border-white/15 bg-slate-deep/90 p-6 shadow-2xl">
                <p className="text-xs font-extrabold uppercase tracking-wider text-orange-400">
                  Technical Specifications
                </p>
                <dl className="mt-4 space-y-3.5">
                  {service.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="border-b border-white/10 pb-3 last:border-0 last:pb-0"
                    >
                      <dt className="text-xs font-medium text-stone-400">{spec.label}</dt>
                      <dd className="mt-0.5 font-display text-sm font-bold text-white">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Problem / When Pro Needed / Caller Checklist */}
      <section className="border-b border-stone-border bg-stone-soft/75 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProblemProCallerGrid
            problemTitle={`Common ${service.shortName} Problems in Cibolo`}
            problemText={service.problemSummary}
            whenProItems={service.whenToCallPro}
            callerNotes={service.callerPrepNotes}
          />
        </div>
      </section>

      {/* Deep Locally Optimized Service Content */}
      {service.sections.map((section, idx) => (
        <EditorialSection
          key={section.id}
          section={section}
          reverse={idx % 2 === 1}
          tinted={idx % 2 === 1}
        />
      ))}

      {/* Authoritative External Reference + Internal Silo Links */}
      <section className="border-y border-stone-border bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Related Services Silo */}
            <div className="lg:col-span-5">
              <h2 className="font-display text-xl font-extrabold text-slate-ink">
                Related Concrete Services
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Explore adjacent flatwork and restoration options from our Cibolo silo:
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {relatedServices.map((rel) => (
                  <HoverCard
                    key={rel.slug}
                    className="rounded-xl border border-stone-border bg-stone-bg p-4"
                  >
                    <Link href={`/services/${rel.slug}`} className="body-link text-sm">
                      {rel.name}
                    </Link>
                    <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">
                      {rel.heroTagline}
                    </p>
                  </HoverCard>
                ))}
              </div>
            </div>

            {/* Service Locations */}
            <div className="lg:col-span-4">
              <h2 className="font-display text-xl font-extrabold text-slate-ink">
                Where We Provide {service.shortName}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Dispatched daily from Cibolo across our nearby markets:
              </p>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <Link href="/locations" className="body-link inline-flex items-center gap-1.5 text-sm">
                    <MapPin className="h-3.5 w-3.5" />
                    Cibolo, TX (Home Base &amp; Full Map)
                  </Link>
                </li>
                {relatedLocations.map((loc) => (
                  <li key={loc.slug}>
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="body-link inline-flex items-center gap-1.5 text-sm"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      {service.shortName} in {loc.city}, TX
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Industry Standard Reference */}
            <div className="lg:col-span-3">
              <div className="h-full rounded-2xl border border-orange-200 bg-copper-soft p-5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-copper">
                  Industry Technical Reference
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {service.externalAuthority.note}
                </p>
                <a
                  href={service.externalAuthority.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="body-link mt-4 inline-flex items-center gap-1.5 text-sm"
                >
                  {service.externalAuthority.label}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service FAQ */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-center font-display text-3xl font-extrabold text-slate-ink">
            {service.name} FAQ
          </h2>
          <FaqAccordion items={service.faqs} />
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <PhoneBanner
          heading={`Get Direct Phone Pricing for ${service.name} in Cibolo`}
          subheading={`Call ${SITE_CONFIG.phoneDisplay} with your rough dimensions and city. We talk through realistic costs on the phone and schedule a free on-site laser check.`}
        />
      </div>
    </>
  );
}
