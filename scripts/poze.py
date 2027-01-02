#!/usr/bin/env python3
"""Descarca pozele alese (scripts/poze-alese.json) de pe Wikimedia Commons, le micsoreaza si scrie content/poze.json cu autorul si licenta.
Pozele proprii: pune-le in folderul ale-mele, cu numele <slug>.jpg (poza principala) sau <slug>--3.jpg (pasul 3). Merg si numerele din scripts/poze-mele.json: 7.jpg sau 07.jpg. Au intaietate. Datele ascunse (GPS, telefon) se sterg."""
import html, io, json, os, re, time, urllib.error, urllib.parse, urllib.request
from PIL import Image, ImageOps
API = os.environ.get('COMMONS', 'https://commons.wikimedia.org/w/api.php')
UA = 'OMNIS-photos/1.0 (https://omnis.neuronul.ro; https://omnis.neuronul.ro/contact)'
S = os.environ.get('SITE', os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); C = S + '/content'; D = C + '/media/poze'; MELE = os.environ.get('ALE_MELE', S + '/../poze/ale-mele')
AUTOR = os.environ.get('AUTOR', 'Aurelian Dică (Bobi aka Neuron)'); PAUZA = float(os.environ.get('PAUZA', '1')); LAT = 1280
LIBER = re.compile(r'^(cc0|public domain|pd\b|cc[ -]by(-sa)? [1-4]\.[05])', re.I); os.makedirs(D, exist_ok=True)
curat = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s or ''))).strip()
citeste = lambda f, x: json.load(open(f, encoding='utf8')) if os.path.exists(f) else x
nume = lambda k: 'poze/' + re.sub(r'[^a-z0-9]+', '-', k) + '.webp'

def autor(a, u):
    # "own work" nu e un nume: folosim contul care a incarcat poza. Din adresele Flickr pastram numele.
    f = re.match(r'https?://(?:www\.)?flickr\.com/(?:photos|people)/([^/\s]+)', a)
    if f: return f[1] + ' (Flickr)'
    if not a or re.match(r'(own work|self[- ]made|unknown|uploader|me$|myself$)', a, re.I): a = u
    return a[:120] or 'necunoscut'

def ia(url):
    for i in range(6):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=60) as r: return r.read()
        except urllib.error.HTTPError as e:
            if e.code not in (429, 500, 502, 503, 504): raise
            x = e.headers.get('Retry-After') or ''; t = min(120, int(x) if x.isdigit() else 5 * 2 ** i)
        except (urllib.error.URLError, TimeoutError, ConnectionError): t = 5 * 2 ** i
        print('   astept', t, 's', flush=True); time.sleep(t)
    raise RuntimeError('fara raspuns')

def scrie(im, k):
    im = ImageOps.exif_transpose(im)
    if im.mode in ('RGBA', 'LA', 'P'): im = im.convert('RGBA'); f = Image.new('RGBA', im.size, '#fff'); f.alpha_composite(im); im = f
    im = im.convert('RGB'); im.thumbnail((LAT, 1400)); im.save(f'{C}/media/{nume(k)}.nou', 'WEBP', quality=78, method=6); os.replace(f'{C}/media/{nume(k)}.nou', f'{C}/media/{nume(k)}')
    return dict(f=nume(k), w=im.width, h=im.height)

def info(titluri):
    r = {}
    for i in range(0, len(titluri), 40):
        q = dict(action='query', format='json', formatversion=2, titles='|'.join(titluri[i:i + 40]), prop='imageinfo', iiprop='url|extmetadata|size|mime|user', iiurlwidth=LAT, iiextmetadatafilter='LicenseShortName|LicenseUrl|Artist')
        d = json.loads(ia(API + '?' + urllib.parse.urlencode(q)))['query']; n = {x['to']: x['from'] for x in d.get('normalized', [])}
        for x in d['pages']:
            if x.get('imageinfo'): r[n.get(x['title'], x['title'])] = x['imageinfo'][0]
        time.sleep(PAUZA)
    return r

