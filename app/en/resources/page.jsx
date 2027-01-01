import PaginaResurse, { metaPaginaResurse } from '@/components/pagini/PaginaResurse';
export const metadata = metaPaginaResurse('en');
export default function Pagina({ searchParams }) { return <PaginaResurse l="en" searchParams={searchParams} />; }
