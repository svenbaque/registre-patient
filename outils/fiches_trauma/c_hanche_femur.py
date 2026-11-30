from base import F, TABLE_ORTHO, DECUBITUS_DORSAL, LATERAL

F('t-col-vissage', 'Vissage du col du fémur', 'hanche', 'Fracture du col du fémur',
  "Fracture non déplacée ou engrenée en valgus (Garden I-II) à tout âge | Fracture déplacée du sujet jeune (moins de 60-65 ans) : réduction anatomique en urgence",
  "Radiographies face et profil, scanner chez le jeune | 3 vis canulées parallèles en triangle inversé (ou vis-plaque à compression)",
  TABLE_ORTHO, None,
  "Réduction fermée sous scopie (traction, rotation interne) ; contrôle face et profil (index de Garden, alignement) | Petite incision latérale sous le relief du grand trochanter | Broches-guides parallèles : une inférieure appuyée sur le calcar, une postérieure contre la corticale postérieure du col | Point d'entrée au-dessus du petit trochanter (sinon risque de fracture sous-trochantérienne) | Vis à filetage court, toutes les spires au-delà du trait, à 5 mm de l'os sous-chondral",
  "Appui selon la fracture et l'âge (souvent autorisé chez le sujet âgé)",
  "Nécrose de la tête | Pseudarthrose | Démontage, perforation articulaire | Fracture sous-trochantérienne")

F('t-pih', 'Prothèse intermédiaire de hanche (fracture du col)', 'hanche', 'Fracture du col du fémur',
  "Fracture déplacée du col (Garden III-IV) chez le sujet âgé, peu actif ou fragile",
  "Calques (hauteur, offset, taille) sur le bassin de face, côté sain | Tige cimentée le plus souvent, cupule bipolaire ou mobile",
  LATERAL, None,
  "Voie postérieure (Moore) ou antéro-latérale | Capsulotomie, extraction de la tête, mesure de son diamètre | Recoupe du col selon la planification | Préparation fémorale (râpes), essais : longueur, stabilité en flexion-rotation interne et en extension-rotation externe | Cimentation (lavage, bouchon, ciment sous pression ; prévenir l'anesthésiste) | Réparation de la capsule et des pelvi-trochantériens (voie postérieure)",
  "Appui complet immédiat, lever à J1, prévention des luxations | Prévention thrombo-embolique, prise en charge gériatrique",
  "Luxation | Fracture péri-prothétique | Infection | Syndrome d'implantation du ciment (hypotension) | Usure cotyloïdienne à long terme")

F('t-pth-col', 'Prothèse totale de hanche pour fracture du col', 'hanche', 'Fracture du col du fémur',
  "Fracture déplacée du col chez le sujet âgé actif, autonome, sans troubles cognitifs | Coxarthrose préexistante",
  "Calques | Double mobilité souvent utilisée pour limiter le risque de luxation",
  LATERAL, None,
  "Même voie que la prothèse intermédiaire | Préparation du cotyle (fraisage progressif, respect de la paroi postérieure), cupule impactée en antéversion et inclinaison correctes | Tige fémorale, essais, réglage de la longueur et de l'offset | Réparation capsulaire",
  "Appui complet immédiat", 
  "Luxation | Inégalité de longueur | Infection | Fracture péri-prothétique")

F('t-dhs', 'Vis-plaque dynamique (DHS)', 'hanche', 'Fracture trochantérienne',
  "Fracture per-trochantérienne stable (mur latéral intact, A1-A2.1 de l'AO) | Fracture basi-cervicale",
  "Radiographies du bassin et du fémur ; évaluer le mur latéral | Angle de la plaque 135°, vis céphalique au centre de la tête (tip-apex distance < 25 mm)",
  TABLE_ORTHO, None,
  "Réduction sur table orthopédique : traction, rotation | Voie latérale du fémur proximal, incision du fascia lata, vaste latéral relevé | Broche-guide à 135° par le guide-angle, centrée dans la tête sur la face et le profil | Mesure, fraisage, taraudage si os dense, vis céphalique | Plaque appliquée sur la diaphyse, vis corticales | Compression du foyer",
  "Appui selon tolérance",
  "Démontage par cut-out (vis mal centrée) | Médialisation de la diaphyse (mur latéral fracturé) | Infection")

