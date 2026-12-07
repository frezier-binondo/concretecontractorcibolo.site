'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, Menu, X, ChevronDown, MapPin, ShieldCheck } from 'lucide-react';
import { Logo } from './Logo';
import { NAV_LINKS, SITE_CONFIG } from '@/lib/site-config';
import { SERVICES } from '@/data/services';
import { LOCATIONS } from '@/data/locations';

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'services' | 'locations' | null>(null);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-border bg-stone-bg/95 backdrop-blur-md">
      {/* Top Trust Strip */}
      <div className="bg-slate-ink text-stone-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-stone-300">
              <MapPin className="h-3.5 w-3.5 text-orange-400" />
              Serving Cibolo, Schertz, Selma, New Braunfels, Universal City &amp; Converse
            </span>
          </div>
          <div className="hidden items-center gap-4 md:flex">
            <span className="inline-flex items-center gap-1.5 text-stone-300">
              <ShieldCheck className="h-3.5 w-3.5 text-orange-400" />
              Free Local Concrete Estimates — Call or Request Online
            </span>
            <a
              href={SITE_CONFIG.phoneHref}
              className="font-bold text-orange-400 underline decoration-orange-400/70 underline-offset-4 transition hover:text-white"
            >
              Call {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Valleyrock Concrete Cibolo Home">
          <Logo />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            if (item.href === '/services') {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setOpenMenu('services')}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <Link
                    href="/services"
                    className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                      isActive
                        ? 'bg-orange-600/10 text-copper'
                        : 'text-slate-ink hover:bg-stone-soft hover:text-copper'
                    }`}
                  >
                    Services
                    <ChevronDown className="h-4 w-4 opacity-70" />
                  </Link>
                  {openMenu === 'services' && (
                    <div className="absolute left-0 top-full w-80 pt-2">
                      <div className="rounded-2xl border border-stone-border bg-white p-2.5 shadow-2xl ring-1 ring-black/5">
                        <Link
                          href="/services"
                          className="mb-1.5 block rounded-xl bg-stone-soft px-3 py-2 text-xs font-bold uppercase tracking-wider text-copper hover:bg-orange-100"
                        >
                          All 9 Concrete Services →
                        </Link>
                        <div className="grid grid-cols-1 gap-0.5">
                          {SERVICES.map((svc) => (
                            <Link
                              key={svc.slug}
                              href={`/services/${svc.slug}`}
                              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-ink transition hover:bg-orange-50 hover:text-copper"
                            >
                              {svc.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            if (item.href === '/locations') {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setOpenMenu('locations')}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <Link
                    href="/locations"
                    className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                      isActive
                        ? 'bg-orange-600/10 text-copper'
                        : 'text-slate-ink hover:bg-stone-soft hover:text-copper'
                    }`}
                  >
                    Locations
                    <ChevronDown className="h-4 w-4 opacity-70" />
                  </Link>
                  {openMenu === 'locations' && (
                    <div className="absolute left-0 top-full w-72 pt-2">
                      <div className="rounded-2xl border border-stone-border bg-white p-2.5 shadow-2xl ring-1 ring-black/5">
                        <Link
                          href="/locations"
                          className="mb-1.5 block rounded-xl bg-stone-soft px-3 py-2 text-xs font-bold uppercase tracking-wider text-copper hover:bg-orange-100"
                        >
                          Cibolo &amp; Nearby Markets →
                        </Link>
                        <div className="grid grid-cols-1 gap-0.5">
                          {LOCATIONS.map((loc) => (
                            <Link
                              key={loc.slug}
                              href={`/locations/${loc.slug}`}
                              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-ink transition hover:bg-orange-50 hover:text-copper"
                            >
                              {loc.city}, {loc.state}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-orange-600/10 text-copper'
                    : 'text-slate-ink hover:bg-stone-soft hover:text-copper'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Direct Phone CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-2 rounded-xl bg-copper-bright px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-600/25 transition hover:-translate-y-0.5 hover:bg-copper"
          >
            <Phone className="h-4 w-4" />
            <span>{SITE_CONFIG.phoneDisplay}</span>
          </a>
        </div>

        {/* Mobile Buttons */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-1.5 rounded-xl bg-copper-bright px-3.5 py-2.5 text-xs font-bold text-white shadow-md shadow-orange-600/20"
            aria-label={`Call ${SITE_CONFIG.phoneDisplay}`}
          >
            <Phone className="h-4 w-4" />
            <span>Call Now</span>
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-border bg-white text-slate-ink"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-stone-border bg-white lg:hidden">
          <div className="mx-auto max-w-7xl space-y-4 px-4 py-5">
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-stone-border bg-stone-bg px-3.5 py-2.5 text-sm font-bold text-slate-ink transition hover:border-copper hover:text-copper"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="border-t border-stone-border pt-4">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                9 Core Concrete Services
              </p>
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {SERVICES.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-orange-50 hover:text-copper"
                  >
                    {svc.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="border-t border-stone-border pt-4">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                Nearby Service Locations
              </p>
              <div className="flex flex-wrap gap-2">
                {LOCATIONS.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/locations/${loc.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg bg-stone-soft px-3 py-1.5 text-xs font-bold text-slate-ink hover:bg-orange-100 hover:text-copper"
                  >
                    {loc.city}, TX
                  </Link>
                ))}
              </div>
            </div>

            <a
              href={SITE_CONFIG.phoneHref}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-copper-bright px-5 py-3.5 text-base font-bold text-white shadow-lg"
            >
              <Phone className="h-5 w-5" />
              Call {SITE_CONFIG.phoneDisplay} Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
