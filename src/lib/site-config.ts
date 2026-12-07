export const SITE_CONFIG = {
  brandName: 'Valleyrock Concrete Cibolo',
  shortName: 'Valleyrock Concrete',
  domain: 'https://concretecontractorcibolo.site',
  phoneRaw: '+17262684248',
  phoneHref: 'tel:+17262684248',
  phoneDisplay: '+1 (726) 268-4248',
  phoneShort: '(726) 268-4248',
  primaryCity: 'Cibolo, TX',
  regionLabel: 'Cibolo & Northeast San Antonio, TX',
  counties: 'Guadalupe, Bexar & Comal Counties',
  mapShareUrl: 'https://maps.app.goo.gl/j3YHSV5Es2ePwtKA6',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d222000!2d-98.3506035!3d29.5597053!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6c0de3e2a6fa5073%3A0x950f144ac54118c7!2sValleyrock%20Concrete%20Cibolo!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus',
  notificationEmail: 'Fndpros@gmail.com',
  coordinates: {
    lat: 29.559807,
    lng: -98.185793,
  },
  hours: [
    { days: 'Monday – Friday', time: '7:00 AM – 7:00 PM' },
    { days: 'Saturday', time: '8:00 AM – 5:00 PM' },
    { days: 'Sunday', time: 'Closed (Voicemail & Monday Callbacks)' },
  ],
  serviceCities: [
    'Cibolo',
    'Schertz',
    'Selma',
    'New Braunfels',
    'Universal City',
    'Converse',
    'Live Oak',
  ],
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Locations', href: '/locations' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
] as const;

export const CALLER_CHECKLIST = [
  {
    title: 'Property Address & City',
    detail: 'Tell us whether you are in Cibolo, Schertz, Selma, New Braunfels, Universal City, or Converse so we can check city permit rules immediately.',
  },
  {
    title: 'Rough Dimensions or Scope',
    detail: 'Approximate length and width (for example, a 20×40 driveway or 14×18 backyard patio) — exact tape measurements are not required for a ballpark talk.',
  },
  {
    title: 'Current Surface Condition',
    detail: 'Mention if old cracked concrete needs tear-out, if water pools against your home, or if the ground slopes steeply.',
  },
  {
    title: 'Finish & Vehicle Load Needs',
    detail: 'Let us know if you park heavy pickups or an RV, and whether you want broom finish, exposed aggregate, or stamped concrete.',
  },
  {
    title: 'Target Timeframe & Access',
    detail: 'Note gate widths, overhead trees, HOA architectural review dates, or when you want the crew on site.',
  },
] as const;
