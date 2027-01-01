import { SITE_URL } from '@/lib/date';
export const dynamic = 'force-dynamic';
export default function robots() { return { rules: { userAgent: '*', disallow: ['/api/', '/asistent', '/identifica', '/en/identify', '/biblioteca', '/colectia-mea'] }, sitemap: SITE_URL() + '/sitemap.xml' }; }
