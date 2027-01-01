import Ghid, { metaGhid } from '@/components/pagini/Ghid';
export const generateMetadata = async ({ params }) => metaGhid('en', (await params).slug);
export default async function Pagina({ params }) { return <Ghid l="en" slug={(await params).slug} />; }
