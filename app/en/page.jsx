import Acasa from '@/components/pagini/Acasa';
import { meta } from '@/lib/pagina';
export const metadata = { ...meta('en', 'acasa'), title: { absolute: 'OMNIS – Everything you need to know' } };
export default function Pagina() { return <Acasa l="en" />; }
