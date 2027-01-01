import { T } from '@/lib/limba';
// 112 nu merge peste tot, iar cine citeste in alta limba poate fi oriunde
export default function Numere({ l }) { return <p className="mesaj neutru">{T(l)('112 este numărul de urgență din România și din toată Uniunea Europeană. În alte țări sună la numărul local, de exemplu 999 în Marea Britanie sau 911 în SUA și Canada.')}</p>; }
