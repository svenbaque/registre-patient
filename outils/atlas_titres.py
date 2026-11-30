# Titres du catalogue de l'atlas : les majuscules du livre perdent les accents, on les rétablit.
import re
ACCENTS = {'generale': 'générale', 'generales': 'générales', 'general': 'général', 'generalites': 'généralités', 'systeme': 'système', 'syteme': 'système', 'cavite': 'cavité', 'region': 'région',
  'regions': 'régions', 'superieur': 'supérieur', 'superieure': 'supérieure', 'superieures': 'supérieures', 'inferieur': 'inférieur', 'inferieure': 'inférieure', 'osteologie': 'ostéologie',
  'arteres': 'artères', 'metacarpe': 'métacarpe', 'intrinseques': 'intrinsèques', 'epaule': 'épaule', 'olecranienne': 'olécrânienne', 'anterieure': 'antérieure', 'anterieures': 'antérieures',
  'posterieure': 'postérieure', 'prehension': 'préhension', 'organogenese': 'organogenèse', 'morphogenese': 'morphogenèse', 'etude': 'étude', 'etre': 'être', 'regne': 'règne',
  'cerebral': 'cérébral', 'cerebelleux': 'cérébelleux', 'encephale': 'encéphale', 'cerebro-spinal': 'cérébro-spinal', 'memoire': 'mémoire', 'crane': 'crâne', 'sphenoide': 'sphénoïde',
  'parietal': 'pariétal', 'tete': 'tête', 'vertebrale': 'vertébrale', 'vertebre': 'vertèbre', 'charniere': 'charnière', 'ethmoide': 'ethmoïde', 'aponevroses': 'aponévroses',
  'paupieres': 'paupières', 'motricite': 'motricité', 'vegetative': 'végétative', 'oeil': 'œil', 'masseterique': 'massétérique', 'hyoide': 'hyoïde', 'poplitee': 'poplitée',
  'poplite': 'poplité', 'stabilite': 'stabilité', 'elements': 'éléments', 'gluteale': 'glutéale', 'femoral': 'fémoral', 'scarpa': 'Scarpa', 'intermediaire': 'intermédiaire',
  'petreux': 'pétreux', 'adipo-cutane': 'adipo-cutané', 'musculo-aponevrotique': 'musculo-aponévrotique', 'equilibration': 'équilibration', 'pedicule': 'pédicule', 'vertebral': 'vertébral',
  'gouttiere': 'gouttière', 'sterno-cleido-mastoidienne': 'sterno-cléido-mastoïdienne', 'retro-stylienne': 'rétro-stylienne', 'thyroide': 'thyroïde', 'parathyroides': 'parathyroïdes',
  'coeur': 'cœur', 'peritoneale': 'péritonéale', 'inguino-femorale': 'inguino-fémorale', 'antero-laterale': 'antéro-latérale', 'retro-peritoine': 'rétro-péritoine', 'surrenale': 'surrénale',
  'duodeno-pancreas': 'duodéno-pancréas', 'hepatique': 'hépatique', 'uterus': 'utérus', 'penis': 'pénis', 'uretre': 'urètre', 'deferent': 'déférent', 'pelvi-perineale': 'pelvi-périnéale',
  'sphincterien': 'sphinctérien', 'defecation': 'défécation', 'erection': 'érection', 'ejaculation': 'éjaculation', 'voute': 'voûte', 'osteo-articulaires': 'ostéo-articulaires',
  'tabatiere': 'tabatière', 'uro-genital': 'uro-génital', 'cavite': 'cavité', 'cardiovasculaire': 'cardio-vasculaire', 'tegumentaire': 'tégumentaire', 'squelettique': 'squelettique',
  'systematisation': 'systématisation', 'meninges': 'méninges', 'cerebrale': 'cérébrale', 'cerveau': 'cerveau', 'peritoine': 'péritoine', 'retro': 'rétro', 'osteologie': 'ostéologie',
  'metacarpien': 'métacarpien', 'iliaque': 'iliaque', 'innervation': 'innervation', 'femorale': 'fémorale', 'pelvienne': 'pelvienne', 'genital': 'génital', 'genitale': 'génitale',
  'arteriel': 'artériel', 'arterielle': 'artérielle', 'veineux': 'veineux', 'crural': 'crural', 'tibio-fibulaire': 'tibio-fibulaire', 'talo-crurale': 'talo-crurale', 'cerebelleuses': 'cérébelleuses', 'oesophage': 'œsophage', 'etude': 'étude', 'ecoulement': 'écoulement', 'anatomie': 'anatomie', 'oreille': 'oreille'}
SIGLES = {'smas': 'SMAS', 'sacs': 'SACS', 'iii': 'III', 'iv': 'IV', 'vi': 'VI', 'vii': 'VII', 'vii’': 'VII’', 'v2': 'V2', 'v3': 'V3', 'ix': 'IX'}

def joli(t):
    t = re.sub(r'\s+', ' ', t).strip(' -–:.')
    def mot(m):
        w = m.group(0); lw = w.lower()
        if lw in SIGLES: return SIGLES[lw]
        if '’' in lw or "'" in lw:  # l’etude, d’association : on corrige le mot après l'apostrophe
            a, _, b = lw.replace("'", '’').partition('’')
            return a + '’' + ACCENTS.get(b, b)
        if lw == 'a': return 'à'
        return ACCENTS.get(lw, lw)
    t = re.sub(r"[A-Za-zÀ-ÿœŒ’'0-9-]+", mot, t)
    t = re.sub(r"\(([ivx]+)\)", lambda m: '(' + m.group(1).upper() + ')', t)
    t = re.sub(r"\b([ivx]+)ème\b", lambda m: m.group(1).upper() + 'ème', t)
    t = re.sub(r" i –", " I –", t)
    return t[:1].upper() + t[1:]
