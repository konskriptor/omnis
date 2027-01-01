import Traseu, { metaTraseu } from '@/components/pagini/Traseu';
export const generateMetadata = async ({ params }) => metaTraseu('en', (await params).slug);
export default async function Pagina({ params }) { return <Traseu l="en" slug={(await params).slug} />; }
