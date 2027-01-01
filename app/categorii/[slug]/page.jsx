import Categorie, { metaCategorie } from '@/components/pagini/Categorie';
export const generateMetadata = async ({ params }) => metaCategorie('ro', (await params).slug);
export default async function Pagina({ params }) { return <Categorie l="ro" slug={(await params).slug} />; }
