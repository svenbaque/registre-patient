# Fiches de traumatologie — hanche et fémur (compléments validés le 2026-11-30).
from base import F, DECUBITUS_DORSAL, TABLE_ORTHO, LATERAL

F('t-luxation-hanche', 'Réduction d’une luxation traumatique de hanche', 'hanche', 'Luxation de hanche',
  "Luxation traumatique de hanche (postérieure dans 90 % des cas) : urgence, réduction dans les 6 heures (risque de nécrose de la tête) | Rechercher une fracture du cotyle, de la tête ou du col (scanner avant la réduction si possible, sans la retarder)",
  "Examen du nerf sciatique avant tout geste | Anesthésie générale avec curarisation | Ne jamais forcer s'il existe une fracture du col non déplacée (risque de la déplacer)",
  "Décubitus dorsal sur un plan dur, aide pour la contre-traction du bassin", None,
  "Manœuvre d'Allis : hanche et genou fléchis à 90°, traction dans l'axe du fémur vers le plafond, légère rotation | Ressaut de réduction, test de stabilité en flexion | Radiographie et scanner après réduction : congruence, fragment incarcéré | Réduction impossible ou incarcération : réduction à ciel ouvert (voie postérieure)",
  "Appui selon les lésions ; pas de précaution spécifique si hanche stable | Surveiller la nécrose (IRM à 3 mois)",
  "Nécrose de la tête fémorale | Paralysie sciatique | Instabilité récidivante | Arthrose, ossifications")

F('t-tete-femorale', 'Fracture de la tête fémorale (Pipkin)', 'hanche', 'Luxation de hanche',
  "Fracture de la tête associée à une luxation de hanche | Fragment sous la fovéa (Pipkin I) petit : excision ; fragment portant (Pipkin II) : ostéosynthèse ; avec fracture du col (III) ou du cotyle (IV) : traitement adapté",
  "Scanner après réduction | Voie antérieure (Smith-Petersen) pour un fragment antérieur, luxation chirurgicale de Ganz pour une exposition complète | Vis sans tête enfouies",
  DECUBITUS_DORSAL, None,
  "Abord du fragment, lavage de l'articulation | Réduction anatomique, vis enfouies sous le cartilage | Petit fragment infra-fovéal non portant : excision | Réparation capsulaire",
  "Décharge 6 à 8 semaines",
  "Nécrose de la tête | Arthrose | Ossifications hétérotopiques")

F('t-col-jeune', 'Fracture du col du sujet jeune : vis-plaque ou système angulaire', 'hanche', 'Fracture du col du fémur',
  "Fracture déplacée du col chez le sujet jeune (moins de 60-65 ans) : urgence pour conserver la tête | Trait vertical (Pauwels III) instable en cisaillement",
  "Scanner | Implant angulaire stable : vis-plaque à compression avec vis anti-rotatoire, ou système dédié au col (type FNS)",
  TABLE_ORTHO, None,
  "Réduction anatomique : fermée sous scopie si parfaite, sinon ouverte (voie antérieure de Smith-Petersen ou Watson-Jones) | Broche anti-rotatoire avant le forage | Vis ou boulon central et vis anti-rotatoire dans la moitié inférieure et postérieure du col | Plaque latérale, compression du foyer",
  "Décharge 6 à 8 semaines, surveillance de la consolidation et de la nécrose",
  "Nécrose de la tête | Pseudarthrose | Raccourcissement du col | Démontage")

F('t-gamma-long', 'Clou céphalo-médullaire long', 'hanche', 'Fracture trochantérienne',
  "Fracture sous-trochantérienne | Fracture trochantérienne à extension diaphysaire | Fracture pathologique ou atypique du fémur proximal",
  "Radiographies du fémur entier ; mesurer la longueur et la courbure antérieure (risque de perforer la corticale antérieure distale)",
  TABLE_ORTHO, None,
  "Réduction souvent difficile (flexion-abduction-rotation externe du fragment proximal sous l'action des muscles) : réduction ouverte ou percutanée (davier, joystick, cerclage) avant le passage du clou | Point d'entrée au sommet du grand trochanter, en dedans | Alésage, clou, vis céphalique centrée | Verrouillage distal à main levée (technique du cercle parfait)",
  "Appui selon la réduction",
  "Cal vicieux en varus | Pseudarthrose | Perforation de la corticale antérieure distale | Cut-out")

