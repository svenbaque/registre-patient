# Fiches de traumatologie — membre supérieur. Chaque champ : puces séparées par « | » ; « # » = sous-titre.
from base import F, MS_TABLE, MS_PLAGE, MS_DECUBITUS

F('t-clav-plaque', 'Ostéosynthèse de la clavicule par plaque', 'clavicule', 'Fracture de la diaphyse claviculaire',
  "Fracture déplacée de plus d'une largeur d'os ou raccourcie de plus de 2 cm | Comminution, fragment intermédiaire vertical (« papillon ») | Menace cutanée, fracture ouverte, lésion vasculo-nerveuse | Épaule flottante, polytraumatisé, patient actif qui veut une reprise rapide",
  "Radiographies face et incidence céphalique à 30° | Mesurer le raccourcissement par rapport au côté sain | Plaque pré-moulée supérieure ou antéro-inférieure ; vis de traction si trait oblique",
  MS_PLAGE, None,
  "Incision le long du bord inférieur de la clavicule (la cicatrice ne repose pas sur la plaque) | Repérer et protéger les nerfs supra-claviculaires (sinon hypoesthésie sous-claviculaire) | Ouverture du fascia clavi-pectoral en un plan, refermé à la fin sur la plaque | Réduction au davier, vis de traction inter-fragmentaire si possible | Plaque : au moins 3 vis bicorticales (6 corticales) de part et d'autre | Forer en protégeant le dessous de l'os (veine et artère sub-clavières, plèvre) : butée sur la mèche, écarteur sous l'os | Contrôle scopique, fermeture en deux plans",
  "Écharpe de confort 2 à 3 semaines, mobilisation pendulaire immédiate | Pas de port de charge ni de sport de contact avant la consolidation (8 à 12 semaines) | Radiographie à 6 semaines",
  "Lésion vasculaire ou pleurale au forage (rare mais grave) | Hypoesthésie sous-claviculaire | Gêne liée au relief de la plaque (ablation fréquente) | Pseudarthrose, rupture de plaque, infection")

F('t-clav-laterale', 'Ostéosynthèse de la clavicule latérale', 'clavicule', 'Fracture de l’extrémité latérale de la clavicule',
  "Fracture latérale avec rupture des ligaments coraco-claviculaires (Neer II, fragment médial ascensionné) | Déplacement important chez le patient actif",
  "Radiographies face, Zanca et profil axillaire ; scanner si trait articulaire | Choix : plaque latérale verrouillée, plaque crochet, ou fixation coraco-claviculaire (bouton) associée",
  MS_PLAGE, None,
  "Incision en regard de la clavicule latérale, levée du plan deltoïdo-trapézien en un seul feuillet | Réduction du fragment médial abaissé, broches temporaires | Plaque latérale verrouillée (plusieurs vis dans le petit fragment) ; si fragment trop petit, plaque crochet sous l'acromion | Option : bouton coraco-claviculaire pour neutraliser la traction | Réparation soigneuse du plan deltoïdo-trapézien",
  "Écharpe 3 à 4 semaines, pas d'élévation au-delà de 90° tant qu'une plaque crochet est en place | Ablation de la plaque crochet vers 3 mois (conflit sous-acromial)",
  "Conflit sous-acromial et érosion de l'acromion (plaque crochet) | Démontage dans un fragment ostéoporotique | Pseudarthrose | Gêne cutanée")

F('t-ac-stabilisation', 'Stabilisation acromio-claviculaire', 'clavicule', 'Disjonction acromio-claviculaire',
  "Disjonction de stade IV et V (Rockwood), stade III chez le travailleur de force ou le sportif après échec fonctionnel | Prise en charge précoce (moins de 3 semaines) pour une réparation sans greffe",
  "Radiographies de face comparatives, incidence de Zanca, profil axillaire (stade IV) | Technique : double bouton coraco-claviculaire (à ciel ouvert ou arthroscopique), ± cerclage acromio-claviculaire ; greffe tendineuse si lésion chronique",
  MS_PLAGE, None,
  "Abord vertical ou sabre en regard de la coracoïde et de la clavicule latérale | Repérage de la base de la coracoïde, passage du dispositif sous elle sous contrôle de la vue ou de l'arthroscope | Tunnel claviculaire à l'aplomb des ligaments conoïde et trapézoïde | Réduction en abaissant la clavicule (et en remontant le bras), serrage du bouton | Réparation du fascia deltoïdo-trapézien",
  "Écharpe 4 à 6 semaines, pas de port de charge 3 mois", 
  "Perte de réduction, fracture de la coracoïde ou de la clavicule au niveau des tunnels | Irritation du bouton | Arthrose acromio-claviculaire")

