import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ContentSection } from '@/types/content';
import { RichText } from './RichText';
import { FadeInUp } from './MotionPrimitives';

interface EditorialSectionProps {
  section: ContentSection;
  reverse?: boolean;
  tinted?: boolean;
}

export function EditorialSection({
  section,
  reverse = false,
  tinted = false,
}: EditorialSectionProps) {
  const hasImage = Boolean(section.image);

  return (
    <section
      id={section.id}
      className={`py-14 sm:py-16 ${tinted ? 'border-y border-stone-border bg-stone-soft/65' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`grid items-start gap-10 ${
            hasImage ? 'lg:grid-cols-12' : 'mx-auto max-w-4xl'
          }`}
        >
          <FadeInUp
            className={
              hasImage
                ? `lg:col-span-7 ${reverse ? 'lg:order-2' : 'lg:order-1'}`
                : ''
            }
          >
            {section.eyebrow && (
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-copper">
                {section.eyebrow}
              </p>
            )}
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-ink sm:text-3xl">
              {section.heading}
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-700">
              {section.paragraphs.map((paragraph, idx) => (
                <RichText key={idx} text={paragraph} />
              ))}
            </div>

            {section.bullets && section.bullets.length > 0 && (
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {section.bullets.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border border-stone-border bg-white p-3.5 text-sm leading-snug text-slate-700 shadow-xs"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-copper-bright" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </FadeInUp>

          {hasImage && section.image && (
            <FadeInUp
              delay={0.1}
              className={`lg:col-span-5 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}
            >
              <div className="group sticky top-28 overflow-hidden rounded-3xl border border-stone-border bg-white p-2 shadow-xl">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={section.image}
                    alt={section.imageAlt || section.heading}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                {section.imageAlt && (
                  <p className="px-3 py-2.5 text-xs font-medium text-slate-500">
                    {section.imageAlt}
                  </p>
                )}
              </div>
            </FadeInUp>
          )}
        </div>
      </div>
    </section>
  );
}
