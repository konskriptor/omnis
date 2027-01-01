import { T } from '@/lib/limba';
const http = (u) => /^https?:\/\//.test(u || '');
export const Credit = ({ p, l = 'ro' }) => { const t = T(l); return <>{t('Foto')}: {p.autor}{p.licenta && <>, {http(p.licentaUrl) ? <a href={p.licentaUrl} rel="license noreferrer">{p.licenta}</a> : p.licenta}, <a href={p.pagina} rel="noreferrer">Wikimedia Commons</a></>}</>; };
export default function Foto({ p, l = 'ro', mare = false }) {
  return p ? <figure className={'foto' + (mare ? ' mare noprint' : '')} style={{ '--r': p.w / p.h }}><img src={'/media/' + p.f} width={p.w} height={p.h} alt={p.alt[l] || p.alt.ro} loading={mare ? undefined : 'lazy'} /><figcaption>{p.alt[l] || p.alt.ro}. <span><Credit p={p} l={l} /></span></figcaption></figure> : null;
}
