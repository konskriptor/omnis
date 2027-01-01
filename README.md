# OMNIS

Tot ce ai nevoie să știi. Ghiduri practice în română: reparații, supraviețuire, casă, grădină. Fără reclame.

## Pornire

```bash
cp .env.example .env    # completează adresa de contact
mkdir -p ../arhive
docker compose up -d --build
```

Site-ul răspunde pe portul 3400, iar `/sanatate` arată câte ghiduri sunt gata.

## Cum adaugi un ghid

1. Găsește `slug`-ul subiectului în `content/catalog.json`.
2. Creează `content/ghiduri/<slug>.yaml`, după modelul `cum-folosesti-o-busola.yaml`.
3. Pune imaginile în `content/media/`.

Ghidul apare imediat, fără reconstruire.

## Biblioteca offline (Kiwix)

```bash
bash scripts/descarca-arhive.sh texte      # sau: video, toate
docker compose --profile arhive up -d
```

Arhivele stau în `../arhive`, în afara proiectului. Lista lor este în `content/arhive.tsv`. Portul 3401 este doar pentru rețeaua locală: unele colecții și filme nu au licența verificată pentru publicare.

## Modulele

- `lib/domenii.js`: cele 7 domenii de pe prima pagină, care sunt și pachetele offline.
- `lib/calcule.js`: calculatoarele. Adaugi unul nou în listă și apare singur pe site.
- `public/sw.js` și `lib/pachete.js`: citirea fără internet. Merge doar pe HTTPS.
- `content/pachete/`: PDF-urile de pe pagina „Fără internet”, generate din ghiduri. Nu se schimbă singure când modifici un ghid.
- `content/scule.json`, `content/trasee.json`, `content/calendar.json`: enciclopedia sculelor, Academia și calendarul grădinii.
- `lib/identifica.js`: recunoașterea sculelor și a pieselor din poze, doar în rețeaua locală. Plantele, ciupercile, medicamentele și muniția primesc un text fix, nu un răspuns de la AI.
- `content/en/`: ghidurile traduse (`ghiduri/<slug romanesc>.yaml`), titlurile și adresele lor (`ghiduri.json`), categoriile, sculele (`scule.json`), traseele Academiei (`trasee.json`), plantele din calendar, resursele și numele surselor. Textele interfeței și ale calculatoarelor sunt în `lib/texte/en.json`. Sursele, imaginile și filmele vin din ghidul românesc. Dacă schimbi un ghid românesc, schimbă și traducerea.
- `lib/texte/en.json`, `lib/limba.js`, `proxy.js`: textele interfeței și adresele fiecărei limbi. Paginile comune sunt în `components/pagini/`.
- `scripts/poze.py`, `scripts/poze-alese.json`: pozele de pe Wikimedia Commons și cele proprii. Scriptul scrie `content/poze.json` (autor, licență) și `content/media/poze/`.
- `lib/geo.js`: coordonate, UTM, distanțe și poziția soarelui pentru Navigator.
- `lib/colectie.js`: favorite și pași bifați, doar în browser.

## Asistentul de căutare

Pornește dacă `OLLAMA_URL` este completat în `.env`. Traduce întrebarea în cuvinte de căutare, caută în ghiduri și în Kiwix, apoi rezumă ce a găsit, cu surse. Răspunde doar în rețeaua locală.

## Ce nu ajunge pe GitHub

Fișierul `.env`, propunerile primite (`date/`) și arhivele `.zim`.

## Surse

Hărțile globului: Natural Earth, domeniu public. Pictograme: Lucide, licență ISC. Fonturi: Sora și Manrope, licență OFL.