F('t-hum-prox-plaque', 'Plaque verrouillée de l’humérus proximal', 'epaule', 'Fracture de l’extrémité proximale de l’humérus',
  "Fracture déplacée à 3 ou 4 fragments chez le sujet jeune ou au bon capital osseux | Fracture du tubercule majeur déplacée de plus de 5 mm | Fracture-luxation réductible avec tête vascularisée (charnière médiale conservée)",
  "Radiographies face, profil de Lamy, profil axillaire ; scanner 3D | Évaluer la charnière médiale (calcar) et la vascularisation (critères de Hertel) | Plaque pré-moulée verrouillée, fils de traction pour la coiffe, ± greffe ou vis calcar",
  MS_DECUBITUS, None,
  "Voie delto-pectorale ; veine céphalique en dehors avec le deltoïde | Fils non résorbables dans les tendons du sous-scapulaire, du supra- et de l'infra-épineux, pour manipuler et fixer les tubercules | Réduction de la tête en valgus anatomique, rétablir le soutien médial | Plaque 5 à 8 mm sous le sommet du tubercule majeur, en arrière du sillon bicipital | Vis céphaliques verrouillées sans perforation (contrôle scopique en rotation), vis calcar | Fils de coiffe noués sur la plaque",
  "Coude au corps 3 à 4 semaines, mouvements pendulaires précoces, puis rééducation passive puis active | Radiographies à 2, 6 et 12 semaines",
  "Perforation de vis dans l'articulation, secondaire au tassement | Nécrose de la tête | Perte de réduction en varus | Raideur, conflit sous-acromial | Lésion du nerf axillaire")

F('t-hum-prox-clou', 'Enclouage de l’humérus proximal', 'epaule', 'Fracture de l’extrémité proximale de l’humérus',
  "Fracture à 2 parties du col chirurgical, fracture à 3 parties à extension diaphysaire | Peau ou terrain qui font préférer un abord limité",
  "Radiographies et scanner | Clou droit (entrée au sommet de la tête, à travers la partie musculaire du supra-épineux) | Vérifier que le diamètre du canal accepte le clou",
  MS_DECUBITUS, None,
  "Incision antéro-latérale courte au bord de l'acromion, dissociation du deltoïde | Incision du supra-épineux dans le sens des fibres, à sa partie charnue | Point d'entrée au sommet de la tête, dans l'axe de la diaphyse | Réduction (manœuvre externe, joystick), passage du clou sous scopie, enfoui sous l'os sous-chondral | Verrouillage proximal par le viseur, distal antéro-postérieur à main levée (attention au nerf radial et au nerf axillaire) | Suture de la coiffe",
  "Mobilisation passive précoce", 
  "Lésion de la coiffe et douleurs au point d'entrée | Clou proéminent (conflit) | Perte de réduction | Lésion du nerf axillaire par une vis proximale")

F('t-pti-fracture', 'Prothèse inversée d’épaule pour fracture', 'epaule', 'Fracture de l’extrémité proximale de l’humérus',
  "Fracture à 4 fragments ou fracture-luxation non reconstructible chez le sujet âgé (plus de 70 ans) | Coiffe dégénérative, os ostéoporotique",
  "Scanner de l'épaule et de la glène | Planification de la hauteur humérale (repère : bord supérieur du grand pectoral) | Tige cimentée ou à fixation des tubercules",
  MS_DECUBITUS, None,
  "Voie delto-pectorale (ou supéro-latérale) | Repérage et mise sur fils des tubercules | Ablation de la tête, préparation de la glène, mise en place de la glénosphère légèrement basse et inclinée vers le bas | Préparation de la diaphyse, essai, réglage de la hauteur et de la version (environ 20° de rétroversion) | Implant définitif, réduction | Réinsertion des tubercules (cerclage autour de la tige) : améliore la rotation et la stabilité",
  "Écharpe 3 à 4 semaines, rééducation passive puis active ; pas de rotation externe forcée avant la consolidation des tubercules",
  "Luxation, instabilité | Encoche scapulaire | Fracture de l'acromion | Infection | Lésion du nerf axillaire")

