import ColectiaMea from '@/components/pagini/ColectiaMea';
import { meta } from '@/lib/pagina';
export const metadata = { ...meta('en', 'colectia', 'Colecția mea'), robots: { index: false } };
export default function Pagina() { return <ColectiaMea l="en" />; }
