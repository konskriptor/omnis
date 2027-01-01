import Traseu, { metaTraseu } from '@/components/pagini/Traseu';
export const generateMetadata = async ({ params }) => metaTraseu('ro', (await params).slug);
export default async function Pagina({ params }) { return <Traseu l="ro" slug={(await params).slug} />; }