F('t-hum-diaph-plaque', 'Plaque de la diaphyse humérale', 'humerus', 'Fracture de la diaphyse humérale',
  "Échec ou impossibilité du traitement fonctionnel (attelle de Sarmiento) | Fracture ouverte, polytraumatisé, coude flottant, lésion vasculaire | Paralysie radiale secondaire après manipulation",
  "Radiographies de face et profil de tout l'humérus | Voie antéro-latérale (deux tiers proximaux) ou postérieure (tiers distal) | Plaque large 4,5 mm (ou 3,5 mm chez le petit), 3 vis de chaque côté au minimum",
  "Décubitus dorsal bras sur table à main (voie antéro-latérale) ou décubitus latéral/ventral bras sur un appui (voie postérieure), garrot stérile possible", None,
  "# Voie antéro-latérale | Entre biceps et brachial, puis dissociation du brachial (moitié latérale innervée par le nerf radial) | Nerf radial repéré en distal, entre brachial et brachio-radial | # Voie postérieure | Entre les chefs latéral et long du triceps ; nerf radial et artère brachiale profonde croisent le champ au milieu du bras, repérés et protégés sur lacs | # Fixation | Réduction anatomique, vis de traction puis plaque de neutralisation (ou compression) | Noter dans le compte rendu la position du nerf par rapport à la plaque",
  "Mobilisation immédiate de l'épaule et du coude", 
  "Paralysie radiale (iatrogène, souvent régressive) | Pseudarthrose | Infection")

F('t-hum-diaph-clou', 'Enclouage de la diaphyse humérale', 'humerus', 'Fracture de la diaphyse humérale',
  "Fracture du tiers moyen chez le polytraumatisé, fracture pathologique, os ostéoporotique | Peau en mauvais état en regard de la voie d'abord",
  "Clou antérograde (point d'entrée au sommet de la tête) ; vérifier la longueur et le diamètre du canal",
  MS_DECUBITUS, None,
  "Point d'entrée comme pour l'humérus proximal (incision du supra-épineux dans le sens des fibres) | Réduction fermée sous scopie, passage du guide puis du clou sans forcer (risque d'éclatement et de lésion du nerf radial au foyer) | Verrouillage proximal par le viseur, distal antéro-postérieur par une mini-incision (protéger les structures au contact de l'os)",
  "Mobilisation précoce", 
  "Douleurs d'épaule, raideur | Lésion du nerf radial au foyer | Pseudarthrose (plus fréquente qu'avec la plaque) | Lésion de l'artère brachiale ou du nerf musculo-cutané au verrouillage distal")

F('t-hum-distal', 'Ostéosynthèse de l’humérus distal (double plaque)', 'coude', 'Fracture de l’humérus distal',
  "Fracture articulaire déplacée (sus- et inter-condylienne) chez le patient autonome | Fracture extra-articulaire basse instable",
  "Radiographies et scanner 3D | Deux plaques pré-moulées (médiale et postéro-latérale, ou médiale et latérale parallèles) | Voie postérieure : ostéotomie de l'olécrane, voie paratricipitale ou relèvement du triceps selon la fracture",
  "Décubitus latéral ou ventral, bras sur un appui, coude fléchi à 90°, garrot stérile", None,
  "Incision postérieure, contournant l'olécrane | Repérage et neurolyse du nerf ulnaire, protégé sur lacs (transposition antérieure souvent) | Ostéotomie de l'olécrane en chevron (pré-percée pour la vis ou le haubanage final) pour voir la surface articulaire | Reconstruction du bloc articulaire (broches, vis), puis fixation aux colonnes | Plaques sur les deux colonnes, vis longues dans le fragment distal, compression au foyer | Fixation de l'ostéotomie (vis + hauban ou plaque)",
  "Mobilisation active aidée précoce (jour 2-3), attelle de repos | Rééducation soigneuse de la flexion-extension",
  "Raideur du coude | Névrite ulnaire | Pseudarthrose de l'ostéotomie, gêne du matériel | Ossifications hétérotopiques | Infection")

