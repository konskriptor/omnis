import Scula, { metaScula } from '@/components/pagini/Scula';
export const generateMetadata = async ({ params }) => metaScula('en', (await params).slug);
export default async function Pagina({ params }) { return <Scula l="en" slug={(await params).slug} />; }
