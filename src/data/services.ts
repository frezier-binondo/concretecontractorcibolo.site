import { SERVICES_PART_1 } from './services-part1';
import { SERVICES_PART_2 } from './services-part2';
import { ServiceItem } from '@/types/content';

export const SERVICES: ServiceItem[] = [...SERVICES_PART_1, ...SERVICES_PART_2];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getRelatedServices(slugs: string[]): ServiceItem[] {
  return slugs
    .map((slug) => SERVICES.find((s) => s.slug === slug))
    .filter((item): item is ServiceItem => Boolean(item));
}
