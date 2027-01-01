import Contact from '@/components/pagini/Contact';
import { meta } from '@/lib/pagina';
export const metadata = { ...meta('ro', 'contact', 'Contact și propuneri') };
export default function Pagina({ searchParams }) { return <Contact l="ro" searchParams={searchParams} />; }
