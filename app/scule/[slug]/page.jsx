import Scula, { metaScula } from '@/components/pagini/Scula';
export const generateMetadata = async ({ params }) => metaScula('ro', (await params).slug);
export default async function Pagina({ params }) { return <Scula l="ro" slug={(await params).slug} />; }
