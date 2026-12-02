import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone, BookOpen, Calendar, Clock } from 'lucide-react';
import { BLOG_HUB_METADATA, BLOG_HUB_EDITORIAL, BLOG_POSTS } from '@/data/blog';
import { SITE_CONFIG } from '@/lib/site-config';
import { EditorialSection } from '@/components/EditorialSection';
import { PhoneBanner } from '@/components/PhoneCta';
import { JsonLd } from '@/components/JsonLd';
import {
  FadeInUp,
  StaggerContainer,
  StaggerItem,
  HoverCard,
} from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: BLOG_HUB_METADATA.title,
  description: BLOG_HUB_METADATA.description,
  alternates: {
    canonical: `${SITE_CONFIG.domain}/blog`,
  },
};

export default function BlogHubPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_CONFIG.domain}/blog` },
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
            <span className="text-orange-400">Blog</span>
          </nav>

          <FadeInUp className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/35 bg-orange-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
              <BookOpen className="h-3.5 w-3.5" />
              Cibolo &amp; NE San Antonio Field Guides
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
              {BLOG_HUB_METADATA.h1}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-stone-300">
              {BLOG_HUB_METADATA.heroLead}
            </p>
            <div className="mt-7">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2.5 rounded-2xl bg-copper-bright px-6 py-3.5 font-display text-base font-extrabold text-white shadow-lg shadow-orange-600/30 transition hover:bg-orange-500"
              >
                <Phone className="h-5 w-5" />
                Questions? Call {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Featured Blog Articles Grid */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid gap-8 md:grid-cols-2">
            {BLOG_POSTS.map((post) => (
              <StaggerItem key={post.slug}>
                <HoverCard className="group flex h-full flex-col overflow-hidden rounded-3xl border border-stone-border bg-white shadow-sm transition-shadow hover:shadow-xl">
                  <div className="relative h-60 overflow-hidden">
                    <img
                      src={post.heroImage}
                      alt={post.heroImageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-slate-ink/85 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
                      {post.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-copper" />
                        {post.publishedAt}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-copper" />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-2xl font-extrabold leading-snug text-slate-ink">
                      <Link href={`/blog/${post.slug}`} className="hover:text-copper">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                      {post.excerpt}
                    </p>
                    <ul className="mt-4 space-y-1.5 border-t border-stone-border/70 pt-4 text-xs text-slate-600">
                      {post.takeaways.slice(0, 2).map((t, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper-bright" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 pt-2">
                      <Link href={`/blog/${post.slug}`} className="body-link text-sm">
                        Read Complete Guide →
                      </Link>
                    </div>
                  </div>
                </HoverCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Editorial Homeowner Advice (brings Blog Hub past 1,000+ words with 5+ internal + 1 external link) */}
      {BLOG_HUB_EDITORIAL.map((section, idx) => (
        <EditorialSection
          key={section.id}
          section={section}
          reverse={idx % 2 === 1}
          tinted={idx % 2 === 0}
        />
      ))}

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <PhoneBanner
          heading="Have a Specific Concrete Question About Your Property?"
          subheading="Skip guessing from generic internet articles. Call +1 (726) 268-4248 to talk directly with a local Cibolo concrete estimator."
        />
      </div>
    </>
  );
}
