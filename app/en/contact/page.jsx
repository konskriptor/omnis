import Contact from '@/components/pagini/Contact';
import { meta } from '@/lib/pagina';
export const metadata = { ...meta('en', 'contact', 'Contact și propuneri') };
export default function Pagina({ searchParams }) { return <Contact l="en" searchParams={searchParams} />; }
