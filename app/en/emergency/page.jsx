import Urgente from '@/components/pagini/Urgente';
import { meta } from '@/lib/pagina';
export const metadata = meta('en', 'urgente', 'Urgențe', 'Ce faci în primele minute: resuscitare, înec, sângerare, arsuri, electrocutare, monoxid de carbon. Sună la 112.');
export default function Pagina() { return <Urgente l="en" />; }
