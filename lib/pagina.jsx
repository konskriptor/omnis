import { adrese, T } from '@/lib/limba';
// metadate identice ca forma in toate limbile
export const meta = (l, k, titlu, descriere, s) => ({ title: titlu && T(l)(titlu), description: descriere && T(l)(descriere), alternates: adrese(l, k, s) });
