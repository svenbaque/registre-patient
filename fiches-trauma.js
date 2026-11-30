// Fiches de traumatologie fournies avec l'appli : rédigées d'après les principes de l'AO Surgery Reference
// (surgeryreference.aofoundation.org), texte original, à adapter aux habitudes du service. Généré par outils/fiches_trauma/generer.py.
// os : zone du squelette (mêmes clés que les classifications) ; fracture : sous-partie de la liste.
const FICHES_TRAUMA = [
{
"id": "t-clav-plaque",
"titre": "Ostéosynthèse de la clavicule par plaque",
"os": "clavicule",
"fracture": "Fracture de la diaphyse claviculaire",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture déplacée de plus d'une largeur d'os ou raccourcie de plus de 2 cm\n- Comminution, fragment intermédiaire vertical (« papillon »)\n- Menace cutanée, fracture ouverte, lésion vasculo-nerveuse\n- Épaule flottante, polytraumatisé, patient actif qui veut une reprise rapide"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies face et incidence céphalique à 30°\n- Mesurer le raccourcissement par rapport au côté sain\n- Plaque pré-moulée supérieure ou antéro-inférieure ; vis de traction si trait oblique"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Position semi-assise (« transat ») ou décubitus dorsal, billot entre les omoplates\n- Tête tournée du côté opposé\n- Amplificateur de brillance venant de la tête ou du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Incision le long du bord inférieur de la clavicule (la cicatrice ne repose pas sur la plaque)\n- Repérer et protéger les nerfs supra-claviculaires (sinon hypoesthésie sous-claviculaire)\n- Ouverture du fascia clavi-pectoral en un plan, refermé à la fin sur la plaque\n- Réduction au davier, vis de traction inter-fragmentaire si possible\n- Plaque : au moins 3 vis bicorticales (6 corticales) de part et d'autre\n- Forer en protégeant le dessous de l'os (veine et artère sub-clavières, plèvre) : butée sur la mèche, écarteur sous l'os\n- Contrôle scopique, fermeture en deux plans"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Écharpe de confort 2 à 3 semaines, mobilisation pendulaire immédiate\n- Pas de port de charge ni de sport de contact avant la consolidation (8 à 12 semaines)\n- Radiographie à 6 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Lésion vasculaire ou pleurale au forage (rare mais grave)\n- Hypoesthésie sous-claviculaire\n- Gêne liée au relief de la plaque (ablation fréquente)\n- Pseudarthrose, rupture de plaque, infection"
}
]
},
{
"id": "t-clav-laterale",
"titre": "Ostéosynthèse de la clavicule latérale",
"os": "clavicule",
"fracture": "Fracture de l’extrémité latérale de la clavicule",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture latérale avec rupture des ligaments coraco-claviculaires (Neer II, fragment médial ascensionné)\n- Déplacement important chez le patient actif"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies face, Zanca et profil axillaire ; scanner si trait articulaire\n- Choix : plaque latérale verrouillée, plaque crochet, ou fixation coraco-claviculaire (bouton) associée"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Position semi-assise (« transat ») ou décubitus dorsal, billot entre les omoplates\n- Tête tournée du côté opposé\n- Amplificateur de brillance venant de la tête ou du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Incision en regard de la clavicule latérale, levée du plan deltoïdo-trapézien en un seul feuillet\n- Réduction du fragment médial abaissé, broches temporaires\n- Plaque latérale verrouillée (plusieurs vis dans le petit fragment) ; si fragment trop petit, plaque crochet sous l'acromion\n- Option : bouton coraco-claviculaire pour neutraliser la traction\n- Réparation soigneuse du plan deltoïdo-trapézien"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Écharpe 3 à 4 semaines, pas d'élévation au-delà de 90° tant qu'une plaque crochet est en place\n- Ablation de la plaque crochet vers 3 mois (conflit sous-acromial)"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Conflit sous-acromial et érosion de l'acromion (plaque crochet)\n- Démontage dans un fragment ostéoporotique\n- Pseudarthrose\n- Gêne cutanée"
}
]
},
{
"id": "t-ac-stabilisation",
"titre": "Stabilisation acromio-claviculaire",
"os": "clavicule",
"fracture": "Disjonction acromio-claviculaire",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Disjonction de stade IV et V (Rockwood), stade III chez le travailleur de force ou le sportif après échec fonctionnel\n- Prise en charge précoce (moins de 3 semaines) pour une réparation sans greffe"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies de face comparatives, incidence de Zanca, profil axillaire (stade IV)\n- Technique : double bouton coraco-claviculaire (à ciel ouvert ou arthroscopique), ± cerclage acromio-claviculaire ; greffe tendineuse si lésion chronique"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Position semi-assise (« transat ») ou décubitus dorsal, billot entre les omoplates\n- Tête tournée du côté opposé\n- Amplificateur de brillance venant de la tête ou du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Abord vertical ou sabre en regard de la coracoïde et de la clavicule latérale\n- Repérage de la base de la coracoïde, passage du dispositif sous elle sous contrôle de la vue ou de l'arthroscope\n- Tunnel claviculaire à l'aplomb des ligaments conoïde et trapézoïde\n- Réduction en abaissant la clavicule (et en remontant le bras), serrage du bouton\n- Réparation du fascia deltoïdo-trapézien"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Écharpe 4 à 6 semaines, pas de port de charge 3 mois"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Perte de réduction, fracture de la coracoïde ou de la clavicule au niveau des tunnels\n- Irritation du bouton\n- Arthrose acromio-claviculaire"
}
]
},
{
"id": "t-hum-prox-plaque",
"titre": "Plaque verrouillée de l’humérus proximal",
"os": "epaule",
"fracture": "Fracture de l’extrémité proximale de l’humérus",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture déplacée à 3 ou 4 fragments chez le sujet jeune ou au bon capital osseux\n- Fracture du tubercule majeur déplacée de plus de 5 mm\n- Fracture-luxation réductible avec tête vascularisée (charnière médiale conservée)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies face, profil de Lamy, profil axillaire ; scanner 3D\n- Évaluer la charnière médiale (calcar) et la vascularisation (critères de Hertel)\n- Plaque pré-moulée verrouillée, fils de traction pour la coiffe, ± greffe ou vis calcar"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Position semi-assise (« transat »), bras libre posé sur un appui\n- Contrôle scopique de face et de profil vérifié avant le champage"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Voie delto-pectorale ; veine céphalique en dehors avec le deltoïde\n- Fils non résorbables dans les tendons du sous-scapulaire, du supra- et de l'infra-épineux, pour manipuler et fixer les tubercules\n- Réduction de la tête en valgus anatomique, rétablir le soutien médial\n- Plaque 5 à 8 mm sous le sommet du tubercule majeur, en arrière du sillon bicipital\n- Vis céphaliques verrouillées sans perforation (contrôle scopique en rotation), vis calcar\n- Fils de coiffe noués sur la plaque"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Coude au corps 3 à 4 semaines, mouvements pendulaires précoces, puis rééducation passive puis active\n- Radiographies à 2, 6 et 12 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Perforation de vis dans l'articulation, secondaire au tassement\n- Nécrose de la tête\n- Perte de réduction en varus\n- Raideur, conflit sous-acromial\n- Lésion du nerf axillaire"
}
]
},
{
"id": "t-hum-prox-clou",
"titre": "Enclouage de l’humérus proximal",
"os": "epaule",
"fracture": "Fracture de l’extrémité proximale de l’humérus",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture à 2 parties du col chirurgical, fracture à 3 parties à extension diaphysaire\n- Peau ou terrain qui font préférer un abord limité"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies et scanner\n- Clou droit (entrée au sommet de la tête, à travers la partie musculaire du supra-épineux)\n- Vérifier que le diamètre du canal accepte le clou"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Position semi-assise (« transat »), bras libre posé sur un appui\n- Contrôle scopique de face et de profil vérifié avant le champage"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Incision antéro-latérale courte au bord de l'acromion, dissociation du deltoïde\n- Incision du supra-épineux dans le sens des fibres, à sa partie charnue\n- Point d'entrée au sommet de la tête, dans l'axe de la diaphyse\n- Réduction (manœuvre externe, joystick), passage du clou sous scopie, enfoui sous l'os sous-chondral\n- Verrouillage proximal par le viseur, distal antéro-postérieur à main levée (attention au nerf radial et au nerf axillaire)\n- Suture de la coiffe"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Mobilisation passive précoce"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Lésion de la coiffe et douleurs au point d'entrée\n- Clou proéminent (conflit)\n- Perte de réduction\n- Lésion du nerf axillaire par une vis proximale"
}
]
},
{
"id": "t-pti-fracture",
"titre": "Prothèse inversée d’épaule pour fracture",
"os": "epaule",
"fracture": "Fracture de l’extrémité proximale de l’humérus",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture à 4 fragments ou fracture-luxation non reconstructible chez le sujet âgé (plus de 70 ans)\n- Coiffe dégénérative, os ostéoporotique"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner de l'épaule et de la glène\n- Planification de la hauteur humérale (repère : bord supérieur du grand pectoral)\n- Tige cimentée ou à fixation des tubercules"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Position semi-assise (« transat »), bras libre posé sur un appui\n- Contrôle scopique de face et de profil vérifié avant le champage"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Voie delto-pectorale (ou supéro-latérale)\n- Repérage et mise sur fils des tubercules\n- Ablation de la tête, préparation de la glène, mise en place de la glénosphère légèrement basse et inclinée vers le bas\n- Préparation de la diaphyse, essai, réglage de la hauteur et de la version (environ 20° de rétroversion)\n- Implant définitif, réduction\n- Réinsertion des tubercules (cerclage autour de la tige) : améliore la rotation et la stabilité"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Écharpe 3 à 4 semaines, rééducation passive puis active ; pas de rotation externe forcée avant la consolidation des tubercules"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Luxation, instabilité\n- Encoche scapulaire\n- Fracture de l'acromion\n- Infection\n- Lésion du nerf axillaire"
}
]
},
{
"id": "t-hum-diaph-plaque",
"titre": "Plaque de la diaphyse humérale",
"os": "humerus",
"fracture": "Fracture de la diaphyse humérale",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Échec ou impossibilité du traitement fonctionnel (attelle de Sarmiento)\n- Fracture ouverte, polytraumatisé, coude flottant, lésion vasculaire\n- Paralysie radiale secondaire après manipulation"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies de face et profil de tout l'humérus\n- Voie antéro-latérale (deux tiers proximaux) ou postérieure (tiers distal)\n- Plaque large 4,5 mm (ou 3,5 mm chez le petit), 3 vis de chaque côté au minimum"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal bras sur table à main (voie antéro-latérale) ou décubitus latéral/ventral bras sur un appui (voie postérieure), garrot stérile possible"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "# Voie antéro-latérale\n- Entre biceps et brachial, puis dissociation du brachial (moitié latérale innervée par le nerf radial)\n- Nerf radial repéré en distal, entre brachial et brachio-radial\n# Voie postérieure\n- Entre les chefs latéral et long du triceps ; nerf radial et artère brachiale profonde croisent le champ au milieu du bras, repérés et protégés sur lacs\n# Fixation\n- Réduction anatomique, vis de traction puis plaque de neutralisation (ou compression)\n- Noter dans le compte rendu la position du nerf par rapport à la plaque"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Mobilisation immédiate de l'épaule et du coude"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Paralysie radiale (iatrogène, souvent régressive)\n- Pseudarthrose\n- Infection"
}
]
},
{
"id": "t-hum-diaph-clou",
"titre": "Enclouage de la diaphyse humérale",
"os": "humerus",
"fracture": "Fracture de la diaphyse humérale",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture du tiers moyen chez le polytraumatisé, fracture pathologique, os ostéoporotique\n- Peau en mauvais état en regard de la voie d'abord"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Clou antérograde (point d'entrée au sommet de la tête) ; vérifier la longueur et le diamètre du canal"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Position semi-assise (« transat »), bras libre posé sur un appui\n- Contrôle scopique de face et de profil vérifié avant le champage"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Point d'entrée comme pour l'humérus proximal (incision du supra-épineux dans le sens des fibres)\n- Réduction fermée sous scopie, passage du guide puis du clou sans forcer (risque d'éclatement et de lésion du nerf radial au foyer)\n- Verrouillage proximal par le viseur, distal antéro-postérieur par une mini-incision (protéger les structures au contact de l'os)"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Mobilisation précoce"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Douleurs d'épaule, raideur\n- Lésion du nerf radial au foyer\n- Pseudarthrose (plus fréquente qu'avec la plaque)\n- Lésion de l'artère brachiale ou du nerf musculo-cutané au verrouillage distal"
}
]
},
{
"id": "t-hum-distal",
"titre": "Ostéosynthèse de l’humérus distal (double plaque)",
"os": "coude",
"fracture": "Fracture de l’humérus distal",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture articulaire déplacée (sus- et inter-condylienne) chez le patient autonome\n- Fracture extra-articulaire basse instable"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies et scanner 3D\n- Deux plaques pré-moulées (médiale et postéro-latérale, ou médiale et latérale parallèles)\n- Voie postérieure : ostéotomie de l'olécrane, voie paratricipitale ou relèvement du triceps selon la fracture"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus latéral ou ventral, bras sur un appui, coude fléchi à 90°, garrot stérile"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Incision postérieure, contournant l'olécrane\n- Repérage et neurolyse du nerf ulnaire, protégé sur lacs (transposition antérieure souvent)\n- Ostéotomie de l'olécrane en chevron (pré-percée pour la vis ou le haubanage final) pour voir la surface articulaire\n- Reconstruction du bloc articulaire (broches, vis), puis fixation aux colonnes\n- Plaques sur les deux colonnes, vis longues dans le fragment distal, compression au foyer\n- Fixation de l'ostéotomie (vis + hauban ou plaque)"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Mobilisation active aidée précoce (jour 2-3), attelle de repos\n- Rééducation soigneuse de la flexion-extension"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Raideur du coude\n- Névrite ulnaire\n- Pseudarthrose de l'ostéotomie, gêne du matériel\n- Ossifications hétérotopiques\n- Infection"
}
]
},
{
"id": "t-olecrane",
"titre": "Ostéosynthèse de l’olécrane (haubanage ou plaque)",
"os": "coude",
"fracture": "Fracture de l’olécrane",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture déplacée (perte de l'extension active)\n- Haubanage : fracture transversale simple\n- Plaque : fracture comminutive, oblique ou dépassant l'apophyse coronoïde"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies face et profil strict du coude\n- Haubanage : 2 broches parallèles + cerclage en 8 ; ou plaque pré-moulée postérieure"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus latéral ou dorsal bras sur le thorax, garrot"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Incision postérieure longitudinale, en dehors de la pointe de l'olécrane\n- Nettoyage du foyer, réduction au davier pointu (trou dans l'ulna)\n# Haubanage\n- 2 broches parallèles, si possible bicorticales dans la corticale antérieure de l'ulna\n- Cerclage en 8 passé sous le triceps et dans un tunnel transversal distal, serré des deux côtés\n- Broches recourbées et enfouies sous le triceps\n# Plaque\n- Plaque postérieure, vis longue proximale « de rappel », compression au foyer"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Mobilisation active immédiate (le haubanage transforme la traction en compression)"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Migration des broches, gêne cutanée (ablation fréquente)\n- Perte de réduction\n- Névrite ulnaire\n- Raideur"
}
]
},
{
"id": "t-tete-radiale",
"titre": "Ostéosynthèse de la tête radiale",
"os": "coude",
"fracture": "Fracture de la tête radiale",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture déplacée à 2 ou 3 fragments (Mason II-III) avec bloc mécanique de la prono-supination\n- Fragment reconstructible"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner\n- Vis enfouies (sans tête) dans la tête ; plaque dans la zone de sécurité si le col est atteint"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, bras sur table à main, garrot"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Voie de Kocher (entre anconé et extenseur ulnaire du carpe) ou de Kaplan\n- Avant-bras en pronation pour éloigner le nerf interosseux postérieur\n- Respect du ligament collatéral latéral ulnaire\n- Réduction des fragments, vis enfouies sous le cartilage\n- Plaque dans la zone de sécurité (arc non articulaire de 90°, repéré en pronation-supination)\n- Testing de la stabilité et de la prono-supination"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Mobilisation immédiate"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Lésion du nerf interosseux postérieur\n- Raideur en prono-supination\n- Nécrose, pseudarthrose\n- Instabilité postéro-latérale"
}
]
},
{
"id": "t-pth-radiale",
"titre": "Prothèse de tête radiale",
"os": "coude",
"fracture": "Fracture de la tête radiale",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture non reconstructible (plus de 3 fragments, comminution)\n- Fracture associée à une instabilité du coude (triade terrible, Essex-Lopresti)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner ; gabarit sur le côté sain\n- Ne jamais réséquer la tête radiale sans la remplacer si le coude ou l'avant-bras est instable"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, bras sur table à main, garrot"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Voie de Kocher, avant-bras en pronation\n- Ablation de tous les fragments (reconstituer la tête sur la table pour choisir la taille)\n- Section du col à la scie, préparation du canal\n- Implant de taille correcte : bord supérieur au niveau de la petite cavité sigmoïde (ne pas « sur-remplir » : usure capitulaire)\n- Réparation du ligament collatéral latéral"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Mobilisation précoce"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Implant trop long (raideur, usure du capitulum)\n- Descellement\n- Instabilité\n- Lésion du nerf interosseux postérieur"
}
]
},
{
"id": "t-triade",
"titre": "Triade terrible du coude",
"os": "coude",
"fracture": "Luxation du coude",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Luxation du coude avec fracture de la tête radiale et de l'apophyse coronoïde : toujours chirurgicale (très instable)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner après réduction\n- Prévoir prothèse de tête radiale, ancres ou fils trans-osseux, fixateur articulé si instabilité résiduelle"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, bras sur table à main, garrot"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Séquence de dedans en dehors (en profondeur) : coronoïde, tête radiale, ligament latéral, puis ligament médial si besoin\n- Coronoïde fixée par fils trans-osseux ou vis par la voie latérale (à travers le défect de la tête)\n- Ostéosynthèse ou prothèse de tête radiale\n- Réinsertion du complexe ligamentaire latéral sur l'épicondyle (ancres, tunnels)\n- Testing de la stabilité en extension ; si instable : ligament médial, puis fixateur articulé"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Mobilisation précoce dans un arc protégé, avant-bras en pronation (stabilise le latéral réparé)"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Instabilité récidivante\n- Raideur, ossifications hétérotopiques\n- Arthrose\n- Névrite ulnaire"
}
]
},
{
"id": "t-supracondylienne",
"titre": "Embrochage d’une fracture supracondylienne (enfant)",
"os": "coude",
"fracture": "Fracture supracondylienne de l’enfant",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture déplacée (stades III et IV de Lagrange-Rigault)\n- Urgence : vérifier pouls et nerfs (médian, interosseux antérieur, radial, ulnaire) avant tout geste"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies de face et profil\n- Réduction par manœuvres externes, embrochage latéral (2 ou 3 broches divergentes) ou en croix (broche médiale : risque ulnaire)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, bras sur l'amplificateur de brillance, pas de garrot"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Réduction : traction dans l'axe, correction de la translation et de la rotation, puis flexion progressive en poussant l'olécrane, avant-bras en pronation\n- Contrôle scopique face (angle de Baumann) et profil (continuité des corticales, ligne humérale antérieure)\n- Broches latérales divergentes, croisant le trait loin l'une de l'autre, prenant la corticale opposée\n- Broche médiale éventuelle par une petite incision, coude moins fléchi, nerf ulnaire repoussé\n- Broches recourbées, plâtre ou attelle à 90°"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Surveillance vasculo-nerveuse et du syndrome des loges\n- Ablation des broches à 3-4 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Ischémie (artère brachiale), syndrome de Volkmann\n- Lésion du nerf ulnaire (broche médiale)\n- Cubitus varus (défaut de réduction en rotation)\n- Infection sur broche"
}
]
},
{
"id": "t-avb-plaques",
"titre": "Plaques des deux os de l’avant-bras",
"os": "avant-bras",
"fracture": "Fracture des deux os de l’avant-bras",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Toute fracture déplacée des deux os chez l'adulte (l'avant-bras est une « articulation » : réduction anatomique)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies avec coude et poignet\n- Plaques 3,5 mm à compression, 6 corticales de chaque côté\n- Radius : voie de Henry (antérieure) ou de Thompson (postérieure) ; ulna : voie sous-cutanée"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, bras sur table à main, garrot"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Fixer en premier l'os le moins comminutif\n- Ulna : incision sur la crête, entre l'extenseur et le fléchisseur ulnaires du carpe\n- Radius par Henry : entre brachio-radial et fléchisseur radial du carpe ; repérer le rameau superficiel du nerf radial et l'artère radiale ; supinateur détaché en supination pour protéger le nerf interosseux postérieur\n- Réduction anatomique, rétablir la courbure radiale\n- Plaques de compression\n- Contrôle de la prono-supination et de la radio-ulnaire distale"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Mobilisation précoce sans attelle"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Syndrome des loges\n- Synostose radio-ulnaire\n- Lésion du nerf interosseux postérieur\n- Pseudarthrose\n- Fracture itérative après ablation (attendre 18 mois)"
}
]
},
{
"id": "t-monteggia-galeazzi",
"titre": "Fractures de Monteggia et de Galeazzi",
"os": "avant-bras",
"fracture": "Fracture-luxation de l’avant-bras",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Monteggia : fracture de l'ulna + luxation de la tête radiale\n- Galeazzi : fracture du radius + luxation radio-ulnaire distale"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies du coude et du poignet sur chaque bilan d'avant-bras\n- Plaque de l'os fracturé, puis contrôle de l'articulation luxée"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, bras sur table à main, garrot"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "# Monteggia\n- Ostéosynthèse anatomique de l'ulna (longueur et courbure) : la tête radiale se réduit le plus souvent\n- Si elle ne se réduit pas : interposition (ligament annulaire) à lever par abord latéral\n# Galeazzi\n- Plaque du radius par voie de Henry\n- Test de la radio-ulnaire distale : si instable en supination, embrochage radio-ulnaire ou réinsertion du complexe triangulaire"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Mobilisation précoce ; si broche radio-ulnaire : attelle en supination 4 à 6 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Luxation persistante méconnue\n- Raideur en prono-supination\n- Lésion du nerf interosseux postérieur (Monteggia)"
}
]
},
{
"id": "t-ecmes",
"titre": "Embrochage centromédullaire élastique (avant-bras de l’enfant)",
"os": "avant-bras",
"fracture": "Fracture des deux os de l’avant-bras",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture diaphysaire instable ou irréductible chez l'enfant"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Broches élastiques de diamètre égal à environ 40 % du canal"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, bras sur table à main, amplificateur de brillance"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Radius : entrée métaphysaire distale latérale (ou dorsale près du tubercule de Lister), en protégeant le rameau superficiel du nerf radial\n- Ulna : entrée proximale à l'olécrane ou distale\n- Broches pré-cintrées, passage du foyer sous scopie par rotation de la broche\n- Rétablir la courbure radiale\n- Extrémités coupées courtes, enfouies"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Attelle quelques semaines\n- Ablation des broches à 4-6 mois"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Rupture du long extenseur du pouce, irritation cutanée\n- Refracture\n- Lésion du rameau superficiel du nerf radial"
}
]
},
{
"id": "t-radius-plaque",
"titre": "Plaque antérieure verrouillée du radius distal",
"os": "poignet",
"fracture": "Fracture de l’extrémité distale du radius",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture instable après réduction (comminution dorsale, bascule > 20°, raccourcissement > 3 mm, marche articulaire > 2 mm)\n- Fracture à bascule antérieure (Goyrand-Smith), marginale antérieure"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies face et profil, scanner si articulaire\n- Plaque palmaire verrouillée pré-moulée, sous la ligne de partage (watershed line)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, bras sur table à main\n- Garrot pneumatique à la racine du bras\n- Amplificateur de brillance du côté opposé à l'opérateur"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Voie de Henry modifiée, par la gaine du fléchisseur radial du carpe\n- Fléchisseurs et nerf médian en dedans, artère radiale en dehors\n- Incision en L du carré pronateur\n- Réduction (traction, broches de réduction), ± libération du brachio-radial pour le fragment styloïdien\n- Plaque fixée d'abord par une vis dans le trou oblong, réglage de la hauteur\n- Vis distales verrouillées sous-chondrales, sans dépasser la corticale dorsale (risque pour les extenseurs)\n- Contrôle scopique : profil incliné de 20° pour la surface articulaire, incidence tangentielle dorsale"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Mobilisation des doigts immédiate, attelle de confort 2 à 3 semaines\n- Rééducation du poignet"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Rupture du long extenseur du pouce (vis trop longues) ou des fléchisseurs (plaque trop distale)\n- Syndrome du canal carpien\n- Syndrome douloureux régional complexe\n- Perte de réduction"
}
]
},
{
"id": "t-radius-broches",
"titre": "Embrochage du radius distal (Kapandji)",
"os": "poignet",
"fracture": "Fracture de l’extrémité distale du radius",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture extra-articulaire à bascule postérieure chez l'adulte jeune ou l'enfant, réductible"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Broches de 1,6 à 2 mm, deux ou trois intra-focales"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, bras sur table à main\n- Garrot pneumatique à la racine du bras\n- Amplificateur de brillance du côté opposé à l'opérateur"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Mini-incisions ou percutané, protection du rameau superficiel du nerf radial et des tendons extenseurs\n- Broches introduites dans le trait de fracture, utilisées comme leviers pour corriger la bascule, puis enfoncées dans la corticale opposée\n- Broche styloïdienne éventuelle\n- Broches recourbées sous la peau ou laissées extériorisées"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Attelle 4 à 6 semaines, ablation des broches à 6 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Déplacement secondaire (os ostéoporotique)\n- Infection sur broche\n- Lésion du rameau superficiel du nerf radial\n- Rupture tendineuse"
}
]
},
{
"id": "t-scaphoide",
"titre": "Vissage du scaphoïde",
"os": "poignet",
"fracture": "Fracture du scaphoïde",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture déplacée ou instable\n- Fracture non déplacée du pôle proximal\n- Fracture du corps chez le patient qui refuse une immobilisation longue\n- Pseudarthrose (avec greffe)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner dans l'axe du scaphoïde\n- Vis canulée sans tête à compression\n- Voie antérieure (percutanée ou ouverte) pour le corps et le pôle distal ; dorsale pour le pôle proximal"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, bras sur table à main\n- Garrot pneumatique à la racine du bras\n- Amplificateur de brillance du côté opposé à l'opérateur"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Broche-guide dans l'axe central du scaphoïde, contrôlée sur plusieurs incidences\n- Antérieure : entrée au pôle distal à travers la scapho-trapézienne (poignet en extension)\n- Dorsale : entrée au pôle proximal, poignet fléchi\n- Mesure, forage, vis 2 à 4 mm plus courte que la longueur mesurée, enfouie aux deux extrémités\n- Pseudarthrose : avivement, greffe cortico-spongieuse (ou vascularisée), correction de la bascule « en bosse »"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Attelle courte quelques semaines, scanner de consolidation"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Vis trop longue (conflit articulaire)\n- Pseudarthrose, nécrose du pôle proximal\n- Lésion de la branche palmaire superficielle de l'artère radiale"
}
]
},
{
"id": "t-perilunaire",
"titre": "Luxation péri-lunaire du carpe",
"os": "poignet",
"fracture": "Luxation du carpe",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Luxation péri-lunaire ou luxation antérieure du lunatum, avec ou sans fracture (trans-scapho-péri-lunaire) : urgence\n- Compression du nerf médian fréquente"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Réduction en urgence, puis réparation dans les jours suivants\n- Ancres pour le ligament scapho-lunaire, broches, vis du scaphoïde"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, bras sur table à main\n- Garrot pneumatique à la racine du bras\n- Amplificateur de brillance du côté opposé à l'opérateur"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Réduction par traction et manœuvre externe\n- Voie dorsale (3e-4e compartiment, capsulotomie respectant les ligaments) ± voie antérieure (libération du nerf médian, fermeture de la capsule antérieure)\n- Vissage du scaphoïde si fracture\n- Réduction scapho-lunaire et luno-triquétrale, broches temporaires, réinsertion ligamentaire"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Immobilisation 8 semaines, ablation des broches, rééducation longue"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Instabilité carpienne résiduelle\n- Arthrose\n- Nécrose du lunatum\n- Raideur\n- Atteinte du nerf médian"
}
]
},
{
"id": "t-metacarpien",
"titre": "Ostéosynthèse des métacarpiens",
"os": "main",
"fracture": "Fracture des métacarpiens",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture avec trouble de rotation (chevauchement des doigts en flexion), raccourcissement > 5 mm, bascule excessive\n- Fractures multiples, fracture ouverte\n- Col du 5e métacarpien : bascule > 40-50° gênante"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies face, profil et 3/4\n- Broches (embrochage centromédullaire, en bouquet, transversal) ou plaque/vis 1,5-2 mm"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, bras sur table à main\n- Garrot pneumatique à la racine du bras\n- Amplificateur de brillance du côté opposé à l'opérateur"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "# Embrochage centromédullaire (col du 5e)\n- Entrée à la base du métacarpien, broches pré-cintrées, réduction de la tête par la manœuvre de Jahss\n# Plaque\n- Voie dorsale entre deux métacarpiens, entre les tendons extenseurs ; décoller l'interosseux\n- Plaque dorsale, 4 corticales de part et d'autre ; vis seules si trait spiroïde long\n- Contrôle clinique de la rotation : doigts fléchis convergeant vers le scaphoïde"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Mobilisation précoce (syndactylie), attelle de protection"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Trouble de rotation\n- Adhérences des extenseurs\n- Raideur\n- Pseudarthrose"
}
]
},
{
"id": "t-bennett",
"titre": "Fracture de la base du 1er métacarpien (Bennett, Rolando)",
"os": "main",
"fracture": "Fracture de la base du premier métacarpien",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture articulaire déplacée de la base du M1 (Bennett : fragment antéro-médial ; Rolando : en T ou en Y)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies de Kapandji (face et profil vrais du trapézo-métacarpien), scanner pour Rolando\n- Brochage percutané (Iselin) ou vissage à ciel ouvert"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, bras sur table à main\n- Garrot pneumatique à la racine du bras\n- Amplificateur de brillance du côté opposé à l'opérateur"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Réduction : traction, abduction et pronation du M1, pression sur la base\n- Bennett : broche M1-M2 ou M1-trapèze en percutané, ou vis par une voie de Wagner\n- Rolando : plaque en T ou fixateur externe si comminution"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Attelle prenant le pouce 4 à 6 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Arthrose trapézo-métacarpienne\n- Déplacement secondaire\n- Lésion du rameau sensitif du nerf radial"
}
]
},
{
"id": "t-flechisseurs",
"titre": "Réparation des tendons fléchisseurs",
"os": "main",
"fracture": "Plaie des tendons fléchisseurs",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Section complète ou de plus de 50 % d'un tendon fléchisseur (zones I à V)\n- À réparer dans les jours qui suivent la plaie"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Examen du doigt (fléchisseur profond / superficiel séparément), sensibilité des pédicules digitaux\n- Fil 3/0 ou 4/0 pour les sutures à 4 ou 6 brins"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, bras sur table à main\n- Garrot pneumatique à la racine du bras\n- Amplificateur de brillance du côté opposé à l'opérateur"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Voie de Bruner prolongeant la plaie\n- Ouverture de la gaine dans les zones de poulies cruciformes, respect de A2 et A4\n- Récupération du bout proximal (flexion du poignet, traite, contre-incision)\n- Suture centrale à 4 ou 6 brins (Adelaide, M-Tang), puis surjet épitendineux\n- Vérifier le glissement sans accrochage\n- Réparation des nerfs digitaux au microscope"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Orthèse dorsale, rééducation active précoce protégée (protocole de Saint-Antoine, Kleinert…)"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Rupture de la suture\n- Adhérences, raideur\n- Effet de corde d'arc (poulies)"
}
]
},
{
"id": "t-rachis-percutane",
"titre": "Ostéosynthèse percutanée du rachis thoraco-lombaire",
"os": "rachis",
"fracture": "Fracture thoraco-lombaire",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture instable sans déficit neurologique (type A3-A4 ou B de la classification AO Spine)\n- Patient polytraumatisé, ostéoporose (avec cimentation)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner et IRM (complexe ligamentaire postérieur)\n- Vis pédiculaires percutanées un ou deux niveaux au-dessus et au-dessous, ± vis dans la vertèbre fracturée"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus ventral sur billots (thorax et bassin), abdomen libre\n- Appuis protégés (yeux, coudes, genoux)\n- Amplificateur de brillance de profil et de face"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon large dépassant la zone d'incision de 10 cm\n- Champs adhésifs, champ d'incision iodé\n- Housse stérile de l'amplificateur\n- Antibioprophylaxie avant l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Repérage scopique de face (pédicules symétriques, épineuse centrée) et de profil\n- Trocarts au bord latéral du pédicule, progression sans franchir le mur médial avant d'avoir passé le mur postérieur\n- Broches-guides, vis canulées, tiges passées en sous-aponévrotique\n- Réduction par lordose (ligamentotaxis) puis serrage"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Lever précoce sans corset selon la stabilité\n- Ablation du matériel possible à 1 an"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Mauvaise position de vis (racine, canal)\n- Perte de correction\n- Infection"
}
]
},
{
"id": "t-rachis-arthrodese",
"titre": "Arthrodèse postérieure et décompression du rachis",
"os": "rachis",
"fracture": "Fracture thoraco-lombaire",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture avec déficit neurologique et compression canalaire\n- Lésion disco-ligamentaire (type B, C)\n- Fracture-luxation"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner, IRM\n- Voie postérieure médiane, vis pédiculaires, laminectomie, ± greffe"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus ventral sur billots (thorax et bassin), abdomen libre\n- Appuis protégés (yeux, coudes, genoux)\n- Amplificateur de brillance de profil et de face"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon large dépassant la zone d'incision de 10 cm\n- Champs adhésifs, champ d'incision iodé\n- Housse stérile de l'amplificateur\n- Antibioprophylaxie avant l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Voie médiane, désinsertion sous-périostée des muscles paravertébraux\n- Vis pédiculaires (repères anatomiques + scopie)\n- Laminectomie de décompression, libération des racines\n- Réduction, tiges, serrage ; décortication et greffe pour l'arthrodèse\n- Fermeture sur drain"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Lever selon l'état neurologique, rééducation"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Brèche durale\n- Aggravation neurologique\n- Infection\n- Pseudarthrose"
}
]
},
{
"id": "t-odontoide",
"titre": "Vissage antérieur de l’odontoïde",
"os": "rachis",
"fracture": "Fracture du rachis cervical",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture de la base de l'odontoïde (type II d'Anderson-D'Alonzo) à trait oblique en bas et en arrière, réductible"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner (orientation du trait), IRM du ligament transverse\n- Une ou deux vis canulées"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, tête en extension dans une têtière, double amplificateur de brillance (face bouche ouverte et profil)"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon large dépassant la zone d'incision de 10 cm\n- Champs adhésifs, champ d'incision iodé\n- Housse stérile de l'amplificateur\n- Antibioprophylaxie avant l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Abord antérieur cervical de Smith-Robinson au niveau C5-C6\n- Tunnel jusqu'au bord antéro-inférieur de C2\n- Broche-guide dans l'axe de l'odontoïde jusqu'à sa pointe\n- Vis de traction canulée"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Collier cervical 6 à 8 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Lésion de l'œsophage ou du nerf laryngé récurrent\n- Pseudarthrose\n- Démontage"
}
]
},
{
"id": "t-sacro-iliaque",
"titre": "Vissage sacro-iliaque percutané",
"os": "bassin",
"fracture": "Fracture de l’anneau pelvien",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Disjonction sacro-iliaque, fracture du sacrum instable (lésion postérieure de l'anneau)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner ; vérifier la morphologie du sacrum (dysmorphie) et le couloir osseux de S1 et S2\n- Vis canulées 7 mm"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon large dépassant la zone d'incision de 10 cm\n- Champs adhésifs, champ d'incision iodé\n- Housse stérile de l'amplificateur\n- Antibioprophylaxie avant l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Scopie en incidences de profil strict du sacrum, inlet et outlet\n- Point d'entrée sur la face latérale de l'ilium, dans le couloir sûr de S1\n- Broche-guide jusqu'au corps de S1 sans quitter le couloir (racine L5 en avant, foramen S1 en bas)\n- Vis de compression (disjonction) ou de position (fracture du sacrum)"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui selon la stabilité de l'anneau antérieur"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Lésion de la racine L5 ou S1\n- Lésion vasculaire\n- Mauvaise position de vis"
}
]
},
{
"id": "t-symphyse",
"titre": "Ostéosynthèse de la symphyse pubienne",
"os": "bassin",
"fracture": "Fracture de l’anneau pelvien",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Disjonction de la symphyse de plus de 2,5 cm (open-book)\n- Lésion antérieure de l'anneau associée à une lésion postérieure"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies inlet et outlet, scanner\n- Plaque de symphyse 3,5 mm, ± fixation postérieure"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon large dépassant la zone d'incision de 10 cm\n- Champs adhésifs, champ d'incision iodé\n- Housse stérile de l'amplificateur\n- Antibioprophylaxie avant l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Incision de Pfannenstiel, ouverture de la ligne blanche\n- Espace pré-vésical (Retzius) ; vessie protégée par une valve\n- Réduction au davier à pointes ou à vis\n- Plaque sur le bord supérieur du pubis, vis longues dans les branches"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui selon la lésion postérieure"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Lésion de la vessie\n- Démontage\n- Infection, hématome"
}
]
},
{
"id": "t-fixateur-bassin",
"titre": "Fixateur externe pelvien (damage control)",
"os": "bassin",
"fracture": "Fracture de l’anneau pelvien",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture de l'anneau instable avec instabilité hémodynamique, en urgence (avec ceinture pelvienne et embolisation si besoin)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Fiches supra-acétabulaires ou dans la crête iliaque"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon large dépassant la zone d'incision de 10 cm\n- Champs adhésifs, champ d'incision iodé\n- Housse stérile de l'amplificateur\n- Antibioprophylaxie avant l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Fiches dans la crête iliaque (2 de chaque côté) ou supra-acétabulaires sous scopie\n- Réduction de l'anneau par rotation interne des hémi-bassins, montage antérieur\n- Le fixateur réduit le volume pelvien mais ne contrôle pas l'arrière"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Relais par ostéosynthèse définitive quand l'état le permet"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Infection sur fiches\n- Lésion du nerf cutané latéral de la cuisse\n- Perte de réduction"
}
]
},
{
"id": "t-cotyle-posterieur",
"titre": "Ostéosynthèse de la paroi postérieure du cotyle",
"os": "bassin",
"fracture": "Fracture du cotyle",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture de la paroi postérieure avec instabilité de la hanche ou incarcération\n- Fracture-luxation postérieure"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies (face, obliques alaire et obturatrice), scanner\n- Réduire la luxation en urgence\n- Voie de Kocher-Langenbeck, plaque de reconstruction et vis"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus ventral ou latéral, genou fléchi (détendre le nerf sciatique)"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon large dépassant la zone d'incision de 10 cm\n- Champs adhésifs, champ d'incision iodé\n- Housse stérile de l'amplificateur\n- Antibioprophylaxie avant l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Voie de Kocher-Langenbeck : dissociation du grand fessier, section des pelvi-trochantériens à distance de l'insertion (protéger l'artère circonflexe médiale)\n- Nerf sciatique protégé\n- Réduction des fragments marginaux impactés, retrait des fragments intra-articulaires\n- Vis de traction puis plaque de soutien courbée sur la colonne postérieure"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 6 à 8 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Lésion du nerf sciatique\n- Ossifications hétérotopiques\n- Nécrose de la tête fémorale\n- Arthrose post-traumatique"
}
]
},
{
"id": "t-cotyle-anterieur",
"titre": "Ostéosynthèse de la colonne antérieure du cotyle (Stoppa)",
"os": "bassin",
"fracture": "Fracture du cotyle",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture de la colonne antérieure, transversale, des deux colonnes, enfoncement de la lame quadrilatère (souvent chez le sujet âgé)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner 3D\n- Voie de Stoppa modifiée ± fenêtre latérale de la voie ilio-inguinale\n- Plaque infra-pectinéale ou de soutien de la lame quadrilatère"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon large dépassant la zone d'incision de 10 cm\n- Champs adhésifs, champ d'incision iodé\n- Housse stérile de l'amplificateur\n- Antibioprophylaxie avant l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Opérateur du côté opposé, abord par une incision médiane ou de Pfannenstiel\n- Rétraction des droits de l'abdomen, espace de Retzius\n- Ligature de la corona mortis\n- Exposition de la ligne innominée et de la lame quadrilatère ; protection du nerf obturateur\n- Réduction, plaque infra-pectinéale vissée au-dessus du cotyle (vis hors articulation)"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 6 à 8 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Hémorragie (corona mortis, vaisseaux iliaques)\n- Lésion du nerf obturateur\n- Hernie\n- Arthrose"
}
]
},
{
"id": "t-col-vissage",
"titre": "Vissage du col du fémur",
"os": "hanche",
"fracture": "Fracture du col du fémur",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture non déplacée ou engrenée en valgus (Garden I-II) à tout âge\n- Fracture déplacée du sujet jeune (moins de 60-65 ans) : réduction anatomique en urgence"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies face et profil, scanner chez le jeune\n- 3 vis canulées parallèles en triangle inversé (ou vis-plaque à compression)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Table orthopédique : périnée sur un appui protégé, pied du côté opéré dans la botte\n- Membre sain en abduction-flexion (« gynécologique ») ou en ciseau\n- Amplificateur de brillance entre les jambes, face et profil vérifiés avant le champage"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Réduction fermée sous scopie (traction, rotation interne) ; contrôle face et profil (index de Garden, alignement)\n- Petite incision latérale sous le relief du grand trochanter\n- Broches-guides parallèles : une inférieure appuyée sur le calcar, une postérieure contre la corticale postérieure du col\n- Point d'entrée au-dessus du petit trochanter (sinon risque de fracture sous-trochantérienne)\n- Vis à filetage court, toutes les spires au-delà du trait, à 5 mm de l'os sous-chondral"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui selon la fracture et l'âge (souvent autorisé chez le sujet âgé)"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Nécrose de la tête\n- Pseudarthrose\n- Démontage, perforation articulaire\n- Fracture sous-trochantérienne"
}
]
},
{
"id": "t-pih",
"titre": "Prothèse intermédiaire de hanche (fracture du col)",
"os": "hanche",
"fracture": "Fracture du col du fémur",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture déplacée du col (Garden III-IV) chez le sujet âgé, peu actif ou fragile"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Calques (hauteur, offset, taille) sur le bassin de face, côté sain\n- Tige cimentée le plus souvent, cupule bipolaire ou mobile"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus latéral, appuis pubien et sacré, bassin bien vertical\n- Coussin sous l'aisselle du côté sain\n- Membre opéré libre dans un jersey stérile"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Voie postérieure (Moore) ou antéro-latérale\n- Capsulotomie, extraction de la tête, mesure de son diamètre\n- Recoupe du col selon la planification\n- Préparation fémorale (râpes), essais : longueur, stabilité en flexion-rotation interne et en extension-rotation externe\n- Cimentation (lavage, bouchon, ciment sous pression ; prévenir l'anesthésiste)\n- Réparation de la capsule et des pelvi-trochantériens (voie postérieure)"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui complet immédiat, lever à J1, prévention des luxations\n- Prévention thrombo-embolique, prise en charge gériatrique"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Luxation\n- Fracture péri-prothétique\n- Infection\n- Syndrome d'implantation du ciment (hypotension)\n- Usure cotyloïdienne à long terme"
}
]
},
{
"id": "t-pth-col",
"titre": "Prothèse totale de hanche pour fracture du col",
"os": "hanche",
"fracture": "Fracture du col du fémur",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture déplacée du col chez le sujet âgé actif, autonome, sans troubles cognitifs\n- Coxarthrose préexistante"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Calques\n- Double mobilité souvent utilisée pour limiter le risque de luxation"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus latéral, appuis pubien et sacré, bassin bien vertical\n- Coussin sous l'aisselle du côté sain\n- Membre opéré libre dans un jersey stérile"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Même voie que la prothèse intermédiaire\n- Préparation du cotyle (fraisage progressif, respect de la paroi postérieure), cupule impactée en antéversion et inclinaison correctes\n- Tige fémorale, essais, réglage de la longueur et de l'offset\n- Réparation capsulaire"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui complet immédiat"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Luxation\n- Inégalité de longueur\n- Infection\n- Fracture péri-prothétique"
}
]
},
{
"id": "t-dhs",
"titre": "Vis-plaque dynamique (DHS)",
"os": "hanche",
"fracture": "Fracture trochantérienne",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture per-trochantérienne stable (mur latéral intact, A1-A2.1 de l'AO)\n- Fracture basi-cervicale"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies du bassin et du fémur ; évaluer le mur latéral\n- Angle de la plaque 135°, vis céphalique au centre de la tête (tip-apex distance < 25 mm)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Table orthopédique : périnée sur un appui protégé, pied du côté opéré dans la botte\n- Membre sain en abduction-flexion (« gynécologique ») ou en ciseau\n- Amplificateur de brillance entre les jambes, face et profil vérifiés avant le champage"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Réduction sur table orthopédique : traction, rotation\n- Voie latérale du fémur proximal, incision du fascia lata, vaste latéral relevé\n- Broche-guide à 135° par le guide-angle, centrée dans la tête sur la face et le profil\n- Mesure, fraisage, taraudage si os dense, vis céphalique\n- Plaque appliquée sur la diaphyse, vis corticales\n- Compression du foyer"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui selon tolérance"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Démontage par cut-out (vis mal centrée)\n- Médialisation de la diaphyse (mur latéral fracturé)\n- Infection"
}
]
},
{
"id": "t-gamma",
"titre": "Clou céphalo-médullaire (type gamma)",
"os": "hanche",
"fracture": "Fracture trochantérienne",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture per-trochantérienne instable, inter- ou sous-trochantérienne, mur latéral fracturé\n- Clou long si extension diaphysaire"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies du fémur entier\n- Clou court ou long (alors mesure de la longueur et de la courbure)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Table orthopédique : périnée sur un appui protégé, pied du côté opéré dans la botte\n- Membre sain en abduction-flexion (« gynécologique ») ou en ciseau\n- Amplificateur de brillance entre les jambes, face et profil vérifiés avant le champage"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Réduction fermée avant toute incision (traction, rotation interne, correction du varus) ; réduction ouverte si besoin\n- Point d'entrée au sommet du grand trochanter, légèrement en dedans\n- Alésage proximal, introduction du clou à la main\n- Broche-guide de la vis céphalique centrée (tip-apex distance < 25 mm), vis ou lame\n- Verrouillage distal (statique ou dynamique) : par le viseur pour le clou court, à main levée pour le clou long"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui complet immédiat le plus souvent"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Cut-out\n- Fracture sous la pointe du clou\n- Mauvaise réduction en varus ou rotation\n- Infection"
}
]
},
{
"id": "t-femur-clou",
"titre": "Enclouage centromédullaire du fémur",
"os": "femur",
"fracture": "Fracture de la diaphyse fémorale",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture diaphysaire du fémur de l'adulte (traitement de référence)\n- Fracture pathologique"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies du fémur entier, du bassin et du genou (fracture du col associée !)\n- Longueur et diamètre du clou mesurés sur le côté sain"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Table orthopédique ou décubitus latéral libre (traction manuelle), scopie"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Point d'entrée à la fossette piriforme ou au sommet du trochanter selon le clou\n- Réduction par traction, manœuvre externe ou joystick, passage du guide dans le fragment distal\n- Alésage progressif (sauf polytraumatisé grave thoracique : prudence)\n- Clou de 1 à 1,5 mm plus fin que le dernier alésoir\n- Verrouillage proximal et distal ; contrôle de la longueur et de la rotation avant le second verrouillage"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui selon le type de fracture, souvent complet"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Trouble de rotation, inégalité de longueur\n- Embolie graisseuse\n- Pseudarthrose\n- Infection"
}
]
},
{
"id": "t-femur-distal",
"titre": "Plaque latérale verrouillée du fémur distal",
"os": "femur",
"fracture": "Fracture de l’extrémité distale du fémur",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture sus- et inter-condylienne, fracture péri-prothétique au-dessus d'une prothèse de genou"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner (fragment de Hoffa)\n- Plaque anatomique latérale verrouillée, insertion mini-invasive possible"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, coussin sous le genou fléchi (détend les gastrocnémiens), scopie"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Reconstruction articulaire d'abord (vis de traction), par voie latérale ou para-patellaire\n- Insertion sous-musculaire de la plaque, réglage sur la scopie de face et de profil\n- Restaurer longueur, axe et rotation par rapport au côté sain\n- Vis verrouillées distales, vis proximales percutanées ; montage relativement souple pour la consolidation"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Mobilisation précoce, appui partiel 6 à 8 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Cal vicieux en valgus ou en rotation\n- Pseudarthrose\n- Raideur du genou\n- Infection"
}
]
},
{
"id": "t-femur-retrograde",
"titre": "Clou rétrograde du fémur",
"os": "femur",
"fracture": "Fracture de l’extrémité distale du fémur",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture distale extra-articulaire ou articulaire simple, fracture péri-prothétique (si la prothèse le permet), patient obèse, genou flottant"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Vérifier le type de prothèse fémorale (boîte ouverte)\n- Longueur du clou jusqu'au petit trochanter"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, genou fléchi à 40° sur un coussin, scopie"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Abord trans- ou para-patellaire du genou\n- Point d'entrée dans l'échancrure, en avant de l'insertion du ligament croisé postérieur\n- Réduction, guide, alésage\n- Clou enfoui sous le cartilage\n- Verrouillage distal (viseur) et proximal antéro-postérieur"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Mobilisation immédiate du genou"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Clou proéminent dans le genou\n- Raideur\n- Cal vicieux\n- Infection articulaire"
}
]
},
{
"id": "t-femur-periprothetique",
"titre": "Fracture péri-prothétique du fémur (plaque)",
"os": "femur",
"fracture": "Fracture péri-prothétique",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture autour d'une tige de hanche stable (Vancouver B1) ou en dessous (C)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Vérifier la stabilité de la tige (radiographies anciennes, aspect de l'interface) ; tige descellée = révision (B2-B3)\n- Plaque longue verrouillée, câbles, vis mono-corticales"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus latéral, appuis pubien et sacré, bassin bien vertical\n- Coussin sous l'aisselle du côté sain\n- Membre opéré libre dans un jersey stérile"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Voie latérale, respect des parties molles\n- Réduction, câbles autour de la tige, vis verrouillées mono-corticales le long de la tige\n- Plaque longue qui ponte toute la tige pour éviter un point de faiblesse"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui selon la fixation"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Démontage\n- Pseudarthrose\n- Infection"
}
]
},
{
"id": "t-patella-hauban",
"titre": "Haubanage de la patella",
"os": "genou",
"fracture": "Fracture de la patella",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture déplacée (écart > 3 mm, marche articulaire > 2 mm) ou perte de l'extension active"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies face, profil, axiale\n- Haubanage en 8 sur 2 broches ou vis canulées ; plaque si comminution"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Incision longitudinale médiane\n- Évacuation de l'hématome, contrôle de la surface articulaire au doigt par l'aileron rompu\n- Réduction au davier, 2 broches longitudinales parallèles\n- Cerclage en 8 au contact de l'os, passé en arrière des broches aux deux pôles\n- Suture des ailerons\n- Test en flexion : la compression doit augmenter"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Mobilisation précoce (arc progressif), appui en extension"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Saillie du matériel (ablation fréquente)\n- Démontage\n- Arthrose fémoro-patellaire"
}
]
},
{
"id": "t-appareil-extenseur",
"titre": "Réparation de l’appareil extenseur du genou",
"os": "genou",
"fracture": "Rupture de l’appareil extenseur",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Rupture du tendon quadricipital ou du ligament patellaire (impossible de lever la jambe tendue)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Échographie ou IRM ; radiographie de profil (patella haute ou basse)\n- Fils trans-osseux ou ancres, ± renfort"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Incision médiane\n- Avivement des berges\n- Fils de type Krackow dans le tendon, passés dans des tunnels patellaires longitudinaux ou sur ancres\n- Réglage de la hauteur de la patella (comparer au côté sain)\n- Suture des ailerons, ± cadre de protection"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Attelle en extension, flexion progressive sur 6 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Rerupture\n- Raideur\n- Patella basse"
}
]
},
{
"id": "t-plateau-lateral",
"titre": "Ostéosynthèse du plateau tibial latéral",
"os": "genou",
"fracture": "Fracture des plateaux tibiaux",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture séparation-enfoncement (Schatzker II) ou enfoncement pur (III) avec marche > 2 mm ou instabilité"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner 3D, IRM (ménisque)\n- Plaque latérale en L ou en T, comblement (substitut osseux ou greffe)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Voie antéro-latérale\n- Arthrotomie sous-méniscale (ménisque relevé sur fils)\n- Ouverture du fragment de séparation « en livre », relèvement de l'enfoncement par la spatule sous contrôle de la vue\n- Comblement du vide métaphysaire\n- Vis sous-chondrales en « radeau », plaque de soutien latérale\n- Réparation du ménisque"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Mobilisation précoce, pas d'appui 6 à 8 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Affaissement secondaire\n- Arthrose\n- Infection\n- Lésion du nerf fibulaire commun"
}
]
},
{
"id": "t-plateau-bicondylaire",
"titre": "Fracture bicondylaire des plateaux tibiaux",
"os": "genou",
"fracture": "Fracture des plateaux tibiaux",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture bicondylaire (Schatzker V-VI), fragment postéro-médial"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Fixateur externe pontant le genou en urgence si parties molles fragiles, puis ostéosynthèse vers J10-J15\n- Scanner après traction"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Double abord : antéro-latéral et postéro-médial (ou postérieur de Lobenhoffer), avec un pont cutané large\n- Fixation du fragment postéro-médial par plaque de soutien\n- Reconstruction articulaire latérale, plaque latérale verrouillée\n- Restaurer axe et pente tibiale"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 8 à 12 semaines, mobilisation précoce"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Nécrose cutanée, infection\n- Syndrome des loges\n- Cal vicieux\n- Raideur"
}
]
},
{
"id": "t-tibia-clou",
"titre": "Enclouage centromédullaire du tibia",
"os": "jambe",
"fracture": "Fracture de la diaphyse tibiale",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture diaphysaire du tibia déplacée ou instable, fracture ouverte (après parage)\n- Fracture métaphysaire avec vis de blocage (Poller)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies du tibia entier, genou et cheville\n- Point d'entrée : voie trans- ou para-tendineuse, ou supra-patellaire en semi-extension"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, genou fléchi sur un support (ou en semi-extension), scopie"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Point d'entrée dans l'axe du canal, juste en dedans du tubercule de Gerdy, en avant de la surface articulaire\n- Réduction (traction, davier percutané, vis de blocage)\n- Guide, alésage, clou\n- Verrouillage distal à main levée, proximal par le viseur ; contrôle de la rotation et de l'axe\n- Aponévrotomie si syndrome des loges"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui selon le type de fracture"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Douleurs antérieures du genou\n- Syndrome des loges (surveillance !)\n- Cal vicieux en valgus ou en flessum (fractures proximales)\n- Pseudarthrose, infection"
}
]
},
{
"id": "t-tibia-mipo",
"titre": "Plaque mini-invasive du tibia (MIPO)",
"os": "jambe",
"fracture": "Fracture de la diaphyse tibiale",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture métaphysaire distale ou proximale où le clou contrôle mal l'axe\n- Fracture avec extension articulaire"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Plaque pré-moulée médiale (distal) ou latérale (proximal)\n- Fibula fixée d'abord si elle aide à la longueur"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Courte incision métaphysaire, tunnel sous-cutané au ras du périoste\n- Glissement de la plaque, positionnement sur la scopie\n- Réduction indirecte (longueur, axe, rotation)\n- Vis par mini-incisions ; montage en pont, souple"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui partiel 6 à 8 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Nerf saphène et veine grande saphène (abord médial)\n- Gêne de la plaque\n- Cal vicieux\n- Retard de consolidation"
}
]
},
{
"id": "t-fixateur-jambe",
"titre": "Fixateur externe de jambe",
"os": "jambe",
"fracture": "Fracture de la diaphyse tibiale",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture ouverte grave, damage control chez le polytraumatisé\n- Pontage du genou ou de la cheville en attente d'une ostéosynthèse définitive"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Fiches de 5 mm, placées hors de la future zone opératoire"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Fiches tibiales antéro-médiales (zone sous-cutanée) : incision, pré-forage, fiches bicorticales\n- Fiches fémorales antéro-latérales ou calcanéennes (montage pontant)\n- Réduction par traction, assemblage barres-rotules\n- Contrôle de l'axe et de la longueur"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Soins de fiches quotidiens"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Infection sur fiches\n- Lésion vasculo-nerveuse au passage des fiches\n- Perte de réduction"
}
]
},
{
"id": "t-aponevrotomie",
"titre": "Aponévrotomie de jambe (syndrome des loges)",
"os": "jambe",
"fracture": "Syndrome des loges",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Syndrome des loges aigu (douleur à l'étirement passif, tension des loges ; pression différentielle < 30 mmHg) : urgence absolue"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Ne pas attendre la disparition des pouls (signe tardif)\n- Ouvrir les 4 loges"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Incision latérale : loges antérieure et latérale, de part et d'autre du septum intermusculaire (nerf fibulaire superficiel)\n- Incision médiale à 2 cm en arrière du bord médial du tibia : loges postérieures superficielle et profonde (détacher le soléaire du tibia)\n- Incisions laissées ouvertes ; débridement des muscles nécrosés"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Fermeture différée ou greffe de peau à J3-J5"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Nécrose musculaire, séquelles (griffe des orteils)\n- Infection\n- Rhabdomyolyse (insuffisance rénale)"
}
]
},
{
"id": "t-bimalleolaire",
"titre": "Ostéosynthèse bimalléolaire",
"os": "cheville",
"fracture": "Fracture de la cheville",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture bimalléolaire ou équivalent (malléole latérale + rupture du ligament deltoïde), fracture déplacée de la malléole latérale avec bâillement médial"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies de face, mortaise et profil ; scanner si malléole postérieure\n- Malléole latérale : vis de traction + plaque tiers de tube ou plaque anatomique\n- Malléole médiale : 2 vis ou haubanage"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "# Malléole latérale\n- Incision latérale (protéger le nerf fibulaire superficiel en haut), réduction de la longueur et de la rotation de la fibula\n- Vis de traction perpendiculaire au trait, plaque de neutralisation latérale ou postérieure (anti-glissement)\n# Malléole médiale\n- Incision médiale (veine et nerf saphènes), nettoyage du périoste interposé\n- 2 vis à spongieux parallèles perpendiculaires au trait\n# Contrôle\n- Test de la syndesmose (traction latérale de la fibula, rotation externe) sous scopie"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Botte ou attelle, décharge ou appui protégé 6 semaines selon la solidité"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Infection, nécrose cutanée (patient diabétique, fumeur)\n- Arthrose\n- Gêne du matériel\n- Lésion du nerf fibulaire superficiel"
}
]
},
{
"id": "t-syndesmose",
"titre": "Stabilisation de la syndesmose tibio-fibulaire",
"os": "cheville",
"fracture": "Fracture de la cheville",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Diastasis tibio-fibulaire après fixation des malléoles (fractures hautes de la fibula, Maisonneuve)\n- Test peropératoire positif"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Vis de syndesmose (1 ou 2, 3 ou 4 corticales) ou dispositif à bouton suturable\n- Scanner postopératoire conseillé"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Réduction de la fibula dans l'incisure tibiale sous contrôle de la vue ou de la scopie (pince de réduction dans l'axe)\n- Vis ou bouton 2 à 3 cm au-dessus de l'interligne, parallèle à l'interligne, orientée de 20 à 30° en avant\n- Contrôle comparatif de la réduction (scopie, scanner)"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 6 semaines ; ablation de la vis discutée"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Mauvaise réduction (cause principale d'arthrose)\n- Rupture de la vis\n- Synostose"
}
]
},
{
"id": "t-malleole-post",
"titre": "Ostéosynthèse de la malléole postérieure",
"os": "cheville",
"fracture": "Fracture de la cheville",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fragment postérieur large (plus de 25 % de la surface) ou marche articulaire, instabilité de la syndesmose"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner indispensable\n- Voie postéro-latérale (entre long fibulaire et long fléchisseur de l'hallux)\n- Plaque anti-glissement ou vis"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus ventral sur billots (thorax et bassin), abdomen libre\n- Appuis protégés (yeux, coudes, genoux)\n- Amplificateur de brillance de profil et de face"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Décubitus ventral, incision entre tendon calcanéen et fibula ; nerf sural protégé\n- Accès à la fibula (même voie) et au fragment postérieur\n- Réduction, vis postéro-antérieures ou plaque de soutien\n- Puis malléole latérale par la même voie"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 6 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Lésion du nerf sural\n- Nécrose cutanée\n- Arthrose"
}
]
},
{
"id": "t-pilon",
"titre": "Fracture du pilon tibial (en deux temps)",
"os": "cheville",
"fracture": "Fracture du pilon tibial",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture articulaire de l'extrémité distale du tibia par compression axiale"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Temps 1 (urgence) : fixateur externe pontant tibio-calcanéen, ± ostéosynthèse de la fibula\n- Temps 2 (après fonte de l'œdème, plis cutanés revenus) : scanner, ostéosynthèse définitive"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Choix des voies selon le scanner (antéro-médiale, antéro-latérale, postéro-latérale), ponts cutanés d'au moins 7 cm\n- Reconstruction articulaire d'abord, rattachée au fragment intact (souvent postéro-latéral)\n- Comblement de l'impaction métaphysaire\n- Plaque de soutien à faible profil, montage en pont sur la métaphyse"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 10 à 12 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Complications cutanées et infection (fréquentes)\n- Arthrose précoce\n- Pseudarthrose\n- Cal vicieux"
}
]
},
{
"id": "t-achille",
"titre": "Suture du tendon calcanéen (Achille)",
"os": "cheville",
"fracture": "Rupture du tendon calcanéen",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Rupture aiguë chez le patient actif, sportif (alternative : traitement fonctionnel)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Diagnostic clinique (test de Thompson), échographie\n- Suture percutanée ou mini-invasive, ou à ciel ouvert"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus ventral sur billots (thorax et bassin), abdomen libre\n- Appuis protégés (yeux, coudes, genoux)\n- Amplificateur de brillance de profil et de face"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Décubitus ventral, pieds en bout de table (comparer la tension au côté sain)\n- Incision postéro-médiale (nerf sural en latéral)\n- Suture des moignons (fils de Krackow ou Bunnell) en équin modéré\n- Suture du paratendon"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Botte en équin dégressif 6 à 8 semaines, puis rééducation"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Rerupture\n- Lésion du nerf sural\n- Problèmes cicatriciels"
}
]
},
{
"id": "t-talus",
"titre": "Vissage du col du talus",
"os": "pied",
"fracture": "Fracture du talus",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture déplacée du col du talus (Hawkins II-IV) : urgence relative (risque de nécrose et de souffrance cutanée)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner\n- Double abord antéro-médial et antéro-latéral pour juger la réduction\n- Vis à compression ou de position (comminution médiale), mini-plaque"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Réduction de la luxation éventuelle en urgence\n- Abord antéro-médial (entre tibial antérieur et tibial postérieur) et antéro-latéral\n- Réduction anatomique, contrôle des deux corticales (éviter le varus)\n- Vis d'avant en arrière ou de postérieur vers l'avant"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 8 à 12 semaines ; surveiller le signe de Hawkins (radiotransparence sous-chondrale à 6-8 semaines : bon signe)"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Nécrose du corps du talus\n- Arthrose sous-talienne ou talo-crurale\n- Cal vicieux en varus"
}
]
},
{
"id": "t-calcaneus",
"titre": "Ostéosynthèse du calcanéus par le sinus du tarse",
"os": "pied",
"fracture": "Fracture du calcanéus",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture thalamique déplacée (Sanders II-III), perte de hauteur (angle de Böhler effondré), élargissement"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner (coupes de Sanders)\n- Voie du sinus du tarse (mini-invasive) ou voie latérale étendue\n- Attendre la fonte de l'œdème (plis cutanés)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus latéral, appuis pubien et sacré, bassin bien vertical\n- Coussin sous l'aisselle du côté sain\n- Membre opéré libre dans un jersey stérile"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Restaurer la longueur, la hauteur et l'axe de la tubérosité (broche de Schanz)\n- Relèvement du thalamus enfoncé sous contrôle de la vue, fixation sur le fragment sustentaculaire\n- Plaque du sinus du tarse ou plaque latérale, vis vers le sustentaculum tali\n- Voie étendue : lambeau de pleine épaisseur, « no touch »"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 8 à 12 semaines, mobilisation de la cheville précoce"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Complications cutanées et infection (voie étendue)\n- Arthrose sous-talienne\n- Conflit fibulaire\n- Lésion du nerf sural"
}
]
},
{
"id": "t-lisfranc",
"titre": "Ostéosynthèse de l’articulation de Lisfranc",
"os": "pied",
"fracture": "Lésion de Lisfranc",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Entorse grave ou fracture-luxation tarso-métatarsienne déplacée (diastasis M1-M2 > 2 mm)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies en charge si possible, scanner\n- Vis, plaques dorsales pontantes, broches pour les rayons latéraux\n- Arthrodèse primaire des colonnes médiales si lésion purement ligamentaire"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Incision dorsale entre long et court extenseurs de l'hallux ; paquet pédieux et nerf fibulaire profond réclinés\n- Réduction de dedans en dehors : 1re cunéo-métatarsienne, puis base de M2 (davier)\n- Vis de Lisfranc (cunéiforme médial vers M2), vis ou plaques des 1re et 2e articulations\n- Broches pour les 4e et 5e rayons (mobiles)"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 6 à 8 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Arthrose tarso-métatarsienne\n- Diastasis résiduel\n- Lésion de l'artère dorsale du pied"
}
]
},
{
"id": "t-m5",
"titre": "Vissage de la base du 5e métatarsien",
"os": "pied",
"fracture": "Fracture des métatarsiens",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture de la zone 2 (Jones) chez le sportif, pseudarthrose de la zone 2 ou 3\n- Avulsion de la styloïde déplacée"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies 3/4 du pied\n- Vis canulée intra-médullaire (4,5 mm ou plus)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Incision proximale à la base de la styloïde (nerf sural)\n- Broche-guide dans l'axe du canal, point d'entrée « haut et en dedans »\n- Forage, vis la plus large possible sans dépasser la courbure de la diaphyse"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Chaussure de décharge, reprise sportive après consolidation"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Pseudarthrose, refracture\n- Lésion du nerf sural\n- Fracture iatrogène de la corticale médiale"
}
]
},
{
"id": "t-fracture-ouverte",
"titre": "Parage d’une fracture ouverte",
"os": "general",
"fracture": "Fractures ouvertes",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Toute fracture ouverte (classification de Gustilo-Anderson) : antibiothérapie précoce, prévention antitétanique, parage dans les heures qui suivent"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Photographie de la plaie, vérification vasculo-nerveuse\n- Stabilisation adaptée : fixateur externe (damage control) ou ostéosynthèse interne si plaie propre\n- Prévoir une couverture précoce (chirurgien plasticien)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Lavage abondant à basse pression\n- Agrandissement de la plaie dans l'axe du membre\n- Excision de tous les tissus dévitalisés : peau, muscle (couleur, consistance, contractilité, saignement), fragments osseux libres\n- Stabilisation\n- Fermeture sans tension ou pansement à pression négative ; reprise (second look) à 48-72 h"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Antibiothérapie adaptée au type, couverture cutanée avant J7 si possible"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Infection, ostéite\n- Pseudarthrose\n- Nécrose cutanée\n- Amputation dans les formes graves (IIIC)"
}
]
},
{
"id": "t-ablation-materiel",
"titre": "Ablation de matériel d’ostéosynthèse",
"os": "general",
"fracture": "Ablation de matériel",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Matériel gênant, infection, avant une nouvelle chirurgie\n- Pas d'ablation systématique chez l'adulte"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Compte rendu opératoire initial (type de matériel, tournevis adapté)\n- Prévoir un set d'extraction pour vis cassées ou foirées"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Reprise de l'ancienne cicatrice\n- Repérage du matériel (scopie)\n- Nettoyage des têtes de vis, tournevis adapté bien engagé\n- Vis verrouillées bloquées : déverrouiller les autres d'abord, extracteurs coniques\n- Contrôle scopique final"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Protection du membre : risque de fracture itérative dans les semaines qui suivent (trous de vis)"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Fracture itérative\n- Vis cassée ou impossible à retirer\n- Lésion nerveuse (cicatrice adhérente)"
}
]
},
{
"id": "t-vis-branche-pubienne",
"titre": "Vissage percutané de la branche pubienne",
"os": "bassin",
"fracture": "Fracture de l’anneau pelvien",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture de la branche ilio-pubienne (supérieure) participant à l'instabilité de l'anneau\n- Complément antérieur d'une fixation postérieure, sujet âgé (abord limité)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner : vérifier le couloir osseux de la branche (diamètre, courbure)\n- Vis canulée 6,5 à 7,3 mm, rétrograde (depuis le tubercule pubien) ou antérograde (depuis la région supra-acétabulaire)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon large dépassant la zone d'incision de 10 cm\n- Champs adhésifs, champ d'incision iodé\n- Housse stérile de l'amplificateur\n- Antibioprophylaxie avant l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Scopie en incidences obturatrice-outlet et alaire-inlet pour suivre la broche dans le couloir\n- Petite incision en regard du tubercule pubien controlatéral au cordon spermatique ou au ligament rond, protégés\n- Broche-guide progressant dans la branche, sans pénétrer l'articulation de la hanche (contrôle en incidence obturatrice)\n- Mesure, forage, vis"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui selon la stabilité postérieure"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Pénétration articulaire de la hanche\n- Lésion vasculaire (vaisseaux iliaques externes, corona mortis)\n- Mauvaise position, démontage"
}
]
},
{
"id": "t-plaques-si-ant",
"titre": "Plaques sacro-iliaques par voie antérieure",
"os": "bassin",
"fracture": "Fracture de l’anneau pelvien",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Disjonction sacro-iliaque irréductible à foyer fermé\n- Couloir de vissage insuffisant (dysmorphie sacrée)\n- Fracture iliaque associée accessible par la même voie"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner\n- Voie ilio-inguinale (fenêtre latérale) ou voie antérieure de la sacro-iliaque\n- Deux plaques courtes à angle, une vis dans l'aileron sacré"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon large dépassant la zone d'incision de 10 cm\n- Champs adhésifs, champ d'incision iodé\n- Housse stérile de l'amplificateur\n- Antibioprophylaxie avant l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Incision le long de la crête iliaque, désinsertion de l'iliaque en sous-périosté jusqu'à l'articulation\n- Racine L5 à 1,5-2 cm en dedans de l'articulation, sur l'aileron : ne pas la dépasser\n- Réduction par manœuvre sur l'aile (broche de Schanz), davier\n- Deux plaques perpendiculaires, une vis dans le sacre (près de l'articulation), deux dans l'ilium"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 6 à 8 semaines côté atteint"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Lésion de la racine L5\n- Saignement (vaisseaux ilio-lombaires)\n- Lésion du nerf cutané latéral de la cuisse"
}
]
},
{
"id": "t-lombo-pelvien",
"titre": "Fixation lombo-pelvienne (fracture du sacrum instable)",
"os": "bassin",
"fracture": "Fracture du sacrum",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture verticale instable du sacrum, fracture en U ou en H (dissociation spino-pelvienne), souvent après chute de grande hauteur\n- Compression radiculaire nécessitant une décompression"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner et IRM\n- Vis pédiculaires L4-L5 et vis iliaques, ± vis sacro-iliaques (montage triangulaire)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus ventral sur billots (thorax et bassin), abdomen libre\n- Appuis protégés (yeux, coudes, genoux)\n- Amplificateur de brillance de profil et de face"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon large dépassant la zone d'incision de 10 cm\n- Champs adhésifs, champ d'incision iodé\n- Housse stérile de l'amplificateur\n- Antibioprophylaxie avant l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Voie médiane lombo-sacrée (ou deux voies paramédianes)\n- Vis pédiculaires L4 et L5, vis iliaques depuis l'épine iliaque postéro-supérieure vers le dessus de la grande échancrure ischiatique\n- Réduction de la translation verticale par distraction\n- Tiges reliant le rachis au bassin ; vis sacro-iliaque en complément\n- Décompression des racines sacrées si déficit"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui précoce possible avec ce montage"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Infection, problèmes cicatriciels (zone sacrée)\n- Saillie des vis iliaques\n- Lésion radiculaire\n- Démontage"
}
]
},
{
"id": "t-aile-iliaque",
"titre": "Ostéosynthèse de l’aile iliaque",
"os": "bassin",
"fracture": "Fracture de l’anneau pelvien",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture de l'aile iliaque déplacée (fracture de Duverney)\n- Fracture-luxation en croissant (crescent fracture) de la sacro-iliaque"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner\n- Voie le long de la crête iliaque (fenêtre latérale de l'ilio-inguinale) ou postérieure selon le fragment"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon large dépassant la zone d'incision de 10 cm\n- Champs adhésifs, champ d'incision iodé\n- Housse stérile de l'amplificateur\n- Antibioprophylaxie avant l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Incision le long de la crête, désinsertion de l'iliaque (face interne) ou des fessiers (face externe)\n- Réduction (davier, broches de Schanz)\n- Vis de traction entre les deux tables, le long de la crête ou au-dessus de l'échancrure\n- Plaque de reconstruction sur la crête ou la ligne arquée"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui selon les lésions associées"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Lésion du nerf cutané latéral de la cuisse\n- Hématome, infection\n- Hernie à travers la paroi (rare)"
}
]
},
{
"id": "t-cotyle-colonne-post",
"titre": "Ostéosynthèse de la colonne postérieure du cotyle",
"os": "bassin",
"fracture": "Fracture du cotyle",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture déplacée de la colonne postérieure (avec ou sans paroi postérieure)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies (face, obliques alaire et obturatrice), scanner 3D\n- Voie de Kocher-Langenbeck, plaque de reconstruction"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus ventral (facilite la réduction) ou latéral, genou fléchi et hanche en extension pour détendre le nerf sciatique"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon large dépassant la zone d'incision de 10 cm\n- Champs adhésifs, champ d'incision iodé\n- Housse stérile de l'amplificateur\n- Antibioprophylaxie avant l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Voie de Kocher-Langenbeck ; section des pelvi-trochantériens à distance de l'insertion (artère circonflexe médiale)\n- Exposition de la grande échancrure et de l'ischion ; nerf sciatique protégé, pas d'écarteur dans la petite échancrure\n- Réduction par broche de Schanz dans l'ischion et davier à travers la grande échancrure\n- Vis de traction puis plaque de reconstruction de l'ischion au-dessus du cotyle"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 8 à 12 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Lésion du nerf sciatique\n- Ossifications hétérotopiques\n- Nécrose de la tête\n- Arthrose"
}
]
},
{
"id": "t-cotyle-transverse",
"titre": "Fracture transversale ou en T du cotyle",
"os": "bassin",
"fracture": "Fracture du cotyle",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture transversale déplacée, en T, transversale + paroi postérieure"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner 3D\n- Voie selon le déplacement dominant : Kocher-Langenbeck (déplacement postérieur), ilio-inguinale ou Stoppa (antérieur), parfois deux voies"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus ventral ou latéral (voie postérieure), dorsal (voie antérieure)"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon large dépassant la zone d'incision de 10 cm\n- Champs adhésifs, champ d'incision iodé\n- Housse stérile de l'amplificateur\n- Antibioprophylaxie avant l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Réduction de la colonne la plus déplacée d'abord\n- Davier à travers la grande échancrure (voie postérieure), palpation de la surface quadrilatère\n- Plaque postérieure + vis de colonne antérieure (vis « longue » depuis la face externe) pour fixer l'autre colonne\n- En T : contrôle séparé des deux colonnes"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 8 à 12 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Réduction imparfaite (arthrose)\n- Lésion du nerf sciatique\n- Vis intra-articulaire\n- Ossifications hétérotopiques"
}
]
},
{
"id": "t-cotyle-deux-colonnes",
"titre": "Fracture des deux colonnes du cotyle",
"os": "bassin",
"fracture": "Fracture du cotyle",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture des deux colonnes déplacée (signe de l'éperon) chez le patient capable de rééducation"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner 3D\n- Voie ilio-inguinale ou Stoppa + fenêtre latérale, ± voie postérieure\n- Plaques supra- et infra-pectinéales, vis de colonne postérieure"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon large dépassant la zone d'incision de 10 cm\n- Champs adhésifs, champ d'incision iodé\n- Housse stérile de l'amplificateur\n- Antibioprophylaxie avant l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Réduction de proche en proche, de la périphérie (aile iliaque) vers l'articulation\n- Fixation de l'aile à l'ilium intact, puis de la colonne antérieure\n- Colonne postérieure réduite par la fenêtre médiale (lame quadrilatère), fixée par vis depuis le bord pelvien\n- Contrôle scopique (obliques alaire et obturatrice)"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 10 à 12 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Saignement\n- Lésion du nerf obturateur, du nerf fémoral, des vaisseaux iliaques\n- Arthrose, nécrose"
}
]
},
{
"id": "t-cotyle-percutane",
"titre": "Vissage percutané du cotyle",
"os": "bassin",
"fracture": "Fracture du cotyle",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture peu déplacée ou réductible à foyer fermé (colonne antérieure ou postérieure, transversale)\n- Sujet âgé fragile, pour permettre un lever précoce"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner : couloirs osseux de la colonne antérieure et postérieure\n- Vis canulées 6,5 à 7,3 mm"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon large dépassant la zone d'incision de 10 cm\n- Champs adhésifs, champ d'incision iodé\n- Housse stérile de l'amplificateur\n- Antibioprophylaxie avant l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Scopie en incidences obturatrice, alaire, inlet et outlet\n- Colonne antérieure : vis rétrograde depuis le tubercule pubien ou antérograde\n- Colonne postérieure : vis antérograde depuis le bord pelvien, ou rétrograde depuis l'ischion (décubitus ventral)\n- Aucune spire dans l'articulation (contrôle multi-incidences)"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui selon le montage"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Vis intra-articulaire\n- Lésion vasculaire ou nerveuse (vaisseaux iliaques, nerf sciatique)\n- Perte de réduction"
}
]
},
{
"id": "t-pth-cotyle",
"titre": "Prothèse totale de hanche pour fracture du cotyle du sujet âgé",
"os": "bassin",
"fracture": "Fracture du cotyle",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture du cotyle du sujet âgé avec impaction du toit (signe de la mouette), lésion de la tête, arthrose préexistante, ostéoporose rendant la reconstruction aléatoire"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner 3D\n- Ostéosynthèse des colonnes (plaque, vis ou anneau de soutien) puis cupule multi-perforée vissée ou double mobilité\n- Prévoir greffe (tête fémorale)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus latéral, appuis pubien et sacré, bassin bien vertical\n- Coussin sous l'aisselle du côté sain\n- Membre opéré libre dans un jersey stérile"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon large dépassant la zone d'incision de 10 cm\n- Champs adhésifs, champ d'incision iodé\n- Housse stérile de l'amplificateur\n- Antibioprophylaxie avant l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Stabilisation des colonnes : plaque de la colonne postérieure (voie postérieure) ou anneau de reconstruction\n- Greffe de l'impaction avec la tête fémorale réséquée\n- Fraisage prudent, cupule press-fit renforcée par des vis\n- Tige fémorale, essais, réduction stable"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui précoce protégé selon la solidité du montage"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Migration de la cupule, descellement\n- Luxation\n- Infection\n- Lésion du nerf sciatique"
}
]
},
{
"id": "t-luxation-hanche",
"titre": "Réduction d’une luxation traumatique de hanche",
"os": "hanche",
"fracture": "Luxation de hanche",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Luxation traumatique de hanche (postérieure dans 90 % des cas) : urgence, réduction dans les 6 heures (risque de nécrose de la tête)\n- Rechercher une fracture du cotyle, de la tête ou du col (scanner avant la réduction si possible, sans la retarder)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Examen du nerf sciatique avant tout geste\n- Anesthésie générale avec curarisation\n- Ne jamais forcer s'il existe une fracture du col non déplacée (risque de la déplacer)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal sur un plan dur, aide pour la contre-traction du bassin"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Manœuvre d'Allis : hanche et genou fléchis à 90°, traction dans l'axe du fémur vers le plafond, légère rotation\n- Ressaut de réduction, test de stabilité en flexion\n- Radiographie et scanner après réduction : congruence, fragment incarcéré\n- Réduction impossible ou incarcération : réduction à ciel ouvert (voie postérieure)"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui selon les lésions ; pas de précaution spécifique si hanche stable\n- Surveiller la nécrose (IRM à 3 mois)"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Nécrose de la tête fémorale\n- Paralysie sciatique\n- Instabilité récidivante\n- Arthrose, ossifications"
}
]
},
{
"id": "t-tete-femorale",
"titre": "Fracture de la tête fémorale (Pipkin)",
"os": "hanche",
"fracture": "Luxation de hanche",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture de la tête associée à une luxation de hanche\n- Fragment sous la fovéa (Pipkin I) petit : excision ; fragment portant (Pipkin II) : ostéosynthèse ; avec fracture du col (III) ou du cotyle (IV) : traitement adapté"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner après réduction\n- Voie antérieure (Smith-Petersen) pour un fragment antérieur, luxation chirurgicale de Ganz pour une exposition complète\n- Vis sans tête enfouies"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Abord du fragment, lavage de l'articulation\n- Réduction anatomique, vis enfouies sous le cartilage\n- Petit fragment infra-fovéal non portant : excision\n- Réparation capsulaire"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 6 à 8 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Nécrose de la tête\n- Arthrose\n- Ossifications hétérotopiques"
}
]
},
{
"id": "t-col-jeune",
"titre": "Fracture du col du sujet jeune : vis-plaque ou système angulaire",
"os": "hanche",
"fracture": "Fracture du col du fémur",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture déplacée du col chez le sujet jeune (moins de 60-65 ans) : urgence pour conserver la tête\n- Trait vertical (Pauwels III) instable en cisaillement"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner\n- Implant angulaire stable : vis-plaque à compression avec vis anti-rotatoire, ou système dédié au col (type FNS)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Table orthopédique : périnée sur un appui protégé, pied du côté opéré dans la botte\n- Membre sain en abduction-flexion (« gynécologique ») ou en ciseau\n- Amplificateur de brillance entre les jambes, face et profil vérifiés avant le champage"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Réduction anatomique : fermée sous scopie si parfaite, sinon ouverte (voie antérieure de Smith-Petersen ou Watson-Jones)\n- Broche anti-rotatoire avant le forage\n- Vis ou boulon central et vis anti-rotatoire dans la moitié inférieure et postérieure du col\n- Plaque latérale, compression du foyer"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 6 à 8 semaines, surveillance de la consolidation et de la nécrose"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Nécrose de la tête\n- Pseudarthrose\n- Raccourcissement du col\n- Démontage"
}
]
},
{
"id": "t-gamma-long",
"titre": "Clou céphalo-médullaire long",
"os": "hanche",
"fracture": "Fracture trochantérienne",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture sous-trochantérienne\n- Fracture trochantérienne à extension diaphysaire\n- Fracture pathologique ou atypique du fémur proximal"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies du fémur entier ; mesurer la longueur et la courbure antérieure (risque de perforer la corticale antérieure distale)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Table orthopédique : périnée sur un appui protégé, pied du côté opéré dans la botte\n- Membre sain en abduction-flexion (« gynécologique ») ou en ciseau\n- Amplificateur de brillance entre les jambes, face et profil vérifiés avant le champage"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Réduction souvent difficile (flexion-abduction-rotation externe du fragment proximal sous l'action des muscles) : réduction ouverte ou percutanée (davier, joystick, cerclage) avant le passage du clou\n- Point d'entrée au sommet du grand trochanter, en dedans\n- Alésage, clou, vis céphalique centrée\n- Verrouillage distal à main levée (technique du cercle parfait)"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui selon la réduction"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Cal vicieux en varus\n- Pseudarthrose\n- Perforation de la corticale antérieure distale\n- Cut-out"
}
]
},
{
"id": "t-grand-trochanter",
"titre": "Fracture isolée du grand trochanter",
"os": "hanche",
"fracture": "Fracture trochantérienne",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture déplacée du grand trochanter de plus de 1 cm (insuffisance du moyen fessier)\n- Vérifier par IRM qu'il ne s'agit pas d'une fracture trochantérienne incomplète (traitement différent)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Haubanage (broches + cerclage), plaque crochet trochantérienne ou vis"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus latéral, appuis pubien et sacré, bassin bien vertical\n- Coussin sous l'aisselle du côté sain\n- Membre opéré libre dans un jersey stérile"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Voie latérale, incision du fascia lata\n- Réduction du fragment avec le moyen fessier\n- Haubanage ou plaque à crochets prenant le sommet du trochanter, vis dans la diaphyse"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui protégé, pas d'abduction active contrariée 6 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Pseudarthrose, boiterie\n- Gêne du matériel, bursite"
}
]
},
{
"id": "t-fracture-pathologique",
"titre": "Fracture pathologique du fémur proximal",
"os": "hanche",
"fracture": "Fracture pathologique",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture ou lésion lytique à risque (score de Mirels ≥ 9) sur métastase ou myélome\n- Objectif : lever immédiat et indolore, solidité pour toute la vie restante"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Bilan d'extension, biopsie si primitif inconnu\n- Embolisation préopératoire des lésions hypervascularisées (rein, thyroïde, myélome)\n- Clou long cervico-céphalique (protège tout le fémur) ou prothèse de résection si destruction de la tête et du col"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Table orthopédique : périnée sur un appui protégé, pied du côté opéré dans la botte\n- Membre sain en abduction-flexion (« gynécologique ») ou en ciseau\n- Amplificateur de brillance entre les jambes, face et profil vérifiés avant le champage"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "# Enclouage\n- Clou long, vis céphalique ; curetage et cimentation de la lésion si besoin\n# Prothèse\n- Résection de la tumeur, tige cimentée longue, reconstruction des insertions musculaires\n- Prélèvements pour l'histologie"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui complet immédiat, radiothérapie de la zone une fois la cicatrice acquise"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Saignement important\n- Progression tumorale, démontage\n- Embolie lors de l'alésage ou de la cimentation\n- Luxation (prothèse)"
}
]
},
{
"id": "t-periprothetique-revision",
"titre": "Fracture péri-prothétique avec tige descellée (révision)",
"os": "hanche",
"fracture": "Fracture péri-prothétique",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture autour d'une tige descellée (Vancouver B2) ou avec stock osseux insuffisant (B3)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies successives (liseré, enfoncement), bilan infectieux (CRP, ponction)\n- Tige longue de révision à fixation distale (modulaire), câbles, ± allogreffe"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus latéral, appuis pubien et sacré, bassin bien vertical\n- Coussin sous l'aisselle du côté sain\n- Membre opéré libre dans un jersey stérile"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Voie postéro-latérale ou trans-fémorale (volet fémoral étendu)\n- Ablation de la tige descellée et du ciment\n- Prélèvements bactériologiques\n- Réduction des fragments autour d'une tige longue passant le foyer d'au moins deux diamètres d'os\n- Cerclages, révision du cotyle si nécessaire"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui protégé selon la stabilité de la tige"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Luxation\n- Infection\n- Enfoncement de la tige\n- Pseudarthrose"
}
]
},
{
"id": "t-femur-plaque",
"titre": "Plaque de la diaphyse fémorale",
"os": "femur",
"fracture": "Fracture de la diaphyse fémorale",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture du fémur quand l'enclouage est impossible : canal étroit ou obstrué (implant), fracture péri-prothétique, enfant à cartilages ouverts proches de la fin de croissance, polytraumatisé sur table ordinaire"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Plaque large 4,5 mm longue, insertion mini-invasive (MIPO) le plus souvent"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal ou latéral, scopie"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Voie latérale ou mini-incisions, plaque glissée sous le vaste latéral\n- Réduction indirecte : longueur, axe, rotation contrôlés sur le côté sain\n- Montage en pont pour les fractures comminutives (vis espacées), compression pour les fractures simples\n- Respect des perforantes (pas de dépériostage)"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui partiel jusqu'au cal"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Pseudarthrose, rupture de plaque\n- Cal vicieux\n- Infection"
}
]
},
{
"id": "t-fixateur-femur",
"titre": "Fixateur externe fémoral (damage control)",
"os": "femur",
"fracture": "Fracture de la diaphyse fémorale",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Polytraumatisé instable, fracture ouverte grave, lésion vasculaire à réparer : stabilisation rapide en attente de l'enclouage"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Fiches de 5 à 6 mm antéro-latérales ; si possible conversion en clou dans les 2 semaines"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Fiches latérales ou antéro-latérales, deux par fragment, à distance du futur point d'entrée du clou\n- Réduction par traction, barres et rotules\n- Contrôle de la longueur et de l'axe"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Soins de fiches ; conversion précoce (moins de 2 semaines) pour limiter l'infection"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Infection sur fiches\n- Raideur du genou (fiches transfixiant le quadriceps)\n- Perte de réduction"
}
]
},
{
"id": "t-hoffa",
"titre": "Fracture de Hoffa (condyle fémoral postérieur)",
"os": "femur",
"fracture": "Fracture de l’extrémité distale du fémur",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture frontale du condyle fémoral (souvent latéral), isolée ou associée à une fracture sus-condylienne (à rechercher au scanner)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner\n- Vis antéro-postérieures (ou postéro-antérieures) perpendiculaires au trait, ± plaque de soutien postérieure"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Arthrotomie para-patellaire latérale (ou médiale), genou fléchi pour exposer le condyle\n- Réduction du fragment postérieur, broches\n- Vis de traction sans tête enfouies sous le cartilage, d'avant en arrière\n- Fragment très postérieur ou comminutif : plaque de soutien par voie postérieure"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Mobilisation précoce, décharge 6 à 8 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Déplacement secondaire\n- Nécrose du fragment\n- Arthrose"
}
]
},
{
"id": "t-periprothetique-ptg",
"titre": "Fracture péri-prothétique au-dessus d’une prothèse de genou",
"os": "femur",
"fracture": "Fracture péri-prothétique",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture sus-condylienne autour d'une prothèse de genou bien fixée\n- Prothèse descellée ou fragment trop petit : révision ou prothèse de reconstruction"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Type de prothèse (boîte ouverte pour un clou rétrograde ?), stock osseux distal\n- Plaque latérale verrouillée, clou rétrograde, ou les deux (« nail-plate »)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Plaque latérale verrouillée en mini-invasif, vis verrouillées autour des pièces\n- Ou clou rétrograde par l'échancrure de la prothèse\n- Rétablir l'axe et la rotation (comparer au côté sain)"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Mobilisation précoce, appui protégé"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Pseudarthrose\n- Cal vicieux\n- Raideur\n- Infection de la prothèse"
}
]
},
{
"id": "t-prothese-reconstruction",
"titre": "Prothèse de reconstruction pour fracture distale du fémur",
"os": "femur",
"fracture": "Fracture de l’extrémité distale du fémur",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture articulaire très comminutive du fémur distal chez le sujet âgé, os ostéoporotique, arthrose préexistante, prothèse descellée\n- Objectif : appui immédiat"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner\n- Prothèse charnière avec remplacement du fémur distal (prothèse de résection), tige cimentée"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Voie para-patellaire médiale\n- Résection des fragments distaux (garder les attaches ligamentaires si possible)\n- Coupes tibiales, essais, réglage de la hauteur de l'interligne et de la rotation\n- Cimentation des tiges, charnière\n- Fermeture soigneuse de l'appareil extenseur"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui complet immédiat, mobilisation"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Infection\n- Descellement\n- Luxation de la patella\n- Complications générales du sujet âgé"
}
]
},
{
"id": "t-ecmes-femur",
"titre": "Embrochage élastique du fémur (enfant)",
"os": "femur",
"fracture": "Fracture de la diaphyse fémorale",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture diaphysaire du fémur chez l'enfant de 5 à 12 ans environ, poids inférieur à 45-50 kg"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Deux broches élastiques de diamètre égal à 40 % du canal, pré-cintrées"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Table orthopédique : périnée sur un appui protégé, pied du côté opéré dans la botte\n- Membre sain en abduction-flexion (« gynécologique ») ou en ciseau\n- Amplificateur de brillance entre les jambes, face et profil vérifiés avant le champage"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Entrées métaphysaires distales médiale et latérale, 2 cm au-dessus du cartilage de croissance\n- Broches pré-cintrées de la même courbure, montées jusqu'au foyer\n- Réduction, passage du foyer par rotation des broches\n- Une broche vers le col, l'autre vers le grand trochanter\n- Extrémités coupées courtes, non coudées agressivement"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui progressif ; ablation des broches à 4-6 mois"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Irritation cutanée au genou\n- Cal vicieux, raccourcissement\n- Perte de réduction (fracture instable, enfant lourd)"
}
]
},
{
"id": "t-patellectomie-partielle",
"titre": "Patellectomie partielle (pôle inférieur)",
"os": "genou",
"fracture": "Fracture de la patella",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture comminutive du pôle inférieur de la patella, non reconstructible, avec perte de l'extension active"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies, scanner\n- Fils non résorbables (ou bandelettes) réinsérant le ligament patellaire, ± cadre de protection"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Incision médiane\n- Excision des petits fragments du pôle inférieur, en gardant le maximum de patella\n- Fils de Krackow dans le ligament patellaire, passés dans des tunnels longitudinaux de la patella, sortant au pôle supérieur\n- Réinsertion au bord antérieur de la tranche osseuse (évite la bascule de la patella)\n- Cadre de protection (cerclage patella-tubérosité) facultatif ; suture des ailerons"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Attelle en extension, flexion progressive sur 6 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Patella basse, douleurs fémoro-patellaires\n- Rupture de la réinsertion\n- Faiblesse du quadriceps"
}
]
},
{
"id": "t-luxation-patella",
"titre": "Luxation de la patella : fragment ostéochondral et ligament fémoro-patellaire médial",
"os": "genou",
"fracture": "Luxation de la patella",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Première luxation avec fragment ostéochondral libre (fixable ou à exciser)\n- Instabilité récidivante (facteurs : dysplasie, patella haute, TA-GT élevée)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- IRM (fragment, lésion du ligament fémoro-patellaire médial)\n- Fixation du fragment (vis résorbables ou sans tête), réparation ou reconstruction du ligament"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Arthroscopie : bilan, ablation des petits fragments libres\n- Fragment volumineux avec os : arthrotomie, fixation par vis enfouies\n- Réparation du ligament fémoro-patellaire médial à son insertion fémorale (ancres), ou reconstruction par le gracile si récidive\n- Gestes osseux associés selon les facteurs d'instabilité"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Attelle, flexion progressive"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Récidive\n- Raideur\n- Arthrose fémoro-patellaire\n- Fracture de la patella (tunnels)"
}
]
},
{
"id": "t-plateau-medial",
"titre": "Fracture du plateau tibial médial (voie postéro-médiale)",
"os": "genou",
"fracture": "Fracture des plateaux tibiaux",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture du plateau médial (Schatzker IV), souvent fracture-luxation à haut risque ligamentaire et vasculaire\n- Fragment postéro-médial des fractures bicondylaires"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner, IRM ; pouls et index de pression systolique\n- Plaque de soutien postéro-médiale"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, hanche en rotation externe et genou fléchi (ou décubitus ventral)"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Incision le long du bord postéro-médial du tibia\n- Intervalle entre le chef médial du gastrocnémien (en arrière) et la patte d'oie (en avant) ; nerf et veine saphènes protégés\n- Réduction du fragment postéro-médial sur la scopie de profil\n- Plaque de soutien en position anti-glissement, vis dans le fragment"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 8 semaines, mobilisation précoce"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Lésion vasculaire méconnue (poplitée)\n- Perte de réduction en varus\n- Lésion du nerf saphène"
}
]
},
{
"id": "t-plateau-posterieur",
"titre": "Fragment postérieur du plateau tibial (voie postérieure)",
"os": "genou",
"fracture": "Fracture des plateaux tibiaux",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fragment postéro-latéral ou postéro-médial non accessible par voie antérieure\n- Fracture-luxation postérieure du plateau"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner 3D\n- Voie postérieure de Lobenhoffer (postéro-médiale) ou postéro-latérale (Frosch, ostéotomie de la fibula)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus ventral sur billots (thorax et bassin), abdomen libre\n- Appuis protégés (yeux, coudes, genoux)\n- Amplificateur de brillance de profil et de face"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Décubitus ventral\n- Voie de Lobenhoffer : intervalle entre le chef médial du gastrocnémien et le semi-membraneux, désinsertion du poplité\n- Pédicule poplité protégé en dehors, sous le gastrocnémien\n- Réduction, plaque de soutien postérieure\n- Postéro-latéral : le nerf fibulaire commun est repéré et protégé"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 8 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Lésion vasculaire poplitée\n- Lésion du nerf fibulaire commun\n- Raideur en extension"
}
]
},
{
"id": "t-plateau-arthroscopie",
"titre": "Fracture du plateau tibial sous arthroscopie",
"os": "genou",
"fracture": "Fracture des plateaux tibiaux",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture par enfoncement pur (Schatzker III) ou séparation-enfoncement peu comminutive\n- Bilan et traitement des lésions associées (ménisques, ligaments)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner\n- Arthroscopie à basse pression (risque de syndrome des loges), vis percutanées, comblement"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Arthroscopie : lavage de l'hémarthrose, bilan du ménisque\n- Fenêtre corticale métaphysaire, impacteur sous contrôle scopique et arthroscopique pour relever l'enfoncement\n- Comblement (substitut osseux)\n- Vis percutanées sous-chondrales en radeau\n- Suture ou régularisation méniscale"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 6 à 8 semaines, mobilisation précoce ; surveiller les loges"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Syndrome des loges (extravasation du liquide)\n- Affaissement secondaire\n- Arthrose"
}
]
},
{
"id": "t-fixateur-genou",
"titre": "Fixateur externe pontant le genou",
"os": "genou",
"fracture": "Fracture des plateaux tibiaux",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture complexe du plateau ou du fémur distal avec parties molles en souffrance (temps 1 avant l'ostéosynthèse)\n- Luxation du genou instable, réparation vasculaire"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Fiches fémorales antéro-latérales et tibiales antéro-médiales, loin des futures voies d'abord\n- Montage en légère flexion"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Deux fiches fémorales (antéro-latérales, au-dessus du cul-de-sac sous-quadricipital) et deux tibiales (antéro-médiales, sous la zone de fracture et des futures plaques)\n- Traction pour réaligner et ligamentotaxis\n- Barres et rotules, genou à 10-20° de flexion\n- Contrôle scopique ; scanner après la mise en place"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Soins de fiches, surélévation ; ostéosynthèse quand la peau le permet"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Infection sur fiches (et risque de contamination de la future ostéosynthèse)\n- Raideur\n- Perte de réduction"
}
]
},
{
"id": "t-epines-tibiales",
"titre": "Avulsion des épines tibiales (ligament croisé antérieur)",
"os": "genou",
"fracture": "Lésion ligamentaire avec avulsion osseuse",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture-avulsion des épines tibiales déplacée (Meyers et McKeever II non réductible, III, IV), surtout chez l'enfant et l'adolescent"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies, scanner ou IRM (incarcération du ménisque ou du ligament intermeniscal)\n- Fixation arthroscopique par fils (tirés en trans-osseux) ou vis (en épargnant le cartilage de croissance)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Arthroscopie, lavage, libération de l'incarcération (ligament intermeniscal, corne méniscale)\n- Réduction du fragment avec un crochet\n- Fils passés dans la base du ligament croisé et tirés dans deux tunnels tibiaux, noués sur un pont osseux ; ou vis canulée\n- Contrôle de la réduction et de la stabilité"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Attelle, flexion progressive limitée, rééducation"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Raideur (arthrofibrose)\n- Laxité résiduelle\n- Atteinte du cartilage de croissance"
}
]
},
{
"id": "t-avulsion-lcp",
"titre": "Avulsion osseuse du ligament croisé postérieur",
"os": "genou",
"fracture": "Lésion ligamentaire avec avulsion osseuse",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Avulsion de l'insertion tibiale du ligament croisé postérieur déplacée"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographie de profil, scanner, IRM\n- Vis (± rondelle) ou fils, par voie postérieure ou arthroscopique"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus ventral sur billots (thorax et bassin), abdomen libre\n- Appuis protégés (yeux, coudes, genoux)\n- Amplificateur de brillance de profil et de face"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Décubitus ventral, voie postéro-médiale (Burks) entre le chef médial du gastrocnémien et le semi-membraneux\n- Gastrocnémien récliné en dehors avec le pédicule poplité\n- Capsulotomie postérieure, réduction du fragment\n- Vis à spongieux et rondelle, ou fils trans-osseux"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Attelle en extension avec appui sous le mollet (empêche le tiroir postérieur), rééducation"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Lésion vasculaire poplitée\n- Laxité postérieure résiduelle\n- Raideur"
}
]
},
{
"id": "t-luxation-genou",
"titre": "Luxation du genou : prise en charge chirurgicale",
"os": "genou",
"fracture": "Luxation du genou",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Luxation du genou (lésion d'au moins deux ligaments) : urgence vasculaire (artère poplitée)\n- Réparation ligamentaire précoce (avant 3 semaines) des lésions périphériques et avulsions"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Réduction immédiate, pouls et index de pression systolique (angio-scanner si < 0,9)\n- IRM\n- Fixateur pontant si instable ou réparation vasculaire"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Urgence : réduction, revascularisation (pontage par chirurgien vasculaire), aponévrotomie, fixateur externe\n- Différé : réparation des structures périphériques (coin postéro-latéral, plan médial) et reconstruction des ligaments croisés (greffes)\n- Nerf fibulaire commun exploré si atteinte postéro-latérale"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Attelle articulée, rééducation longue"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Ischémie, amputation\n- Paralysie du nerf fibulaire commun\n- Raideur\n- Laxité résiduelle"
}
]
},
{
"id": "t-tta-ado",
"titre": "Fracture de la tubérosité tibiale antérieure (adolescent)",
"os": "genou",
"fracture": "Fracture de la tubérosité tibiale",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture-avulsion déplacée de la tubérosité tibiale chez l'adolescent en fin de croissance (types Ogden II et III ; III = articulaire)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographie de profil, scanner si articulaire\n- Vis à spongieux de traction (± rondelle), parallèles au cartilage de croissance proche de sa fermeture"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Incision antérieure\n- Nettoyage du foyer (périoste interposé), contrôle articulaire si type III\n- Réduction, 2 ou 3 vis de traction d'avant en arrière\n- Suture du périoste et des ailerons\n- Surveiller le syndrome des loges (artère récurrente tibiale antérieure)"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Attelle 4 à 6 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Syndrome des loges\n- Genu recurvatum (épiphysiodèse antérieure)\n- Gêne des vis"
}
]
},
{
"id": "t-tibia-plaque-ouverte",
"titre": "Plaque du tibia à ciel ouvert",
"os": "jambe",
"fracture": "Fracture de la diaphyse tibiale",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture simple du tibia distal ou proximal avec trait articulaire ou extension métaphysaire nécessitant une réduction anatomique\n- Contre-indication à l'enclouage"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Respect des parties molles (attendre la fonte de l'œdème)\n- Plaque anatomique médiale ou antéro-latérale"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Incision évitant la crête tibiale (antéro-latérale pour une plaque latérale)\n- Dépériostage limité au foyer\n- Réduction anatomique, vis de traction\n- Plaque de neutralisation ou compression ; fermeture sans tension"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui partiel 6 à 8 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Nécrose cutanée, exposition de la plaque\n- Infection\n- Pseudarthrose"
}
]
},
{
"id": "t-jambe-ouverte",
"titre": "Fracture ouverte de jambe : parage et couverture",
"os": "jambe",
"fracture": "Fracture ouverte",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture ouverte du tibia de type II ou III de Gustilo\n- Perte de substance cutanée exposant l'os ou le matériel"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Antibiothérapie précoce (dans l'heure), prévention antitétanique\n- Plan conjoint orthopédiste-plasticien : stabilisation (fixateur ou clou) et couverture dans la semaine (« fix and flap »)\n- Choix du lambeau selon le siège : gastrocnémien (tiers proximal), soléaire (tiers moyen), lambeau libre ou perforant (tiers distal)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Parage : excision des tissus dévitalisés, lavage abondant à basse pression\n- Stabilisation (fixateur provisoire ou clou si contamination faible)\n- Pression négative en attendant la couverture\n- Couverture par lambeau musculaire ou fascio-cutané, greffe de peau"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Surveillance du lambeau, antibiothérapie adaptée"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Infection, ostéite\n- Nécrose du lambeau\n- Pseudarthrose\n- Amputation secondaire"
}
]
},
{
"id": "t-ecmes-tibia",
"titre": "Embrochage élastique du tibia (enfant)",
"os": "jambe",
"fracture": "Fracture de la diaphyse tibiale",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture diaphysaire instable du tibia de l'enfant, irréductible ou instable sous plâtre, fracture ouverte"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Deux broches élastiques (40 % du canal chacune)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Entrées métaphysaires proximales médiale et latérale, en arrière de la tubérosité tibiale et sous le cartilage de croissance\n- Broches pré-cintrées, réduction et passage du foyer\n- Contrôle de l'axe (tendance au valgus)\n- Extrémités coupées courtes"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Botte de protection quelques semaines ; ablation des broches à 4-6 mois"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Cal vicieux en valgus ou recurvatum\n- Irritation cutanée\n- Syndrome des loges"
}
]
},
{
"id": "t-malleole-laterale",
"titre": "Ostéosynthèse de la malléole latérale isolée",
"os": "cheville",
"fracture": "Fracture de la cheville",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture isolée de la malléole latérale déplacée ou instable (bâillement médial au test de stress ou en charge = lésion du deltoïde)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies en charge si possible, test de stress en rotation externe\n- Vis de traction + plaque de neutralisation latérale, plaque postérieure anti-glissement, ou plaque verrouillée (ostéoporose)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Incision latérale ou postéro-latérale ; nerf fibulaire superficiel repéré en haut de l'incision\n- Réduction de la longueur et de la rotation de la fibula (davier), vis de traction perpendiculaire au trait\n- Plaque latérale (tiers de tube) ou postérieure anti-glissement\n- Contrôle de la mortaise et de la syndesmose"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Botte ou attelle, appui protégé selon la stabilité"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Lésion du nerf fibulaire superficiel\n- Gêne de la plaque\n- Infection, désunion cutanée"
}
]
},
{
"id": "t-malleole-mediale",
"titre": "Ostéosynthèse de la malléole médiale isolée",
"os": "cheville",
"fracture": "Fracture de la cheville",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture isolée déplacée de la malléole médiale\n- Fracture verticale (mécanisme d'adduction) avec impaction du pilon médial"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies, scanner si trait vertical\n- 2 vis à spongieux, haubanage (petit fragment), plaque anti-glissement (trait vertical)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Incision médiale centrée sur la malléole ; veine et nerf saphènes protégés\n- Ablation du périoste interposé dans le trait, réduction de l'impaction du pilon médial si présente\n- 2 vis parallèles perpendiculaires au trait, ou haubanage\n- Trait vertical : vis horizontales et plaque de soutien"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Botte, appui protégé 6 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Pseudarthrose\n- Gêne des vis\n- Lésion du nerf saphène"
}
]
},
{
"id": "t-trimalleolaire",
"titre": "Ostéosynthèse trimalléolaire",
"os": "cheville",
"fracture": "Fracture de la cheville",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture des trois malléoles (latérale, médiale, postérieure), souvent fracture-luxation postérieure"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Réduction et contention en urgence\n- Scanner pour le fragment postérieur (taille, marche, incarcération)\n- Ordre habituel : malléole postérieure (voie postéro-latérale), latérale, puis médiale"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus ventral pour l'abord postérieur, puis retournement ou décubitus latéral/dorsal pour l'abord médial"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Voie postéro-latérale : fixation du fragment postérieur (plaque anti-glissement ou vis) puis de la fibula par la même incision\n- Voie médiale : malléole médiale\n- Test de la syndesmose ; souvent stable après fixation de la malléole postérieure\n- Contrôle de la congruence talo-crurale"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 6 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Complications cutanées\n- Arthrose\n- Mauvaise réduction de la syndesmose"
}
]
},
{
"id": "t-maisonneuve",
"titre": "Fracture de Maisonneuve",
"os": "cheville",
"fracture": "Fracture de la cheville",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture haute de la fibula (col) avec rupture de la syndesmose et du ligament deltoïde ou fracture de la malléole médiale : instabilité majeure de la mortaise"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies de la jambe entière\n- Pas d'ostéosynthèse de la fibula haute (nerf fibulaire commun) : réduction et fixation de la syndesmose"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Réduction de la longueur et de la rotation de la fibula distale dans l'incisure (davier, contrôle visuel par une petite voie antéro-latérale si besoin)\n- 2 vis de syndesmose ou boutons suturables\n- Malléole médiale fixée si fracturée ; deltoïde réparé selon les habitudes"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 6 à 8 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Mauvaise réduction de la syndesmose (arthrose)\n- Rupture des vis"
}
]
},
{
"id": "t-clou-fibula",
"titre": "Enclouage de la fibula (sujet âgé, peau fragile)",
"os": "cheville",
"fracture": "Fracture de la cheville",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture instable de la malléole latérale chez le sujet âgé, diabétique ou artéritique, à peau fragile"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Clou fibulaire verrouillé introduit par la pointe de la malléole"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Petite incision à la pointe de la malléole latérale\n- Réduction fermée ou percutanée, guide puis alésage du canal\n- Clou, verrouillage, ± vis de syndesmose à travers le clou\n- Malléole médiale percutanée si besoin"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui protégé selon la stabilité"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Perte de réduction (rotation)\n- Gêne de l'extrémité du clou\n- Infection limitée par le petit abord"
}
]
},
{
"id": "t-clou-ttc",
"titre": "Clou tibio-talo-calcanéen pour fracture de cheville du sujet âgé",
"os": "cheville",
"fracture": "Fracture de la cheville",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture instable de la cheville chez le sujet âgé fragile, neuropathique (diabète) ou à la peau précaire, ne pouvant respecter une décharge"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Clou rétrograde passant par le calcanéus, le talus et le tibia, sans préparation articulaire (fixation « transitoire » souvent laissée en place)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Réduction de la cheville (talus sous le tibia)\n- Incision plantaire sous le calcanéus, en dehors du pédicule plantaire latéral\n- Guide à travers calcanéus, talus et tibia sous scopie, alésage\n- Clou, verrouillage calcanéen et tibial"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Appui immédiat protégé"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Lésion du pédicule plantaire latéral\n- Fracture autour du clou\n- Infection"
}
]
},
{
"id": "t-fixateur-cheville",
"titre": "Fixateur externe pontant de cheville",
"os": "cheville",
"fracture": "Fracture du pilon tibial",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture du pilon ou fracture-luxation de cheville avec parties molles en souffrance : temps 1 de la stratégie en deux temps"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Fiches tibiales antéro-médiales hautes (loin des futures voies d'abord), broche ou fiche transcalcanéenne, ± fiche dans le 1er métatarsien"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Fiches tibiales à distance de la zone de fracture\n- Broche transfixiante du calcanéus d'avant-dedans en arrière-dehors (pédicule tibial postérieur protégé)\n- Traction pour réaligner (ligamentotaxis), montage triangulaire, pied à angle droit\n- Ostéosynthèse de la fibula possible dans le même temps"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Surélévation, soins de fiches ; scanner après le montage"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Infection sur fiches\n- Lésion du pédicule tibial postérieur\n- Perte de réduction"
}
]
},
{
"id": "t-luxation-cheville",
"titre": "Réduction d’une luxation de la cheville",
"os": "cheville",
"fracture": "Luxation de la cheville",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture-luxation de la cheville : réduction immédiate (souffrance cutanée, compression vasculo-nerveuse), avant même la radiographie si la peau blanchit"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Analgésie ou sédation\n- Contention postérieure ou plâtre, radiographies de contrôle"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, genou fléchi au bord du lit (détend le triceps sural)"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Traction dans l'axe en saisissant le talon, contre-traction sur la jambe\n- Manœuvre inverse du déplacement (le plus souvent : ramener le talus en avant et en dedans)\n- Contention bien moulée\n- Contrôle des pouls et de la sensibilité avant et après"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Surélévation, surveillance cutanée ; ostéosynthèse quand la peau le permet"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Nécrose cutanée\n- Lésion vasculo-nerveuse\n- Réduction instable (fixateur externe)"
}
]
},
{
"id": "t-tendons-fibulaires",
"titre": "Luxation des tendons fibulaires",
"os": "cheville",
"fracture": "Lésion tendineuse",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Luxation aiguë ou récidivante des tendons fibulaires (désinsertion du rétinaculum supérieur des fibulaires), souvent prise pour une entorse"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- IRM ou échographie dynamique\n- Réinsertion du rétinaculum (ancres), ± approfondissement de la gouttière rétro-malléolaire"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus latéral"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Incision rétro-malléolaire latérale ; nerf sural protégé\n- Exploration des tendons (fissure du court fibulaire à réparer)\n- Approfondissement de la gouttière si elle est plate ou convexe\n- Réinsertion du rétinaculum sur la fibula par ancres ou trans-osseux"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Botte 4 à 6 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Récidive\n- Lésion du nerf sural\n- Adhérences, douleurs"
}
]
},
{
"id": "t-talus-corps",
"titre": "Fracture du corps du talus",
"os": "pied",
"fracture": "Fracture du talus",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture déplacée du corps du talus (trait dans le dôme) : réduction anatomique"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner\n- Accès au dôme : ostéotomie de la malléole médiale (pré-percée), ou voie postérieure\n- Vis sans tête enfouies"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Voie antéro-médiale prolongée par une ostéotomie en chevron de la malléole médiale, pré-percée pour la refixation\n- Exposition du dôme, réduction des fragments, vis enfouies sous le cartilage\n- Refixation de la malléole (2 vis)"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 10 à 12 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Nécrose du talus\n- Arthrose talo-crurale et sous-talienne\n- Pseudarthrose de l'ostéotomie"
}
]
},
{
"id": "t-talus-processus",
"titre": "Fracture des processus latéral et postérieur du talus",
"os": "pied",
"fracture": "Fracture du talus",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture du processus latéral (« snowboarder's fracture ») ou du processus postérieur, déplacée, avec un fragment assez gros pour être fixé ; sinon excision"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner indispensable (souvent invisible sur les radiographies)\n- Vis de 2 à 3 mm ou excision"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus latéral (processus latéral) ou ventral (processus postérieur)"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Processus latéral : incision en regard du sinus du tarse, réduction, vis ; petits fragments excisés\n- Processus postérieur : voie postéro-médiale ou postéro-latérale, en protégeant le pédicule tibial postérieur et le long fléchisseur de l'hallux"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 6 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Arthrose sous-talienne\n- Pseudarthrose\n- Lésion du nerf sural ou du pédicule tibial postérieur"
}
]
},
{
"id": "t-luxation-subtalienne",
"titre": "Luxation sous-talienne et énucléation du talus",
"os": "pied",
"fracture": "Luxation du pied",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Luxation sous-talienne (médiale le plus souvent) ou énucléation totale du talus : réduction en urgence (souffrance cutanée)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies, scanner après réduction (fractures associées)\n- Réduction fermée sous anesthésie ; ouverte si incarcération (tibial postérieur dans les luxations latérales, rétinaculum)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Genou fléchi, traction sur le pied, accentuation de la déformation puis manœuvre inverse\n- Réduction ouverte si échec : libération de l'incarcération\n- Stabilisation par broches ou fixateur si instable ; énucléation : réimplantation du talus et fixation"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Botte 4 à 6 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Nécrose du talus (surtout énucléation)\n- Infection (luxations ouvertes)\n- Arthrose, raideur"
}
]
},
{
"id": "t-calc-etendue",
"titre": "Calcanéus par voie latérale étendue",
"os": "pied",
"fracture": "Fracture du calcanéus",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture thalamique complexe (Sanders III-IV) nécessitant une exposition complète de la paroi latérale\n- Fracture ancienne en cours de consolidation"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Attendre la fonte de l'œdème (plis cutanés, 7-14 jours)\n- Contre-indications relatives : tabac, diabète, artériopathie\n- Plaque latérale anatomique"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus latéral, appuis pubien et sacré, bassin bien vertical\n- Coussin sous l'aisselle du côté sain\n- Membre opéré libre dans un jersey stérile"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Incision en L : branche verticale entre fibula et tendon calcanéen, branche horizontale à la limite de la peau plantaire\n- Lambeau de pleine épaisseur levé au ras de l'os avec les tendons fibulaires et le nerf sural, tenu par broches (« no touch »)\n- Réduction : tubérosité (broche de Schanz), thalamus relevé, processus antérieur\n- Plaque latérale, vis vers le sustentaculum\n- Fermeture en deux plans sur drain"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 10 à 12 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Nécrose du lambeau à l'angle, infection\n- Lésion du nerf sural\n- Arthrose sous-talienne"
}
]
},
{
"id": "t-calc-percutane",
"titre": "Calcanéus par vissage percutané",
"os": "pied",
"fracture": "Fracture du calcanéus",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture extra-articulaire ou thalamique simple (Sanders II) réductible, patient à risque cutané"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner\n- Réduction par broche de Schanz dans la tubérosité, vis canulées"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus latéral, appuis pubien et sacré, bassin bien vertical\n- Coussin sous l'aisselle du côté sain\n- Membre opéré libre dans un jersey stérile"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Broche de Schanz dans la tubérosité : traction, correction du varus et de la hauteur\n- Relèvement percutané du thalamus par un poinçon via le sinus du tarse\n- Vis de la tubérosité vers le sustentaculum et vers le processus antérieur, sous scopie (profil, Broden, axiale)"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 8 à 10 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Réduction imparfaite\n- Lésion du nerf sural\n- Arthrose sous-talienne"
}
]
},
{
"id": "t-tuberosite-calc",
"titre": "Avulsion de la tubérosité calcanéenne",
"os": "pied",
"fracture": "Fracture du calcanéus",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture-avulsion « en bec » de la tubérosité (insertion du tendon calcanéen) : urgence cutanée (la peau postérieure est mise en tension par le fragment)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographie de profil\n- Réduction et fixation en urgence par vis de traction (± rondelle) ou haubanage"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus ventral sur billots (thorax et bassin), abdomen libre\n- Appuis protégés (yeux, coudes, genoux)\n- Amplificateur de brillance de profil et de face"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Pied en équin pour détendre le tendon calcanéen\n- Réduction percutanée ou par petite incision, broches\n- Vis de traction de la tubérosité vers la plante\n- Contrôle de la peau postérieure en fin d'intervention"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Botte en équin 6 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Nécrose cutanée postérieure\n- Démontage (os ostéoporotique)\n- Faiblesse du triceps"
}
]
},
{
"id": "t-arthrodese-subtalienne",
"titre": "Arthrodèse sous-talienne primaire",
"os": "pied",
"fracture": "Fracture du calcanéus",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture thalamique très comminutive (Sanders IV) non reconstructible, dans le même temps que la reconstruction de la forme du calcanéus"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner\n- Voie du sinus du tarse ou latérale\n- Vis de gros diamètre du calcanéus vers le talus"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus latéral, appuis pubien et sacré, bassin bien vertical\n- Coussin sous l'aisselle du côté sain\n- Membre opéré libre dans un jersey stérile"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Restaurer d'abord la hauteur, la longueur et l'axe du calcanéus (angle de Böhler, varus/valgus)\n- Avivement complet des surfaces sous-taliennes postérieures\n- Greffe (os local ou spongieux)\n- 2 vis du calcanéus au talus, sous scopie\n- Plaque de rappel si besoin"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 8 à 12 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Pseudarthrose\n- Cal vicieux en varus\n- Infection\n- Conflit fibulaire"
}
]
},
{
"id": "t-naviculaire",
"titre": "Fracture du naviculaire",
"os": "pied",
"fracture": "Fracture du médio-pied",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture déplacée du corps du naviculaire (marche articulaire talo-naviculaire), fracture de la tubérosité déplacée (tibial postérieur)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner\n- Vis, mini-plaques, ± fixateur pontant ou greffe si comminution"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Voie dorso-médiale entre tibial antérieur et long extenseur de l'hallux\n- Réduction des fragments en préservant leurs attaches capsulaires\n- Vis de traction et plaque pontante talus-cunéiformes si comminution\n- Tubérosité : réinsertion du tibial postérieur"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 8 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Nécrose\n- Arthrose talo-naviculaire\n- Effondrement de l'arche médiale"
}
]
},
{
"id": "t-cuboide",
"titre": "Fracture du cuboïde (« casse-noix »)",
"os": "pied",
"fracture": "Fracture du médio-pied",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture par compression du cuboïde avec raccourcissement de la colonne latérale du pied"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner\n- Restauration de la longueur de la colonne latérale : distraction, greffe, plaque"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Voie latérale sur le cuboïde ; nerf sural et tendons fibulaires protégés\n- Distraction de la colonne latérale (distracteur ou fixateur entre calcanéus et 4e-5e métatarsiens)\n- Relèvement des surfaces articulaires, greffe\n- Plaque de pontage"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 6 à 8 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Pied plat et abductus (colonne latérale courte)\n- Arthrose calcanéo-cuboïdienne"
}
]
},
{
"id": "t-chopart",
"titre": "Lésion de Chopart",
"os": "pied",
"fracture": "Fracture du médio-pied",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Luxation ou fracture-luxation de l'articulation transverse du tarse (talo-naviculaire et calcanéo-cuboïdienne), souvent méconnue"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner\n- Réduction et stabilisation : broches, vis, plaques pontantes ou fixateur externe"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Réduction fermée ou par voies dorso-médiale et latérale\n- Fixation de la colonne médiale (talo-naviculaire) puis latérale (calcanéo-cuboïdienne), en rétablissant leur longueur\n- Plaques pontantes ou broches temporaires"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 8 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Arthrose\n- Déformation du pied\n- Raideur"
}
]
},
{
"id": "t-lisfranc-arthrodese",
"titre": "Arthrodèse primaire de Lisfranc",
"os": "pied",
"fracture": "Lésion de Lisfranc",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Lésion de Lisfranc purement ligamentaire (meilleurs résultats que l'ostéosynthèse dans plusieurs études)\n- Lésion très comminutive des bases métatarsiennes"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Scanner\n- Arthrodèse des 1re, 2e (± 3e) cunéo-métatarsiennes ; rayons latéraux seulement brochés"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Voie dorsale entre long et court extenseurs de l'hallux\n- Avivement du cartilage des articulations cunéo-métatarsiennes médiales\n- Réduction (base de M2 dans sa mortaise)\n- Vis de compression croisées ou plaques dorsales, vis de Lisfranc\n- Broches pour les 4e et 5e rayons"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge 6 à 8 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Pseudarthrose\n- Métatarsalgie de transfert\n- Lésion de l'artère dorsale du pied"
}
]
},
{
"id": "t-metatarsiens",
"titre": "Fractures des métatarsiens",
"os": "pied",
"fracture": "Fracture des métatarsiens",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture déplacée dans le plan sagittal (tête ascensionnée ou abaissée : métatarsalgies)\n- Fractures multiples, fracture du 1er métatarsien déplacée"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies en charge si possible\n- Broches centromédullaires rétrogrades ou plaques dorsales (1er rayon, fractures multiples)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Broche : introduite à la base de la phalange (pied en flexion dorsale), rétrograde dans le métatarsien jusqu'à sa base\n- Plaque : voie dorsale dans l'espace intermétatarsien, entre les tendons extenseurs\n- Rétablir la longueur et la hauteur de la tête"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Chaussure de décharge de l'avant-pied 6 semaines ; ablation des broches à 4-6 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Métatarsalgies de transfert\n- Cal vicieux\n- Infection sur broche"
}
]
},
{
"id": "t-hallux-orteils",
"titre": "Fractures et luxations de l’hallux et des orteils",
"os": "pied",
"fracture": "Fracture des phalanges et luxations",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Fracture articulaire déplacée de la phalange proximale de l'hallux\n- Luxation métatarso-phalangienne irréductible (incarcération des sésamoïdes ou de la plaque plantaire)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Radiographies\n- Broches, vis, mini-plaques ; réduction ouverte des luxations irréductibles"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Hallux : voie médiale, réduction articulaire, vis ou mini-plaque\n- Luxation métatarso-phalangienne irréductible : voie dorsale, libération de la plaque plantaire incarcérée, réduction, broche temporaire\n- Orteils latéraux : réduction et syndactylie le plus souvent"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Chaussure de décharge 4 à 6 semaines"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Raideur de l'hallux, arthrose\n- Récidive de la luxation"
}
]
},
{
"id": "t-loges-pied",
"titre": "Syndrome des loges du pied",
"os": "pied",
"fracture": "Syndrome des loges",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Syndrome des loges du pied (écrasement, fracture du calcanéus ou de Lisfranc) : douleur, tension, pression intra-compartimentale élevée"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Ouvrir les 9 loges du pied\n- Mesure des pressions si doute"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Deux incisions dorsales (sur les 2e et 4e métatarsiens) : loges interosseuses et adductrice\n- Une incision médiale le long de l'arche : loges médiale, superficielle, latérale et calcanéenne (pédicule plantaire médial protégé)\n- Incisions laissées ouvertes ; stabilisation des fractures associées"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Fermeture différée ou greffe de peau"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Griffe des orteils, douleurs chroniques (séquelles d'ischémie)\n- Infection"
}
]
},
{
"id": "t-amputation",
"titre": "Amputation traumatique (trans-tibiale et pied)",
"os": "jambe",
"fracture": "Amputation",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Membre non viable ou non reconstructible (écrasement majeur, ischémie dépassée, infection incontrôlable)\n- Décision collégiale ; scores (MESS) seulement indicatifs"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Niveau le plus distal permettant un moignon solide et appareillable : trans-tibiale (idéalement 12-15 cm sous l'interligne), Chopart ou Lisfranc pour le pied\n- Souvent en deux temps (parage, puis fermeture)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "# Trans-tibiale\n- Lambeau postérieur long (gastrocnémien-soléaire), section du tibia biseautée en avant, fibula 1 à 2 cm plus courte\n- Nerfs tirés et sectionnés haut (névromes), ligature séparée des vaisseaux\n- Myodèse ou myoplastie, fermeture sans tension\n# Pied\n- Lisfranc ou Chopart avec rééquilibrage tendineux (réinsertion du tibial antérieur, allongement du tendon calcanéen pour éviter l'équin)"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Pansement compressif, prévention du flessum du genou, appareillage précoce"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Infection, nécrose du lambeau\n- Névrome, douleur du membre fantôme\n- Équin (amputations du pied)"
}
]
},
{
"id": "t-infection-materiel",
"titre": "Infection sur matériel d’ostéosynthèse",
"os": "general",
"fracture": "Infection et pseudarthrose",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Infection du site opératoire avec matériel en place : précoce (moins de 3 semaines, matériel conservé si stable), retardée ou tardive (biofilm : ablation ou changement du matériel)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Bilan : CRP, imagerie, ponction ; antibiothérapie seulement après les prélèvements\n- Stratégie : lavage-débridement avec conservation du matériel, ou ablation, ou changement (en un ou deux temps)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Excision de la cicatrice et des tissus infectés, 5 prélèvements bactériologiques profonds (instruments différents)\n- Lavage abondant\n- Matériel stable et infection précoce : conservation ; sinon ablation, curetage du canal, stabilisation par fixateur ou nouveau matériel\n- Ciment ou billes aux antibiotiques, couverture par lambeau si besoin"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Antibiothérapie adaptée prolongée (souvent 6 à 12 semaines), avis de réunion pluridisciplinaire"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Récidive, ostéite chronique\n- Pseudarthrose\n- Amputation dans les cas extrêmes"
}
]
},
{
"id": "t-pseudarthrose-cal",
"titre": "Pseudarthrose et cal vicieux",
"os": "general",
"fracture": "Infection et pseudarthrose",
"sections": [
{
"titre": "1. INDICATIONS",
"texte": "- Pseudarthrose (absence de consolidation à 6-9 mois) : hypertrophique (défaut de stabilité), atrophique (défaut biologique), infectée\n- Cal vicieux symptomatique (axe, rotation, longueur)"
},
{
"titre": "2. PLANIFICATION PRÉOPÉRATOIRE",
"texte": "- Bilan infectieux systématique, scanner\n- Pseudarthrose hypertrophique : stabiliser (changement de clou alésé, plaque de compression) ; atrophique : greffe (crête iliaque, technique de Masquelet si perte de substance)\n- Cal vicieux : ostéotomie planifiée (calques, scanner de rotation)"
},
{
"titre": "3. INSTALLATION AU BLOC",
"texte": "- Décubitus dorsal, billot sous la fesse si besoin\n- Garrot pneumatique à la racine du membre si utile\n- Amplificateur de brillance du côté opposé"
},
{
"titre": "4. CHAMPAGE",
"texte": "- Badigeon antiseptique en deux temps (détersion puis antisepsie alcoolique), du garrot jusqu'aux extrémités\n- Jersey stérile sur l'extrémité, champs adhésifs\n- Housse stérile de l'amplificateur de brillance\n- Antibioprophylaxie (céfazoline) dans l'heure qui précède l'incision"
},
{
"titre": "5. TEMPS OPÉRATOIRES DÉTAILLÉS",
"texte": "- Ablation du matériel, prélèvements\n- Avivement des berges jusqu'à l'os qui saigne, recanalisation du canal\n- Stabilisation rigide adaptée\n- Greffe spongieuse autologue (crête iliaque) ou membrane induite\n- Cal vicieux : ostéotomie, correction, ostéosynthèse"
},
{
"titre": "6. SUITES OPÉRATOIRES",
"texte": "- Décharge selon le montage, suivi radiologique"
},
{
"titre": "7. COMPLICATIONS À SURVEILLER",
"texte": "- Échec de consolidation\n- Infection\n- Douleurs du site de prélèvement de la greffe"
}
]
}
];
FICHES_INTEGREES.push(...FICHES_TRAUMA);