def main():
    alese = citeste(S + '/scripts/poze-alese.json', {}); F = C + '/poze.json'; vechi = citeste(F, {}); nou = {}; rau = []
    cer = [k for k, v in alese.items() if vechi.get(k, {}).get('titlu') != v['titlu'] or not os.path.exists(f'{C}/media/{nume(k)}')]
    inf = info(sorted({alese[k]['titlu'] for k in cer})) if cer else {}
    for k, v in alese.items():
        alt = dict(ro=v['ro'], en=v['en'])
        if k not in cer: nou[k] = {**vechi[k], 'alt': alt}; continue
        i = inf.get(v['titlu'])
        if not i: rau.append((k, 'nu mai exista pe Commons')); continue
        m = {a: curat(str(b.get('value', ''))) for a, b in (i.get('extmetadata') or {}).items()}
        if not LIBER.match(m.get('LicenseShortName', '')): rau.append((k, 'licenta: ' + m.get('LicenseShortName', '?'))); continue
        try: p = scrie(Image.open(io.BytesIO(ia(i.get('thumburl') or i['url']))), k)
        except Exception as e: rau.append((k, type(e).__name__)); continue
        nou[k] = {**p, 'titlu': v['titlu'], 'pagina': i['descriptionurl'], 'autor': v.get('autor') or autor(m.get('Artist', ''), i.get('user', '')), 'licenta': m['LicenseShortName'], 'licentaUrl': m.get('LicenseUrl', ''), 'alt': alt}
        print('ok', k, os.path.getsize(f'{C}/media/{p["f"]}') // 1024, 'KB', flush=True); time.sleep(PAUZA)
    mele = 0
    if os.path.isdir(MELE):
        cat = {g['slug']: g['titlu'] for g in citeste(C + '/catalog.json', {})['ghiduri']}; sc = {x['slug']: x['nume'] for x in citeste(C + '/scule.json', [])}; en = citeste(C + '/en/ghiduri.json', {}); lista = citeste(S + '/scripts/poze-mele.json', {})
        for f in sorted(os.listdir(MELE)):
            if re.search(r'\.hei[cf]$', f, re.I): rau.append((f, 'e HEIC, salveaz-o ca JPG')); continue
            z = re.fullmatch(r'0*(\d+)\.(jpe?g|png|webp)', f, re.I); z = z and lista.get(z[1])
            if z:
                k = ('scule/' if z['slug'] in sc else 'ghid/') + z['slug']
                try: nou[k] = {**scrie(Image.open(f'{MELE}/{f}'), k), 'autor': AUTOR, 'alt': dict(ro=z['ro'], en=z['en'])}; mele += 1
                except OSError: rau.append((f, 'nu se poate citi'))
                continue
            x = re.fullmatch(r'([a-z0-9-]+?)(?:--(\d+))?\.(jpe?g|png|webp)', f, re.I)
            if not x or x[1] not in (sc if x[1] in sc else cat): rau.append((f, 'nume necunoscut')); continue
            s, n = x[1], x[2]; k = ('scule/' if s in sc else 'ghid/') + s + ('#' + n if n else ''); t = sc.get(s) or cat[s]
            nou[k] = {**scrie(Image.open(f'{MELE}/{f}'), k), 'autor': AUTOR, 'alt': dict(ro=t + (f', pasul {n}' if n else ''), en=en.get(s, {}).get('titlu', t) + (f', step {n}' if n else ''))}; mele += 1
    json.dump(nou, open(F + '.nou', 'w', encoding='utf8'), ensure_ascii=False, indent=1); os.replace(F + '.nou', F)
    bune = {p['f'] for p in nou.values()}
    for f in os.listdir(D):
        if 'poze/' + f not in bune: os.remove(f'{D}/{f}')
    print(f'\nGATA: {len(nou)} poze pe site ({mele} ale tale), {sum(os.path.getsize(f"{D}/{f}") for f in os.listdir(D)) // 1048576} MB')
    for x in rau: print('NU am pus', *x)
main()
