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

## Asistentul de căutare

Pornește dacă `OLLAMA_URL` este completat în `.env`. Traduce întrebarea în cuvinte de căutare, caută în ghiduri și în Kiwix, apoi rezumă ce a găsit, cu surse. Răspunde doar în rețeaua locală.

## Ce nu ajunge pe GitHub

Fișierul `.env`, propunerile primite (`date/`) și arhivele `.zim`.

## Surse

Hărțile globului: Natural Earth, domeniu public. Pictograme: Lucide, licență ISC. Fonturi: Sora și Manrope, licență OFL.