F('t-grand-trochanter', 'Fracture isolée du grand trochanter', 'hanche', 'Fracture trochantérienne',
  "Fracture déplacée du grand trochanter de plus de 1 cm (insuffisance du moyen fessier) | Vérifier par IRM qu'il ne s'agit pas d'une fracture trochantérienne incomplète (traitement différent)",
  "Haubanage (broches + cerclage), plaque crochet trochantérienne ou vis",
  LATERAL, None,
  "Voie latérale, incision du fascia lata | Réduction du fragment avec le moyen fessier | Haubanage ou plaque à crochets prenant le sommet du trochanter, vis dans la diaphyse",
  "Appui protégé, pas d'abduction active contrariée 6 semaines",
  "Pseudarthrose, boiterie | Gêne du matériel, bursite")

F('t-fracture-pathologique', 'Fracture pathologique du fémur proximal', 'hanche', 'Fracture pathologique',
  "Fracture ou lésion lytique à risque (score de Mirels ≥ 9) sur métastase ou myélome | Objectif : lever immédiat et indolore, solidité pour toute la vie restante",
  "Bilan d'extension, biopsie si primitif inconnu | Embolisation préopératoire des lésions hypervascularisées (rein, thyroïde, myélome) | Clou long cervico-céphalique (protège tout le fémur) ou prothèse de résection si destruction de la tête et du col",
  TABLE_ORTHO, None,
  "# Enclouage | Clou long, vis céphalique ; curetage et cimentation de la lésion si besoin | # Prothèse | Résection de la tumeur, tige cimentée longue, reconstruction des insertions musculaires | Prélèvements pour l'histologie",
  "Appui complet immédiat, radiothérapie de la zone une fois la cicatrice acquise",
  "Saignement important | Progression tumorale, démontage | Embolie lors de l'alésage ou de la cimentation | Luxation (prothèse)")

F('t-periprothetique-revision', 'Fracture péri-prothétique avec tige descellée (révision)', 'hanche', 'Fracture péri-prothétique',
  "Fracture autour d'une tige descellée (Vancouver B2) ou avec stock osseux insuffisant (B3)",
  "Radiographies successives (liseré, enfoncement), bilan infectieux (CRP, ponction) | Tige longue de révision à fixation distale (modulaire), câbles, ± allogreffe",
  LATERAL, None,
  "Voie postéro-latérale ou trans-fémorale (volet fémoral étendu) | Ablation de la tige descellée et du ciment | Prélèvements bactériologiques | Réduction des fragments autour d'une tige longue passant le foyer d'au moins deux diamètres d'os | Cerclages, révision du cotyle si nécessaire",
  "Appui protégé selon la stabilité de la tige",
  "Luxation | Infection | Enfoncement de la tige | Pseudarthrose")

F('t-femur-plaque', 'Plaque de la diaphyse fémorale', 'femur', 'Fracture de la diaphyse fémorale',
  "Fracture du fémur quand l'enclouage est impossible : canal étroit ou obstrué (implant), fracture péri-prothétique, enfant à cartilages ouverts proches de la fin de croissance, polytraumatisé sur table ordinaire",
  "Plaque large 4,5 mm longue, insertion mini-invasive (MIPO) le plus souvent",
  "Décubitus dorsal ou latéral, scopie", None,
  "Voie latérale ou mini-incisions, plaque glissée sous le vaste latéral | Réduction indirecte : longueur, axe, rotation contrôlés sur le côté sain | Montage en pont pour les fractures comminutives (vis espacées), compression pour les fractures simples | Respect des perforantes (pas de dépériostage)",
  "Appui partiel jusqu'au cal",
  "Pseudarthrose, rupture de plaque | Cal vicieux | Infection")