F('t-olecrane', 'Ostéosynthèse de l’olécrane (haubanage ou plaque)', 'coude', 'Fracture de l’olécrane',
  "Fracture déplacée (perte de l'extension active) | Haubanage : fracture transversale simple | Plaque : fracture comminutive, oblique ou dépassant l'apophyse coronoïde",
  "Radiographies face et profil strict du coude | Haubanage : 2 broches parallèles + cerclage en 8 ; ou plaque pré-moulée postérieure",
  "Décubitus latéral ou dorsal bras sur le thorax, garrot", None,
  "Incision postérieure longitudinale, en dehors de la pointe de l'olécrane | Nettoyage du foyer, réduction au davier pointu (trou dans l'ulna) | # Haubanage | 2 broches parallèles, si possible bicorticales dans la corticale antérieure de l'ulna | Cerclage en 8 passé sous le triceps et dans un tunnel transversal distal, serré des deux côtés | Broches recourbées et enfouies sous le triceps | # Plaque | Plaque postérieure, vis longue proximale « de rappel », compression au foyer",
  "Mobilisation active immédiate (le haubanage transforme la traction en compression)", 
  "Migration des broches, gêne cutanée (ablation fréquente) | Perte de réduction | Névrite ulnaire | Raideur")

F('t-tete-radiale', 'Ostéosynthèse de la tête radiale', 'coude', 'Fracture de la tête radiale',
  "Fracture déplacée à 2 ou 3 fragments (Mason II-III) avec bloc mécanique de la prono-supination | Fragment reconstructible",
  "Scanner | Vis enfouies (sans tête) dans la tête ; plaque dans la zone de sécurité si le col est atteint",
  "Décubitus dorsal, bras sur table à main, garrot", None,
  "Voie de Kocher (entre anconé et extenseur ulnaire du carpe) ou de Kaplan | Avant-bras en pronation pour éloigner le nerf interosseux postérieur | Respect du ligament collatéral latéral ulnaire | Réduction des fragments, vis enfouies sous le cartilage | Plaque dans la zone de sécurité (arc non articulaire de 90°, repéré en pronation-supination) | Testing de la stabilité et de la prono-supination",
  "Mobilisation immédiate", 
  "Lésion du nerf interosseux postérieur | Raideur en prono-supination | Nécrose, pseudarthrose | Instabilité postéro-latérale")

F('t-pth-radiale', 'Prothèse de tête radiale', 'coude', 'Fracture de la tête radiale',
  "Fracture non reconstructible (plus de 3 fragments, comminution) | Fracture associée à une instabilité du coude (triade terrible, Essex-Lopresti)",
  "Scanner ; gabarit sur le côté sain | Ne jamais réséquer la tête radiale sans la remplacer si le coude ou l'avant-bras est instable",
  "Décubitus dorsal, bras sur table à main, garrot", None,
  "Voie de Kocher, avant-bras en pronation | Ablation de tous les fragments (reconstituer la tête sur la table pour choisir la taille) | Section du col à la scie, préparation du canal | Implant de taille correcte : bord supérieur au niveau de la petite cavité sigmoïde (ne pas « sur-remplir » : usure capitulaire) | Réparation du ligament collatéral latéral",
  "Mobilisation précoce", 
  "Implant trop long (raideur, usure du capitulum) | Descellement | Instabilité | Lésion du nerf interosseux postérieur")

F('t-triade', 'Triade terrible du coude', 'coude', 'Luxation du coude',
  "Luxation du coude avec fracture de la tête radiale et de l'apophyse coronoïde : toujours chirurgicale (très instable)",
  "Scanner après réduction | Prévoir prothèse de tête radiale, ancres ou fils trans-osseux, fixateur articulé si instabilité résiduelle",
  "Décubitus dorsal, bras sur table à main, garrot", None,
  "Séquence de dedans en dehors (en profondeur) : coronoïde, tête radiale, ligament latéral, puis ligament médial si besoin | Coronoïde fixée par fils trans-osseux ou vis par la voie latérale (à travers le défect de la tête) | Ostéosynthèse ou prothèse de tête radiale | Réinsertion du complexe ligamentaire latéral sur l'épicondyle (ancres, tunnels) | Testing de la stabilité en extension ; si instable : ligament médial, puis fixateur articulé",
  "Mobilisation précoce dans un arc protégé, avant-bras en pronation (stabilise le latéral réparé)", 
  "Instabilité récidivante | Raideur, ossifications hétérotopiques | Arthrose | Névrite ulnaire")

