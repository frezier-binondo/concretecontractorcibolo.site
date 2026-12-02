import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Phone, Calendar, Clock, CheckCircle2, ExternalLink, ArrowLeft } from 'lucide-react';
import { BLOG_POSTS, getBlogPostBySlug } from '@/data/blog';
import { SITE_CONFIG } from '@/lib/site-config';
import { RichText } from '@/components/RichText';
import { PhoneBanner } from '@/components/PhoneCta';
import { JsonLd } from '@/components/JsonLd';
import { FadeInUp, HoverCard } from '@/components/MotionPrimitives';

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: {
      canonical: `${SITE_CONFIG.domain}/blog/${post.slug}`,
    },
    openGraph: {
      type: 'article',
      title: post.metaTitle,
      description: post.metaDescription,
      publishedTime: post.publishedAt,
      images: [{ url: post.heroImage, alt: post.heroImageAlt }],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.metaDescription,
    image: `${SITE_CONFIG.domain}${post.heroImage}`,
    datePublished: post.publishedAt,
    author: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.domain,
    },
  };

  return (
    <>
      <JsonLd data={articleSchema} />

      <article>
        {/* Header */}
        <header className="relative overflow-hidden bg-slate-ink py-14 text-white sm:py-20">
          <div className="bg-architectural-grid-dark pointer-events-none absolute inset-0 opacity-45" />
          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/blog"
              className="mb-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-300 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Concrete Blog
            </Link>

            <FadeInUp>
              <span className="block text-xs font-extrabold uppercase tracking-[0.18em] text-orange-400">
                {post.category}
              </span>
              <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                {post.title}
              </h1>
              <div className="mt-5 flex flex-wrap items-center gap-5 text-xs font-medium text-stone-300">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-orange-400" />
                  Published {post.publishedAt}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-orange-400" />
                  {post.readTime}
                </span>
                <span>By {post.author}</span>
              </div>
            </FadeInUp>
          </div>
        </header>

        {/* Featured Image */}
        <div className="mx-auto -mt-8 max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-stone-border bg-white p-2 shadow-2xl">
            <img
              src={post.heroImage}
              alt={post.heroImageAlt}
              className="aspect-[16/9] w-full rounded-2xl object-cover"
            />
          </div>
        </div>

        {/* Body */}
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          {/* Key Takeaways */}
          <FadeInUp className="mb-10 rounded-2xl border border-orange-200 bg-copper-soft p-6">
            <h2 className="font-display text-lg font-extrabold text-slate-ink">
              Key Field Takeaways
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
              {post.takeaways.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-copper-bright" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </FadeInUp>

          {/* Sections */}
          <div className="space-y-12">
            {post.sections.map((section) => (
              <section key={section.id} id={section.id}>
                <h2 className="font-display text-2xl font-extrabold text-slate-ink sm:text-3xl">
                  {section.heading}
                </h2>
                {section.image && (
                  <div className="my-6 overflow-hidden rounded-2xl border border-stone-border bg-white p-1.5 shadow-md">
                    <img
                      src={section.image}
                      alt={section.imageAlt || section.heading}
                      loading="lazy"
                      className="aspect-[16/9] w-full rounded-xl object-cover"
                    />
                    {section.imageAlt && (
                      <p className="px-3 py-2 text-xs text-slate-500">{section.imageAlt}</p>
                    )}
                  </div>
                )}
                <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-700">
                  {section.paragraphs.map((p, idx) => (
                    <RichText key={idx} text={p} />
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Authoritative Reference + Direct Phone Callout */}
          <div className="mt-12 grid gap-6 rounded-3xl border border-stone-border bg-white p-6 shadow-sm sm:grid-cols-2">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-copper">
                External Technical Reference
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Verify technical concrete standards and municipal rules cited in this guide:
              </p>
              <a
                href={post.externalAuthority.url}
                target="_blank"
                rel="noopener noreferrer"
                className="body-link mt-3 inline-flex items-center gap-1.5 text-sm"
              >
                {post.externalAuthority.label}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="flex flex-col justify-center rounded-2xl bg-slate-ink p-5 text-white">
              <p className="text-xs font-bold uppercase tracking-wider text-orange-400">
                Phone-Only Direct Estimate
              </p>
              <p className="mt-1 text-sm text-stone-300">
                Ready to price your Cibolo concrete project? Call us directly:
              </p>
              <a
                href={SITE_CONFIG.phoneHref}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-copper-bright px-4 py-3 font-display text-base font-extrabold text-white transition hover:bg-orange-500"
              >
                <Phone className="h-4 w-4" />
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Related Blog Guides */}
          <section className="mt-16 border-t border-stone-border pt-12">
            <h2 className="font-display text-2xl font-extrabold text-slate-ink">
              More Cibolo Concrete Guides
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {otherPosts.map((other) => (
                <HoverCard
                  key={other.slug}
                  className="flex flex-col overflow-hidden rounded-2xl border border-stone-border bg-white shadow-xs"
                >
                  <img
                    src={other.heroImage}
                    alt={other.heroImageAlt}
                    loading="lazy"
                    className="h-36 w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-display text-sm font-extrabold leading-snug text-slate-ink">
                      <Link href={`/blog/${other.slug}`} className="hover:text-copper">
                        {other.title}
                      </Link>
                    </h3>
                    <Link href={`/blog/${other.slug}`} className="body-link mt-3 w-fit text-xs">
                      Read Guide →
                    </Link>
                  </div>
                </HoverCard>
              ))}
            </div>
          </section>
        </div>
      </article>

      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <PhoneBanner />
      </div>
    </>
  );
}
