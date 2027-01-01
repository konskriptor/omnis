import Cauta from '@/components/pagini/Cauta';
import { meta } from '@/lib/pagina';
export const metadata = meta('ro', 'cauta', 'Toate ghidurile');
export default function Pagina({ searchParams }) { return <Cauta l="ro" searchParams={searchParams} />; }