F('t-gamma', 'Clou céphalo-médullaire (type gamma)', 'hanche', 'Fracture trochantérienne',
  "Fracture per-trochantérienne instable, inter- ou sous-trochantérienne, mur latéral fracturé | Clou long si extension diaphysaire",
  "Radiographies du fémur entier | Clou court ou long (alors mesure de la longueur et de la courbure)",
  TABLE_ORTHO, None,
  "Réduction fermée avant toute incision (traction, rotation interne, correction du varus) ; réduction ouverte si besoin | Point d'entrée au sommet du grand trochanter, légèrement en dedans | Alésage proximal, introduction du clou à la main | Broche-guide de la vis céphalique centrée (tip-apex distance < 25 mm), vis ou lame | Verrouillage distal (statique ou dynamique) : par le viseur pour le clou court, à main levée pour le clou long",
  "Appui complet immédiat le plus souvent",
  "Cut-out | Fracture sous la pointe du clou | Mauvaise réduction en varus ou rotation | Infection")

F('t-femur-clou', 'Enclouage centromédullaire du fémur', 'femur', 'Fracture de la diaphyse fémorale',
  "Fracture diaphysaire du fémur de l'adulte (traitement de référence) | Fracture pathologique",
  "Radiographies du fémur entier, du bassin et du genou (fracture du col associée !) | Longueur et diamètre du clou mesurés sur le côté sain",
  "Table orthopédique ou décubitus latéral libre (traction manuelle), scopie", None,
  "Point d'entrée à la fossette piriforme ou au sommet du trochanter selon le clou | Réduction par traction, manœuvre externe ou joystick, passage du guide dans le fragment distal | Alésage progressif (sauf polytraumatisé grave thoracique : prudence) | Clou de 1 à 1,5 mm plus fin que le dernier alésoir | Verrouillage proximal et distal ; contrôle de la longueur et de la rotation avant le second verrouillage",
  "Appui selon le type de fracture, souvent complet",
  "Trouble de rotation, inégalité de longueur | Embolie graisseuse | Pseudarthrose | Infection")

F('t-femur-distal', 'Plaque latérale verrouillée du fémur distal', 'femur', 'Fracture de l’extrémité distale du fémur',
  "Fracture sus- et inter-condylienne, fracture péri-prothétique au-dessus d'une prothèse de genou",
  "Scanner (fragment de Hoffa) | Plaque anatomique latérale verrouillée, insertion mini-invasive possible",
  "Décubitus dorsal, coussin sous le genou fléchi (détend les gastrocnémiens), scopie", None,
  "Reconstruction articulaire d'abord (vis de traction), par voie latérale ou para-patellaire | Insertion sous-musculaire de la plaque, réglage sur la scopie de face et de profil | Restaurer longueur, axe et rotation par rapport au côté sain | Vis verrouillées distales, vis proximales percutanées ; montage relativement souple pour la consolidation",
  "Mobilisation précoce, appui partiel 6 à 8 semaines",
  "Cal vicieux en valgus ou en rotation | Pseudarthrose | Raideur du genou | Infection")

F('t-femur-retrograde', 'Clou rétrograde du fémur', 'femur', 'Fracture de l’extrémité distale du fémur',
  "Fracture distale extra-articulaire ou articulaire simple, fracture péri-prothétique (si la prothèse le permet), patient obèse, genou flottant",
  "Vérifier le type de prothèse fémorale (boîte ouverte) | Longueur du clou jusqu'au petit trochanter",
  "Décubitus dorsal, genou fléchi à 40° sur un coussin, scopie", None,
  "Abord trans- ou para-patellaire du genou | Point d'entrée dans l'échancrure, en avant de l'insertion du ligament croisé postérieur | Réduction, guide, alésage | Clou enfoui sous le cartilage | Verrouillage distal (viseur) et proximal antéro-postérieur",
  "Mobilisation immédiate du genou",
  "Clou proéminent dans le genou | Raideur | Cal vicieux | Infection articulaire")

F('t-femur-periprothetique', 'Fracture péri-prothétique du fémur (plaque)', 'femur', 'Fracture péri-prothétique',
  "Fracture autour d'une tige de hanche stable (Vancouver B1) ou en dessous (C)",
  "Vérifier la stabilité de la tige (radiographies anciennes, aspect de l'interface) ; tige descellée = révision (B2-B3) | Plaque longue verrouillée, câbles, vis mono-corticales",
  LATERAL, None,
  "Voie latérale, respect des parties molles | Réduction, câbles autour de la tige, vis verrouillées mono-corticales le long de la tige | Plaque longue qui ponte toute la tige pour éviter un point de faiblesse",
  "Appui selon la fixation",
  "Démontage | Pseudarthrose | Infection")
