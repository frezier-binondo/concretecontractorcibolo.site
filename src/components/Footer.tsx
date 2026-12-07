import React from 'react';
import Link from 'next/link';
import { Phone, MapPin, Clock, ExternalLink, ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';
import { SITE_CONFIG } from '@/lib/site-config';
import { SERVICES } from '@/data/services';
import { LOCATIONS } from '@/data/locations';

export function Footer() {
  return (
    <>
      <footer className="border-t border-slate-800 bg-slate-ink pb-24 text-stone-300 md:pb-12">
        <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Brand + Phone-Only Direct Block */}
            <div className="lg:col-span-4">
              <Logo variant="light" />
              <p className="mt-4 text-sm leading-relaxed text-stone-400">
                Engineered residential and commercial concrete contractor serving Cibolo,
                Schertz, Selma, New Braunfels, Universal City, and Converse, TX. Built for
                Guadalupe &amp; Bexar County clay soils—with direct phone estimates and fast
                online quote requests.
              </p>

              <div className="mt-6 space-y-3 rounded-2xl border border-white/10 bg-slate-deep p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-orange-400">
                  Call Direct for Free Estimates
                </p>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2.5 font-display text-2xl font-extrabold text-white transition hover:text-orange-400"
                >
                  <Phone className="h-5 w-5 text-orange-400" />
                  {SITE_CONFIG.phoneDisplay}
                </a>
                <div className="space-y-1 pt-2 text-xs text-stone-400">
                  {SITE_CONFIG.hours.map((h) => (
                    <div key={h.days} className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-orange-400/80" />
                        {h.days}
                      </span>
                      <span className="font-medium text-stone-200">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Services Silo Links */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Concrete Services
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <Link
                    href="/services"
                    className="font-semibold text-orange-400 underline underline-offset-4 hover:text-white"
                  >
                    All Services Overview
                  </Link>
                </li>
                {SERVICES.map((svc) => (
                  <li key={svc.slug}>
                    <Link
                      href={`/services/${svc.slug}`}
                      className="text-stone-300 transition hover:text-orange-400"
                    >
                      {svc.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Locations + Pages */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Service Areas
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <Link
                    href="/locations"
                    className="font-semibold text-orange-400 underline underline-offset-4 hover:text-white"
                  >
                    Cibolo (Home Base)
                  </Link>
                </li>
                {LOCATIONS.map((loc) => (
                  <li key={loc.slug}>
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="text-stone-300 transition hover:text-orange-400"
                    >
                      {loc.city}, {loc.state}
                    </Link>
                  </li>
                ))}
              </ul>

              <h3 className="mt-7 font-display text-sm font-bold uppercase tracking-wider text-white">
                Resources
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href="/blog" className="text-stone-300 transition hover:text-orange-400">
                    Concrete Blog
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="text-stone-300 transition hover:text-orange-400">
                    10 Concrete FAQs
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-stone-300 transition hover:text-orange-400">
                    Contact &amp; Service Map
                  </Link>
                </li>
              </ul>
            </div>

            {/* Visible Interactive Map in Footer */}
            <div className="lg:col-span-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="inline-flex items-center gap-1.5 font-display text-sm font-bold uppercase tracking-wider text-white">
                  <MapPin className="h-4 w-4 text-orange-400" />
                  Our Cibolo Service Map
                </h3>
                <a
                  href={SITE_CONFIG.mapShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-orange-400 underline underline-offset-4 hover:text-white"
                >
                  Open Map
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <div className="mt-3 overflow-hidden rounded-2xl border border-white/15 bg-slate-deep shadow-lg">
                <iframe
                  title="Valleyrock Concrete Cibolo Google Map Location"
                  src={SITE_CONFIG.mapEmbedUrl}
                  width="100%"
                  height="230"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full border-0"
                />
              </div>
              <a
                href={SITE_CONFIG.mapShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-orange-400/35 bg-orange-500/15 px-4 py-2.5 text-xs font-bold text-orange-300 transition hover:bg-orange-500 hover:text-white"
              >
                <span>View Valleyrock Concrete Cibolo on Google Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-stone-400 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {SITE_CONFIG.brandName}. Serving Cibolo &amp;
              Northeast San Antonio, TX.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/sitemap.xml" className="hover:text-orange-400">
                Sitemap
              </Link>
              <Link href="/robots.txt" className="hover:text-orange-400">
                Robots
              </Link>
              <a href={SITE_CONFIG.phoneHref} className="font-bold text-orange-400 hover:text-white">
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Tap-to-Call Conversion Bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-orange-500/30 bg-slate-ink/95 p-3 backdrop-blur-md md:hidden">
        <a
          href={SITE_CONFIG.phoneHref}
          className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-copper-bright py-3.5 font-display text-base font-extrabold text-white shadow-lg shadow-orange-600/30 active:scale-[0.99]"
        >
          <Phone className="h-5 w-5" />
          <span>Tap to Call {SITE_CONFIG.phoneDisplay}</span>
        </a>
      </div>
    </>
  );
}
