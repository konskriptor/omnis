import { headers } from 'next/headers';
import { adresaLocala } from '@/lib/arhive';
import { configurat } from '@/lib/asistent';
import ListaGhiduri from './ListaGhiduri';

// In reteaua locala, subiectele fara ghid duc la asistent
export default async function Lista(p) {
  const h = await headers();
  return <ListaGhiduri {...p} asistent={configurat() && !h.get('cf-connecting-ip') && Boolean(adresaLocala(h.get('host')))} />;
}
