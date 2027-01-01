import ColectiaMea from '@/components/pagini/ColectiaMea';
import { meta } from '@/lib/pagina';
export const metadata = { ...meta('ro', 'colectia', 'Colecția mea'), robots: { index: false } };
export default function Pagina() { return <ColectiaMea l="ro" />; }
