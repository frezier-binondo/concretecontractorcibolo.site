export interface ContentSection {
  id: string;
  heading: string;
  eyebrow?: string;
  image?: string;
  imageAlt?: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  shortName: string;
  category: 'Installation' | 'Repair & Restoration' | 'Decorative & Structural';
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  heroTagline: string;
  heroSummary: string;
  heroImage: string;
  heroImageAlt: string;
  problemSummary: string;
  whenToCallPro: string[];
  callerPrepNotes: string[];
  specs: { label: string; value: string }[];
  sections: ContentSection[];
  faqs: FAQItem[];
  relatedServiceSlugs: string[];
  relatedLocationSlugs: string[];
  externalAuthority: {
    label: string;
    url: string;
    note: string;
  };
}

export interface LocationItem {
  slug: string;
  city: string;
  state: string;
  county: string;
  corridorNote: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  heroTagline: string;
  heroSummary: string;
  heroImage: string;
  heroImageAlt: string;
  neighborhoods: string[];
  zipCodes: string[];
  permitDepartment: string;
  permitUrl: string;
  permitSummary: string;
  soilProfile: string;
  problemSummary: string;
  whenToCallPro: string[];
  sections: ContentSection[];
  faqs: FAQItem[];
  neighborSlugs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  publishedAt: string;
  readTime: string;
  author: string;
  heroImage: string;
  heroImageAlt: string;
  excerpt: string;
  sections: ContentSection[];
  takeaways: string[];
  externalAuthority: {
    label: string;
    url: string;
  };
}