F('t-fixateur-femur', 'Fixateur externe fémoral (damage control)', 'femur', 'Fracture de la diaphyse fémorale',
  "Polytraumatisé instable, fracture ouverte grave, lésion vasculaire à réparer : stabilisation rapide en attente de l'enclouage",
  "Fiches de 5 à 6 mm antéro-latérales ; si possible conversion en clou dans les 2 semaines",
  DECUBITUS_DORSAL, None,
  "Fiches latérales ou antéro-latérales, deux par fragment, à distance du futur point d'entrée du clou | Réduction par traction, barres et rotules | Contrôle de la longueur et de l'axe",
  "Soins de fiches ; conversion précoce (moins de 2 semaines) pour limiter l'infection",
  "Infection sur fiches | Raideur du genou (fiches transfixiant le quadriceps) | Perte de réduction")

F('t-hoffa', 'Fracture de Hoffa (condyle fémoral postérieur)', 'femur', 'Fracture de l’extrémité distale du fémur',
  "Fracture frontale du condyle fémoral (souvent latéral), isolée ou associée à une fracture sus-condylienne (à rechercher au scanner)",
  "Scanner | Vis antéro-postérieures (ou postéro-antérieures) perpendiculaires au trait, ± plaque de soutien postérieure",
  DECUBITUS_DORSAL, None,
  "Arthrotomie para-patellaire latérale (ou médiale), genou fléchi pour exposer le condyle | Réduction du fragment postérieur, broches | Vis de traction sans tête enfouies sous le cartilage, d'avant en arrière | Fragment très postérieur ou comminutif : plaque de soutien par voie postérieure",
  "Mobilisation précoce, décharge 6 à 8 semaines",
  "Déplacement secondaire | Nécrose du fragment | Arthrose")

F('t-periprothetique-ptg', 'Fracture péri-prothétique au-dessus d’une prothèse de genou', 'femur', 'Fracture péri-prothétique',
  "Fracture sus-condylienne autour d'une prothèse de genou bien fixée | Prothèse descellée ou fragment trop petit : révision ou prothèse de reconstruction",
  "Type de prothèse (boîte ouverte pour un clou rétrograde ?), stock osseux distal | Plaque latérale verrouillée, clou rétrograde, ou les deux (« nail-plate »)",
  DECUBITUS_DORSAL, None,
  "Plaque latérale verrouillée en mini-invasif, vis verrouillées autour des pièces | Ou clou rétrograde par l'échancrure de la prothèse | Rétablir l'axe et la rotation (comparer au côté sain)",
  "Mobilisation précoce, appui protégé",
  "Pseudarthrose | Cal vicieux | Raideur | Infection de la prothèse")

F('t-prothese-reconstruction', 'Prothèse de reconstruction pour fracture distale du fémur', 'femur', 'Fracture de l’extrémité distale du fémur',
  "Fracture articulaire très comminutive du fémur distal chez le sujet âgé, os ostéoporotique, arthrose préexistante, prothèse descellée | Objectif : appui immédiat",
  "Scanner | Prothèse charnière avec remplacement du fémur distal (prothèse de résection), tige cimentée",
  DECUBITUS_DORSAL, None,
  "Voie para-patellaire médiale | Résection des fragments distaux (garder les attaches ligamentaires si possible) | Coupes tibiales, essais, réglage de la hauteur de l'interligne et de la rotation | Cimentation des tiges, charnière | Fermeture soigneuse de l'appareil extenseur",
  "Appui complet immédiat, mobilisation",
  "Infection | Descellement | Luxation de la patella | Complications générales du sujet âgé")

F('t-ecmes-femur', 'Embrochage élastique du fémur (enfant)', 'femur', 'Fracture de la diaphyse fémorale',
  "Fracture diaphysaire du fémur chez l'enfant de 5 à 12 ans environ, poids inférieur à 45-50 kg",
  "Deux broches élastiques de diamètre égal à 40 % du canal, pré-cintrées",
  TABLE_ORTHO, None,
  "Entrées métaphysaires distales médiale et latérale, 2 cm au-dessus du cartilage de croissance | Broches pré-cintrées de la même courbure, montées jusqu'au foyer | Réduction, passage du foyer par rotation des broches | Une broche vers le col, l'autre vers le grand trochanter | Extrémités coupées courtes, non coudées agressivement",
  "Appui progressif ; ablation des broches à 4-6 mois",
  "Irritation cutanée au genou | Cal vicieux, raccourcissement | Perte de réduction (fracture instable, enfant lourd)")
