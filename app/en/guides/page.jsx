import Cauta from '@/components/pagini/Cauta';
import { meta } from '@/lib/pagina';
export const metadata = meta('en', 'cauta', 'Toate ghidurile');
export default function Pagina({ searchParams }) { return <Cauta l="en" searchParams={searchParams} />; }
