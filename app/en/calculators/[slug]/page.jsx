import Calcul, { metaCalcul } from '@/components/pagini/Calcul';
export const generateMetadata = async ({ params }) => metaCalcul('en', (await params).slug);
export default async function Pagina({ params }) { return <Calcul l="en" slug={(await params).slug} />; }
