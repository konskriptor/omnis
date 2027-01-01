'use client';
import { useMemo, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { cale, limbaDin, T } from '@/lib/limba';
import { cauta } from '@/lib/text';

export default function Cautare({ ghiduri, categorii, mare = false, initial = '' }) {
  const l = limbaDin(usePathname()), t = T(l);
  const [q, setQ] = useState(initial);
  const [ales, setAles] = useState(-1);
  const [deschis, setDeschis] = useState(false);
  const ref = useRef(null);
  const router = useRouter();
  const rez = useMemo(() => cauta(ghiduri, categorii, q).slice(0, 6), [q, ghiduri, categorii]);
  const nume = useMemo(() => Object.fromEntries(categorii.map((c) => [c.slug, c.nume])), [categorii]);
  const arata = deschis && q.trim().length > 1;
  const taste = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!rez.length) return;
      e.preventDefault();
      setDeschis(true);
      setAles((a) => (e.key === 'ArrowDown' ? (a + 1) % rez.length : (a <= 0 ? rez.length : a) - 1));
    } else if (e.key === 'Escape') setDeschis(false);
    else if (e.key === 'Enter' && arata && ales >= 0 && rez[ales]) {
      e.preventDefault();
      router.push(cale(l, 'ghid', rez[ales].slug));
    }
  };
  return (
    <form className={'cauta' + (mare ? ' mare' : '')} action={cale(l, 'cauta')} role="search" ref={ref}
      onFocus={() => setDeschis(true)} onBlur={(e) => { if (!ref.current.contains(e.relatedTarget)) setDeschis(false); }}>
      <Search size={mare ? 24 : 20} aria-hidden="true" />
      <input name="q" value={q} autoComplete="off" enterKeyHint="search" placeholder={mare ? t('Ce vrei să înveți astăzi?') : t('Ex.: cum repar un televizor')} aria-label={t('Caută un ghid')}
        role="combobox" aria-expanded={arata} aria-controls="sugestii" aria-autocomplete="list" aria-activedescendant={arata && ales >= 0 ? 'sug-' + ales : undefined}
        onChange={(e) => { setQ(e.target.value); setAles(-1); setDeschis(true); }} onKeyDown={taste} />
      <button type="submit">{t('Caută')}</button>
      {arata && (
        <div className="sugestii" id="sugestii" role="listbox" aria-label={t('Sugestii')}>
          {rez.map((g, i) => (
            <a key={g.slug} id={'sug-' + i} role="option" aria-selected={i === ales} href={cale(l, 'ghid', g.slug)}>
              <span>{g.titlu}</span><small>{nume[g.categorie]}{g.gata ? '' : ' · în pregătire'}</small>
            </a>
          ))}
          {!rez.length && <p>{t('Nu am găsit nimic. Încearcă un singur cuvânt, de exemplu „priză”.')}</p>}
        </div>
      )}
    </form>
  );
}
