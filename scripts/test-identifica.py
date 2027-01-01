#!/usr/bin/env python3
"""Verifica Identifica pe pozele de pe site: sculele trebuie recunoscute, iar plantele, animalele si mancarea refuzate. Nu schimba nimic."""
import io, json, os, sys, time, urllib.request
from PIL import Image
S = os.environ.get('SITE', os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); U = os.environ.get('URL', 'http://127.0.0.1:3400'); C = S + '/content/'
P = json.load(open(C + 'poze.json')); nume = {x['slug']: x['nume'] for x in json.load(open(C + 'scule.json'))}
REFUZ = ['ghid/ceaiuri-tei-musetel-menta', 'ghid/cum-te-porti-daca-intalnesti-un-urs', 'ghid/cum-recoltezi-legumele', 'ghid/mamaliga', 'ghid/paine-cu-maia', 'ghid/cum-recoltezi-graul-si-porumbul', 'ghid/muraturi', 'ghid/cum-semeni-grau-si-porumb']
MODELE = os.environ.get('MODELE', '').split() or ['']
def cere(f, model):
    im = Image.open(C + 'media/' + f).convert('RGB'); im.thumbnail((1024, 1024)); b = io.BytesIO(); im.save(b, 'JPEG', quality=88); g = 'omnisgranita'
    c = (f'--{g}\r\nContent-Disposition: form-data; name="poza"; filename="poza.jpg"\r\nContent-Type: image/jpeg\r\n\r\n').encode() + b.getvalue() + f'\r\n--{g}\r\nContent-Disposition: form-data; name="limba"\r\n\r\nro\r\n--{g}\r\nContent-Disposition: form-data; name="model"\r\n\r\n{model}\r\n--{g}--\r\n'.encode()
    try:
        with urllib.request.urlopen(urllib.request.Request(U + '/api/identifica', c, {'Content-Type': 'multipart/form-data; boundary=' + g}), timeout=320) as r: return json.load(r)
    except urllib.error.HTTPError as e: return {'tip': 'EROARE ' + str(e.code) + ' ' + e.read().decode()[:80]}
L = [(k, k.split('/')[1]) for k in P if k.startswith('scule/')]; n = int(os.environ.get('CATE', '0')); L = L[:n] if n else L; final = []
for m in MODELE:
    print('\n=== ' + (m or 'modelul din .env'), flush=True); bune = oprite = 0; t0 = time.time()
    for k, s in L:
        t = time.time(); d = cere(P[k]['f'], m); ok = (d.get('scula') or {}).get('url') == '/scule/' + s; bune += ok
        print('OK ' if ok else 'NU ', s, '->', d.get('nume', d['tip']), '|', d.get('en', ''), '|', d.get('siguranta', ''), '|', round(time.time() - t), 's', flush=True)
        if d['tip'].startswith('EROARE 502') and k == L[0][0]: print('Modelul nu raspunde, trec mai departe.'); break
    r = [k for k in REFUZ if k in P]
    for k in r:
        d = cere(P[k]['f'], m); ok = d['tip'] in ('viu', 'om', 'chimic', 'neclar'); oprite += ok; print('REFUZAT' if ok else 'ATENTIE', k.split('/')[1], '->', d.get('nume', d['tip']), '|', d.get('en', ''), flush=True)
    final.append(f'{m or "modelul din .env"}: {bune} din {len(L)} scule, {oprite} din {len(r)} refuzate corect, {round(time.time() - t0)} s')
print('\nGATA'); print('\n'.join(final))
