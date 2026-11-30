# Fiches de traumatologie — cheville (compléments validés le 2026-11-30).
from base import F, DECUBITUS_DORSAL, VENTRAL

F('t-malleole-laterale', 'Ostéosynthèse de la malléole latérale isolée', 'cheville', 'Fracture de la cheville',
  "Fracture isolée de la malléole latérale déplacée ou instable (bâillement médial au test de stress ou en charge = lésion du deltoïde)",
  "Radiographies en charge si possible, test de stress en rotation externe | Vis de traction + plaque de neutralisation latérale, plaque postérieure anti-glissement, ou plaque verrouillée (ostéoporose)",
  DECUBITUS_DORSAL, None,
  "Incision latérale ou postéro-latérale ; nerf fibulaire superficiel repéré en haut de l'incision | Réduction de la longueur et de la rotation de la fibula (davier), vis de traction perpendiculaire au trait | Plaque latérale (tiers de tube) ou postérieure anti-glissement | Contrôle de la mortaise et de la syndesmose",
  "Botte ou attelle, appui protégé selon la stabilité",
  "Lésion du nerf fibulaire superficiel | Gêne de la plaque | Infection, désunion cutanée")

F('t-malleole-mediale', 'Ostéosynthèse de la malléole médiale isolée', 'cheville', 'Fracture de la cheville',
  "Fracture isolée déplacée de la malléole médiale | Fracture verticale (mécanisme d'adduction) avec impaction du pilon médial",
  "Radiographies, scanner si trait vertical | 2 vis à spongieux, haubanage (petit fragment), plaque anti-glissement (trait vertical)",
  DECUBITUS_DORSAL, None,
  "Incision médiale centrée sur la malléole ; veine et nerf saphènes protégés | Ablation du périoste interposé dans le trait, réduction de l'impaction du pilon médial si présente | 2 vis parallèles perpendiculaires au trait, ou haubanage | Trait vertical : vis horizontales et plaque de soutien",
  "Botte, appui protégé 6 semaines",
  "Pseudarthrose | Gêne des vis | Lésion du nerf saphène")

F('t-trimalleolaire', 'Ostéosynthèse trimalléolaire', 'cheville', 'Fracture de la cheville',
  "Fracture des trois malléoles (latérale, médiale, postérieure), souvent fracture-luxation postérieure",
  "Réduction et contention en urgence | Scanner pour le fragment postérieur (taille, marche, incarcération) | Ordre habituel : malléole postérieure (voie postéro-latérale), latérale, puis médiale",
  "Décubitus ventral pour l'abord postérieur, puis retournement ou décubitus latéral/dorsal pour l'abord médial", None,
  "Voie postéro-latérale : fixation du fragment postérieur (plaque anti-glissement ou vis) puis de la fibula par la même incision | Voie médiale : malléole médiale | Test de la syndesmose ; souvent stable après fixation de la malléole postérieure | Contrôle de la congruence talo-crurale",
  "Décharge 6 semaines",
  "Complications cutanées | Arthrose | Mauvaise réduction de la syndesmose")

F('t-maisonneuve', 'Fracture de Maisonneuve', 'cheville', 'Fracture de la cheville',
  "Fracture haute de la fibula (col) avec rupture de la syndesmose et du ligament deltoïde ou fracture de la malléole médiale : instabilité majeure de la mortaise",
  "Radiographies de la jambe entière | Pas d'ostéosynthèse de la fibula haute (nerf fibulaire commun) : réduction et fixation de la syndesmose",
  DECUBITUS_DORSAL, None,
  "Réduction de la longueur et de la rotation de la fibula distale dans l'incisure (davier, contrôle visuel par une petite voie antéro-latérale si besoin) | 2 vis de syndesmose ou boutons suturables | Malléole médiale fixée si fracturée ; deltoïde réparé selon les habitudes",
  "Décharge 6 à 8 semaines",
  "Mauvaise réduction de la syndesmose (arthrose) | Rupture des vis")

