import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Phone,
  MapPin,
  Clock,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  ClipboardList,
  ShieldCheck,
} from 'lucide-react';
import { CALLER_CHECKLIST, SITE_CONFIG } from '@/lib/site-config';
import { RichText } from '@/components/RichText';
import { QuoteForm } from '@/components/QuoteForm';
import { JsonLd } from '@/components/JsonLd';
import { FadeInUp } from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Contact Valleyrock Concrete Cibolo | Call +1 (726) 268-4248',
  description:
    'Request a free concrete estimate or call +1 (726) 268-4248. Serving Cibolo, Schertz, Selma, New Braunfels, Universal City & Converse, TX.',
  alternates: {
    canonical: `${SITE_CONFIG.domain}/contact`,
  },
};

export default function ContactPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
      { '@type': 'ListItem', position: 2, name: 'Contact Us', item: `${SITE_CONFIG.domain}/contact` },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      {/* Phone-Only Hero */}
      <section className="relative overflow-hidden bg-slate-ink py-16 text-white sm:py-20">
        <div className="bg-architectural-grid-dark pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs font-semibold text-stone-400">
            <Link href="/" className="hover:text-orange-400">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-orange-400">Contact Us</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <FadeInUp className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/35 bg-orange-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                Direct Phone &amp; Fast Online Concrete Estimates
              </span>
              <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
                Contact Valleyrock Concrete Cibolo
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-300">
                Call our Cibolo estimating line directly or send your project details using the
                quick form below. We review driveways, patios, slabs, and repairs across Cibolo
                and Northeast San Antonio and schedule free on-site laser measurements.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-3 rounded-2xl bg-copper-bright px-8 py-5 font-display text-2xl font-extrabold text-white shadow-xl shadow-orange-600/35 transition hover:-translate-y-0.5 hover:bg-orange-500"
                >
                  <Phone className="h-6 w-6" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>
              <p className="mt-3 text-xs text-stone-400">
                Tap to call immediately from any mobile phone · Serving Cibolo &amp; NE San Antonio
              </p>
            </FadeInUp>

            <FadeInUp delay={0.1} className="lg:col-span-5">
              <div className="rounded-3xl border border-white/15 bg-slate-deep/90 p-6 shadow-2xl sm:p-7">
                <h2 className="inline-flex items-center gap-2 font-display text-lg font-extrabold text-white">
                  <Clock className="h-5 w-5 text-orange-400" />
                  Direct Phone Hours &amp; Dispatch
                </h2>
                <div className="mt-4 space-y-3 border-b border-white/10 pb-5 text-sm">
                  {SITE_CONFIG.hours.map((h) => (
                    <div key={h.days} className="flex items-center justify-between gap-2">
                      <span className="text-stone-300">{h.days}</span>
                      <span className="font-bold text-white">{h.time}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 space-y-2 text-sm text-stone-300">
                  <p className="inline-flex items-center gap-2 font-bold text-orange-300">
                    <MapPin className="h-4 w-4" />
                    Primary Hub: Cibolo, TX ({SITE_CONFIG.counties})
                  </p>
                  <p className="text-xs leading-relaxed text-stone-400">
                    If all lines are on an active concrete pour, leave your name, city, and brief
                    scope on voicemail—we return local calls promptly the same business day.
                  </p>
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Main Content: Estimate Form + Checklist + Interactive Map */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Column: Free Concrete Estimate Form + Caller Checklist */}
            <div className="space-y-8 lg:col-span-6">
              <FadeInUp>
                <QuoteForm
                  sourcePage="Contact Us"
                  defaultCity="Cibolo, TX"
                  heading="Send Your Concrete Project Details"
                  subheading="Complete the short form below and our Cibolo estimator will reach out promptly with next steps and a free on-site measurement."
                />
              </FadeInUp>

              <FadeInUp delay={0.05} className="rounded-3xl border border-orange-200 bg-copper-soft p-6 sm:p-8">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-copper-bright text-white">
                  <ClipboardList className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-display text-2xl font-extrabold text-slate-ink">
                  What to Have Ready When Calling +1 (726) 268-4248
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  Prefer to talk right away? Having these five quick notes ready lets our estimator
                  give you honest local ranges in minutes:
                </p>
                <ol className="mt-5 space-y-4">
                  {CALLER_CHECKLIST.map((item, idx) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-copper-bright text-xs font-extrabold text-white">
                        {idx + 1}
                      </span>
                      <div>
                        <p className="font-display text-sm font-extrabold text-slate-ink">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-sm leading-relaxed text-slate-700">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </FadeInUp>

              {/* Explain the Problem + When Pro Needed + 5 Internal & 1 External Links */}
              <FadeInUp delay={0.08} className="rounded-3xl border border-stone-border bg-white p-6 shadow-sm sm:p-8">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-display text-2xl font-extrabold text-slate-ink">
                  When to Call a Professional Concrete Crew
                </h2>
                <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-700">
                  <RichText text="Across Cibolo, [Schertz, TX](/locations/schertz-tx), [Selma, TX](/locations/selma-tx), [New Braunfels, TX](/locations/new-braunfels-tx), [Universal City, TX](/locations/universal-city-tx), and [Converse, TX](/locations/converse-tx), active clay soils punish shallow or unreinforced concrete quickly. Call a qualified crew whenever cracks open past a quarter inch, panels drop along garage seams, or storm runoff drains toward your home foundation." />
                  <RichText text="Whether you need a complete [concrete driveway installation](/services/concrete-driveway-installation), a backyard [concrete patio installation](/services/concrete-patio-installation), engineered [concrete slab installation](/services/concrete-slab-installation), structural [concrete repair](/services/concrete-repair), or same-day [concrete leveling](/services/concrete-leveling), we also verify municipal pre-pour rules through offices like the [City of Cibolo Building Permits & Inspections](https://cibolotx.gov/business/building_permits___inspections/) portal before setting forms." />
                </div>

                <ul className="mt-5 space-y-2 text-sm text-slate-700">
                  {[
                    'Free on-site laser elevation checks across Cibolo and nearby markets.',
                    'Written line-item scope listing PSI, thickness, rebar spacing, and base rock.',
                    'Unbiased diagnostics — we tell you honestly when repair beats replacement.',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-copper-bright" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </FadeInUp>
            </div>

            {/* Right Column: Large Visible Interactive Google Map + Direct Link */}
            <div className="space-y-6 lg:col-span-6">
              <FadeInUp delay={0.1} className="overflow-hidden rounded-3xl border border-stone-border bg-white p-3 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-2 px-3 pb-3 pt-1">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-copper">
                      Live Service Area Map
                    </p>
                    <h2 className="font-display text-xl font-extrabold text-slate-ink">
                      Valleyrock Concrete Cibolo
                    </h2>
                  </div>
                  <a
                    href={SITE_CONFIG.mapShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="body-link inline-flex items-center gap-1.5 text-sm"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>

                <div className="overflow-hidden rounded-2xl border border-stone-border">
                  <iframe
                    title="Valleyrock Concrete Cibolo Interactive Google Map"
                    src={SITE_CONFIG.mapEmbedUrl}
                    width="100%"
                    height="460"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="block w-full border-0"
                  />
                </div>

                <div className="mt-4 flex flex-col gap-3 p-2 sm:flex-row">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-copper-bright px-5 py-3.5 font-display text-base font-extrabold text-white shadow-md transition hover:bg-copper"
                  >
                    <Phone className="h-5 w-5" />
                    Call {SITE_CONFIG.phoneDisplay}
                  </a>
                  <a
                    href={SITE_CONFIG.mapShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-stone-border bg-stone-bg px-5 py-3.5 text-sm font-bold text-slate-ink transition hover:border-copper hover:text-copper"
                  >
                    <MapPin className="h-4 w-4 text-copper" />
                    Get Directions / View Pin
                  </a>
                </div>
              </FadeInUp>

              {/* Quick Resource Links */}
              <div className="rounded-3xl border border-stone-border bg-white p-6 shadow-sm">
                <h3 className="font-display text-lg font-extrabold text-slate-ink">
                  Explore Before You Call
                </h3>
                <div className="mt-4 flex flex-wrap gap-3 text-sm">
                  <Link href="/services" className="body-link">
                    All 9 Concrete Services
                  </Link>
                  <Link href="/locations" className="body-link">
                    Cibolo &amp; Nearby Locations
                  </Link>
                  <Link href="/blog" className="body-link">
                    Cibolo Concrete Blog
                  </Link>
                  <Link href="/faq" className="body-link">
                    10 Concrete FAQs
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
