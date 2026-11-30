# Range les PDF du livre d'anatomie par région, réunit chaque sujet (page de texte + planche) en un seul PDF allégé.
# Usage : python3 atlas_construire.py <dossier du livre> <catalogue.json> <dossier de sortie>
# Les fichiers produits restent privés (livre protégé) : ils ne vont jamais dans le dépôt public.
import sys, os, json, glob, re, unicodedata, warnings, logging
warnings.filterwarnings('ignore'); logging.disable(logging.CRITICAL)
from pypdf import PdfWriter
from PIL import Image

LIVRE, CATALOGUE, SORTIE = sys.argv[1:4]
REGIONS = {'general': '00 Anatomie générale', 'crane': '01 Crâne et encéphale', 'face': '02 Face et organes des sens', 'cou': '03 Cou', 'rachis': '04 Rachis et moelle spinale',
           'thorax': '05 Thorax', 'abdomen': '06 Abdomen', 'pelvis': '07 Pelvis', 'epaule': '08 Épaule et bras', 'coude': '09 Coude et avant-bras', 'main': '10 Poignet et main',
           'hanche': '11 Hanche et cuisse', 'genou': '12 Genou et jambe', 'pied': '13 Cheville et pied'}
N = lambda s: unicodedata.normalize('NFC', s)
fichiers = {}
for p in glob.glob(os.path.join(LIVRE, '**', '*.pdf'), recursive=True) + glob.glob(os.path.join(LIVRE, '**', '*.PDF'), recursive=True):
    m = re.match(r'\s*(\d+)[^\']', os.path.basename(p))
    if m and os.path.isfile(p): fichiers[int(m.group(1))] = p

def alleger(chemins, sortie, maxpx=1600, q=72):
    w = PdfWriter()
    for c in chemins: w.append(c)
    for page in w.pages:
        for im in page.images:
            try:
                img = im.image
                if max(img.size) > maxpx: img.thumbnail((maxpx, maxpx), Image.LANCZOS)
                if img.mode not in ('RGB', 'L'): img = img.convert('RGB')
                im.replace(img, quality=q)
            except Exception:
                pass
    w.compress_identical_objects(remove_identicals=True, remove_orphans=True)
    with open(sortie, 'wb') as f: w.write(f)

cat = json.load(open(CATALOGUE))
for i, e in enumerate(cat, 1):
    dossier = os.path.join(SORTIE, REGIONS[e['r']])
    os.makedirs(dossier, exist_ok=True)
    nom = re.sub(r'[/:\\\\]', '-', e['t'])[:90]
    cible = os.path.join(dossier, f"{e['p'][0]} - {nom}.pdf")
    if os.path.exists(cible): continue
    alleger([fichiers[n] for n in e['p']], cible)
    print(i, '/', len(cat), os.path.basename(cible), flush=True)
print('fini')