F('t-supracondylienne', 'Embrochage d’une fracture supracondylienne (enfant)', 'coude', 'Fracture supracondylienne de l’enfant',
  "Fracture déplacée (stades III et IV de Lagrange-Rigault) | Urgence : vérifier pouls et nerfs (médian, interosseux antérieur, radial, ulnaire) avant tout geste",
  "Radiographies de face et profil | Réduction par manœuvres externes, embrochage latéral (2 ou 3 broches divergentes) ou en croix (broche médiale : risque ulnaire)",
  "Décubitus dorsal, bras sur l'amplificateur de brillance, pas de garrot", None,
  "Réduction : traction dans l'axe, correction de la translation et de la rotation, puis flexion progressive en poussant l'olécrane, avant-bras en pronation | Contrôle scopique face (angle de Baumann) et profil (continuité des corticales, ligne humérale antérieure) | Broches latérales divergentes, croisant le trait loin l'une de l'autre, prenant la corticale opposée | Broche médiale éventuelle par une petite incision, coude moins fléchi, nerf ulnaire repoussé | Broches recourbées, plâtre ou attelle à 90°",
  "Surveillance vasculo-nerveuse et du syndrome des loges | Ablation des broches à 3-4 semaines", 
  "Ischémie (artère brachiale), syndrome de Volkmann | Lésion du nerf ulnaire (broche médiale) | Cubitus varus (défaut de réduction en rotation) | Infection sur broche")

F('t-avb-plaques', 'Plaques des deux os de l’avant-bras', 'avant-bras', 'Fracture des deux os de l’avant-bras',
  "Toute fracture déplacée des deux os chez l'adulte (l'avant-bras est une « articulation » : réduction anatomique)",
  "Radiographies avec coude et poignet | Plaques 3,5 mm à compression, 6 corticales de chaque côté | Radius : voie de Henry (antérieure) ou de Thompson (postérieure) ; ulna : voie sous-cutanée",
  "Décubitus dorsal, bras sur table à main, garrot", None,
  "Fixer en premier l'os le moins comminutif | Ulna : incision sur la crête, entre l'extenseur et le fléchisseur ulnaires du carpe | Radius par Henry : entre brachio-radial et fléchisseur radial du carpe ; repérer le rameau superficiel du nerf radial et l'artère radiale ; supinateur détaché en supination pour protéger le nerf interosseux postérieur | Réduction anatomique, rétablir la courbure radiale | Plaques de compression | Contrôle de la prono-supination et de la radio-ulnaire distale",
  "Mobilisation précoce sans attelle", 
  "Syndrome des loges | Synostose radio-ulnaire | Lésion du nerf interosseux postérieur | Pseudarthrose | Fracture itérative après ablation (attendre 18 mois)")

F('t-monteggia-galeazzi', 'Fractures de Monteggia et de Galeazzi', 'avant-bras', 'Fracture-luxation de l’avant-bras',
  "Monteggia : fracture de l'ulna + luxation de la tête radiale | Galeazzi : fracture du radius + luxation radio-ulnaire distale",
  "Radiographies du coude et du poignet sur chaque bilan d'avant-bras | Plaque de l'os fracturé, puis contrôle de l'articulation luxée",
  "Décubitus dorsal, bras sur table à main, garrot", None,
  "# Monteggia | Ostéosynthèse anatomique de l'ulna (longueur et courbure) : la tête radiale se réduit le plus souvent | Si elle ne se réduit pas : interposition (ligament annulaire) à lever par abord latéral | # Galeazzi | Plaque du radius par voie de Henry | Test de la radio-ulnaire distale : si instable en supination, embrochage radio-ulnaire ou réinsertion du complexe triangulaire",
  "Mobilisation précoce ; si broche radio-ulnaire : attelle en supination 4 à 6 semaines", 
  "Luxation persistante méconnue | Raideur en prono-supination | Lésion du nerf interosseux postérieur (Monteggia)")

F('t-ecmes', 'Embrochage centromédullaire élastique (avant-bras de l’enfant)', 'avant-bras', 'Fracture des deux os de l’avant-bras',
  "Fracture diaphysaire instable ou irréductible chez l'enfant", 
  "Broches élastiques de diamètre égal à environ 40 % du canal", 
  "Décubitus dorsal, bras sur table à main, amplificateur de brillance", None,
  "Radius : entrée métaphysaire distale latérale (ou dorsale près du tubercule de Lister), en protégeant le rameau superficiel du nerf radial | Ulna : entrée proximale à l'olécrane ou distale | Broches pré-cintrées, passage du foyer sous scopie par rotation de la broche | Rétablir la courbure radiale | Extrémités coupées courtes, enfouies",
  "Attelle quelques semaines | Ablation des broches à 4-6 mois", 
  "Rupture du long extenseur du pouce, irritation cutanée | Refracture | Lésion du rameau superficiel du nerf radial")

