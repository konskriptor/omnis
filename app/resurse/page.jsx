import PaginaResurse, { metaPaginaResurse } from '@/components/pagini/PaginaResurse';
export const metadata = metaPaginaResurse('ro');
export default function Pagina({ searchParams }) { return <PaginaResurse l="ro" searchParams={searchParams} />; }
