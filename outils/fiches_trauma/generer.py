# Génère fiches-trauma.js à partir des fichiers a_ … e_ de ce dossier.
import os, sys, json, importlib
ici = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, ici)
import base
for nom in sorted(f[:-3] for f in os.listdir(ici) if f[0].isalpha() and f[1] == '_' and f != 'base.py' and f.endswith('.py')):
    importlib.import_module(nom)
ids = [f['id'] for f in base.FICHES]; assert len(ids) == len(set(ids)), 'identifiants en double'
sortie = os.path.join(ici, '..', '..', 'fiches-trauma.js')
with open(sortie, 'w', encoding='utf-8') as out:
    out.write("// Fiches de traumatologie fournies avec l'appli : rédigées d'après les principes de l'AO Surgery Reference\n"
              "// (surgeryreference.aofoundation.org), texte original, à adapter aux habitudes du service. Généré par outils/fiches_trauma/generer.py.\n"
              "// os : zone du squelette (mêmes clés que les classifications) ; fracture : sous-partie de la liste.\n")
    out.write('const FICHES_TRAUMA = ' + json.dumps(base.FICHES, ensure_ascii=False, indent=0) + ';\n')
    out.write('FICHES_INTEGREES.push(...FICHES_TRAUMA);\n')
print(len(base.FICHES), 'fiches')
