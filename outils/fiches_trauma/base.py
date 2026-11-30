# Outils communs pour écrire les fiches de traumatologie (rédigées d'après les principes AO, texte original).
FICHES = []
MS_TABLE = "Décubitus dorsal, bras sur table à main | Garrot pneumatique à la racine du bras | Amplificateur de brillance du côté opposé à l'opérateur"
MS_PLAGE = "Position semi-assise (« transat ») ou décubitus dorsal, billot entre les omoplates | Tête tournée du côté opposé | Amplificateur de brillance venant de la tête ou du côté opposé"
MS_DECUBITUS = "Position semi-assise (« transat »), bras libre posé sur un appui | Contrôle scopique de face et de profil vérifié avant le champage"
DECUBITUS_DORSAL = "Décubitus dorsal, billot sous la fesse si besoin | Garrot pneumatique à la racine du membre si utile | Amplificateur de brillance du côté opposé"
VENTRAL = "Décubitus ventral sur billots (thorax et bassin), abdomen libre | Appuis protégés (yeux, coudes, genoux) | Amplificateur de brillance de profil et de face"
TABLE_ORTHO = "Table orthopédique : périnée sur un appui protégé, pied du côté opéré dans la botte | Membre sain en abduction-flexion (« gynécologique ») ou en ciseau | Amplificateur de brillance entre les jambes, face et profil vérifiés avant le champage"
LATERAL = "Décubitus latéral, appuis pubien et sacré, bassin bien vertical | Coussin sous l'aisselle du côté sain | Membre opéré libre dans un jersey stérile"

CHAMPAGE = {
  'membre': "Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités | Jersey stérile sur l'extrémité, champs adhésifs | Housse stérile de l'amplificateur de brillance | Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision",
  'tronc': "Badigeon large dépassant la zone d'incision de 10 cm | Champs adhésifs, champ d'incision iodé | Housse stérile de l'amplificateur | Antibioprophylaxie avant l'incision",
}
TRONC = {'rachis', 'bassin'}

def F(id, titre, os, fracture, indications, planification, installation, champage, temps, suites, complications):
    sec = lambda txt: '\n'.join(l if l.startswith('#') else f'- {l}' for l in (p.strip() for p in txt.split(' | ')) if l)
    if champage is None: champage = CHAMPAGE['tronc' if os in TRONC else 'membre']
    FICHES.append({'id': id, 'titre': titre, 'os': os, 'fracture': fracture, 'sections': [
        {'titre': '1. INDICATIONS', 'texte': sec(indications)},
        {'titre': '2. PLANIFICATION PRÉOPÉRATOIRE', 'texte': sec(planification)},
        {'titre': '3. INSTALLATION AU BLOC', 'texte': sec(installation)},
        {'titre': '4. CHAMPAGE', 'texte': sec(champage)},
        {'titre': '5. TEMPS OPÉRATOIRES DÉTAILLÉS', 'texte': sec(temps)},
        {'titre': '6. SUITES OPÉRATOIRES', 'texte': sec(suites)},
        {'titre': '7. COMPLICATIONS À SURVEILLER', 'texte': sec(complications)},
    ]})