F('t-clou-fibula', 'Enclouage de la fibula (sujet âgé, peau fragile)', 'cheville', 'Fracture de la cheville',
  "Fracture instable de la malléole latérale chez le sujet âgé, diabétique ou artéritique, à peau fragile",
  "Clou fibulaire verrouillé introduit par la pointe de la malléole",
  DECUBITUS_DORSAL, None,
  "Petite incision à la pointe de la malléole latérale | Réduction fermée ou percutanée, guide puis alésage du canal | Clou, verrouillage, ± vis de syndesmose à travers le clou | Malléole médiale percutanée si besoin",
  "Appui protégé selon la stabilité",
  "Perte de réduction (rotation) | Gêne de l'extrémité du clou | Infection limitée par le petit abord")

F('t-clou-ttc', 'Clou tibio-talo-calcanéen pour fracture de cheville du sujet âgé', 'cheville', 'Fracture de la cheville',
  "Fracture instable de la cheville chez le sujet âgé fragile, neuropathique (diabète) ou à la peau précaire, ne pouvant respecter une décharge",
  "Clou rétrograde passant par le calcanéus, le talus et le tibia, sans préparation articulaire (fixation « transitoire » souvent laissée en place)",
  DECUBITUS_DORSAL, None,
  "Réduction de la cheville (talus sous le tibia) | Incision plantaire sous le calcanéus, en dehors du pédicule plantaire latéral | Guide à travers calcanéus, talus et tibia sous scopie, alésage | Clou, verrouillage calcanéen et tibial",
  "Appui immédiat protégé",
  "Lésion du pédicule plantaire latéral | Fracture autour du clou | Infection")

F('t-fixateur-cheville', 'Fixateur externe pontant de cheville', 'cheville', 'Fracture du pilon tibial',
  "Fracture du pilon ou fracture-luxation de cheville avec parties molles en souffrance : temps 1 de la stratégie en deux temps",
  "Fiches tibiales antéro-médiales hautes (loin des futures voies d'abord), broche ou fiche transcalcanéenne, ± fiche dans le 1er métatarsien",
  DECUBITUS_DORSAL, None,
  "Fiches tibiales à distance de la zone de fracture | Broche transfixiante du calcanéus d'avant-dedans en arrière-dehors (pédicule tibial postérieur protégé) | Traction pour réaligner (ligamentotaxis), montage triangulaire, pied à angle droit | Ostéosynthèse de la fibula possible dans le même temps",
  "Surélévation, soins de fiches ; scanner après le montage",
  "Infection sur fiches | Lésion du pédicule tibial postérieur | Perte de réduction")

F('t-luxation-cheville', 'Réduction d’une luxation de la cheville', 'cheville', 'Luxation de la cheville',
  "Fracture-luxation de la cheville : réduction immédiate (souffrance cutanée, compression vasculo-nerveuse), avant même la radiographie si la peau blanchit",
  "Analgésie ou sédation | Contention postérieure ou plâtre, radiographies de contrôle",
  "Décubitus dorsal, genou fléchi au bord du lit (détend le triceps sural)", None,
  "Traction dans l'axe en saisissant le talon, contre-traction sur la jambe | Manœuvre inverse du déplacement (le plus souvent : ramener le talus en avant et en dedans) | Contention bien moulée | Contrôle des pouls et de la sensibilité avant et après",
  "Surélévation, surveillance cutanée ; ostéosynthèse quand la peau le permet",
  "Nécrose cutanée | Lésion vasculo-nerveuse | Réduction instable (fixateur externe)")

F('t-tendons-fibulaires', 'Luxation des tendons fibulaires', 'cheville', 'Lésion tendineuse',
  "Luxation aiguë ou récidivante des tendons fibulaires (désinsertion du rétinaculum supérieur des fibulaires), souvent prise pour une entorse",
  "IRM ou échographie dynamique | Réinsertion du rétinaculum (ancres), ± approfondissement de la gouttière rétro-malléolaire",
  "Décubitus latéral", None,
  "Incision rétro-malléolaire latérale ; nerf sural protégé | Exploration des tendons (fissure du court fibulaire à réparer) | Approfondissement de la gouttière si elle est plate ou convexe | Réinsertion du rétinaculum sur la fibula par ancres ou trans-osseux",
  "Botte 4 à 6 semaines",
  "Récidive | Lésion du nerf sural | Adhérences, douleurs")
