import Ghid, { metaGhid } from '@/components/pagini/Ghid';
export const generateMetadata = async ({ params }) => metaGhid('ro', (await params).slug);
export default async function Pagina({ params }) { return <Ghid l="ro" slug={(await params).slug} />; }
