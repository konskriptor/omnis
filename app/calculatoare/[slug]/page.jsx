import Calcul, { metaCalcul } from '@/components/pagini/Calcul';
export const generateMetadata = async ({ params }) => metaCalcul('ro', (await params).slug);
export default async function Pagina({ params }) { return <Calcul l="ro" slug={(await params).slug} />; }
