import Categorie, { metaCategorie } from '@/components/pagini/Categorie';
export const generateMetadata = async ({ params }) => metaCategorie('en', (await params).slug);
export default async function Pagina({ params }) { return <Categorie l="en" slug={(await params).slug} />; }