F('t-radius-plaque', 'Plaque antérieure verrouillée du radius distal', 'poignet', 'Fracture de l’extrémité distale du radius',
  "Fracture instable après réduction (comminution dorsale, bascule > 20°, raccourcissement > 3 mm, marche articulaire > 2 mm) | Fracture à bascule antérieure (Goyrand-Smith), marginale antérieure",
  "Radiographies face et profil, scanner si articulaire | Plaque palmaire verrouillée pré-moulée, sous la ligne de partage (watershed line)",
  MS_TABLE, None,
  "Voie de Henry modifiée, par la gaine du fléchisseur radial du carpe | Fléchisseurs et nerf médian en dedans, artère radiale en dehors | Incision en L du carré pronateur | Réduction (traction, broches de réduction), ± libération du brachio-radial pour le fragment styloïdien | Plaque fixée d'abord par une vis dans le trou oblong, réglage de la hauteur | Vis distales verrouillées sous-chondrales, sans dépasser la corticale dorsale (risque pour les extenseurs) | Contrôle scopique : profil incliné de 20° pour la surface articulaire, incidence tangentielle dorsale",
  "Mobilisation des doigts immédiate, attelle de confort 2 à 3 semaines | Rééducation du poignet", 
  "Rupture du long extenseur du pouce (vis trop longues) ou des fléchisseurs (plaque trop distale) | Syndrome du canal carpien | Syndrome douloureux régional complexe | Perte de réduction")

F('t-radius-broches', 'Embrochage du radius distal (Kapandji)', 'poignet', 'Fracture de l’extrémité distale du radius',
  "Fracture extra-articulaire à bascule postérieure chez l'adulte jeune ou l'enfant, réductible", 
  "Broches de 1,6 à 2 mm, deux ou trois intra-focales",
  MS_TABLE, None,
  "Mini-incisions ou percutané, protection du rameau superficiel du nerf radial et des tendons extenseurs | Broches introduites dans le trait de fracture, utilisées comme leviers pour corriger la bascule, puis enfoncées dans la corticale opposée | Broche styloïdienne éventuelle | Broches recourbées sous la peau ou laissées extériorisées",
  "Attelle 4 à 6 semaines, ablation des broches à 6 semaines", 
  "Déplacement secondaire (os ostéoporotique) | Infection sur broche | Lésion du rameau superficiel du nerf radial | Rupture tendineuse")

F('t-scaphoide', 'Vissage du scaphoïde', 'poignet', 'Fracture du scaphoïde',
  "Fracture déplacée ou instable | Fracture non déplacée du pôle proximal | Fracture du corps chez le patient qui refuse une immobilisation longue | Pseudarthrose (avec greffe)",
  "Scanner dans l'axe du scaphoïde | Vis canulée sans tête à compression | Voie antérieure (percutanée ou ouverte) pour le corps et le pôle distal ; dorsale pour le pôle proximal",
  MS_TABLE, None,
  "Broche-guide dans l'axe central du scaphoïde, contrôlée sur plusieurs incidences | Antérieure : entrée au pôle distal à travers la scapho-trapézienne (poignet en extension) | Dorsale : entrée au pôle proximal, poignet fléchi | Mesure, forage, vis 2 à 4 mm plus courte que la longueur mesurée, enfouie aux deux extrémités | Pseudarthrose : avivement, greffe cortico-spongieuse (ou vascularisée), correction de la bascule « en bosse »",
  "Attelle courte quelques semaines, scanner de consolidation", 
  "Vis trop longue (conflit articulaire) | Pseudarthrose, nécrose du pôle proximal | Lésion de la branche palmaire superficielle de l'artère radiale")

F('t-perilunaire', 'Luxation péri-lunaire du carpe', 'poignet', 'Luxation du carpe',
  "Luxation péri-lunaire ou luxation antérieure du lunatum, avec ou sans fracture (trans-scapho-péri-lunaire) : urgence | Compression du nerf médian fréquente",
  "Réduction en urgence, puis réparation dans les jours suivants | Ancres pour le ligament scapho-lunaire, broches, vis du scaphoïde",
  MS_TABLE, None,
  "Réduction par traction et manœuvre externe | Voie dorsale (3e-4e compartiment, capsulotomie respectant les ligaments) ± voie antérieure (libération du nerf médian, fermeture de la capsule antérieure) | Vissage du scaphoïde si fracture | Réduction scapho-lunaire et luno-triquétrale, broches temporaires, réinsertion ligamentaire",
  "Immobilisation 8 semaines, ablation des broches, rééducation longue", 
  "Instabilité carpienne résiduelle | Arthrose | Nécrose du lunatum | Raideur | Atteinte du nerf médian")
