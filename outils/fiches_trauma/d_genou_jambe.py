from base import F, DECUBITUS_DORSAL

F('t-patella-hauban', 'Haubanage de la patella', 'genou', 'Fracture de la patella',
  "Fracture déplacée (écart > 3 mm, marche articulaire > 2 mm) ou perte de l'extension active",
  "Radiographies face, profil, axiale | Haubanage en 8 sur 2 broches ou vis canulées ; plaque si comminution",
  DECUBITUS_DORSAL, None,
  "Incision longitudinale médiane | Évacuation de l'hématome, contrôle de la surface articulaire au doigt par l'aileron rompu | Réduction au davier, 2 broches longitudinales parallèles | Cerclage en 8 au contact de l'os, passé en arrière des broches aux deux pôles | Suture des ailerons | Test en flexion : la compression doit augmenter",
  "Mobilisation précoce (arc progressif), appui en extension",
  "Saillie du matériel (ablation fréquente) | Démontage | Arthrose fémoro-patellaire")

F('t-appareil-extenseur', 'Réparation de l’appareil extenseur du genou', 'genou', 'Rupture de l’appareil extenseur',
  "Rupture du tendon quadricipital ou du ligament patellaire (impossible de lever la jambe tendue)",
  "Échographie ou IRM ; radiographie de profil (patella haute ou basse) | Fils trans-osseux ou ancres, ± renfort",
  DECUBITUS_DORSAL, None,
  "Incision médiane | Avivement des berges | Fils de type Krackow dans le tendon, passés dans des tunnels patellaires longitudinaux ou sur ancres | Réglage de la hauteur de la patella (comparer au côté sain) | Suture des ailerons, ± cadre de protection",
  "Attelle en extension, flexion progressive sur 6 semaines",
  "Rerupture | Raideur | Patella basse")

F('t-plateau-lateral', 'Ostéosynthèse du plateau tibial latéral', 'genou', 'Fracture des plateaux tibiaux',
  "Fracture séparation-enfoncement (Schatzker II) ou enfoncement pur (III) avec marche > 2 mm ou instabilité",
  "Scanner 3D, IRM (ménisque) | Plaque latérale en L ou en T, comblement (substitut osseux ou greffe)",
  DECUBITUS_DORSAL, None,
  "Voie antéro-latérale | Arthrotomie sous-méniscale (ménisque relevé sur fils) | Ouverture du fragment de séparation « en livre », relèvement de l'enfoncement par la spatule sous contrôle de la vue | Comblement du vide métaphysaire | Vis sous-chondrales en « radeau », plaque de soutien latérale | Réparation du ménisque",
  "Mobilisation précoce, pas d'appui 6 à 8 semaines",
  "Affaissement secondaire | Arthrose | Infection | Lésion du nerf fibulaire commun")

F('t-plateau-bicondylaire', 'Fracture bicondylaire des plateaux tibiaux', 'genou', 'Fracture des plateaux tibiaux',
  "Fracture bicondylaire (Schatzker V-VI), fragment postéro-médial",
  "Fixateur externe pontant le genou en urgence si parties molles fragiles, puis ostéosynthèse vers J10-J15 | Scanner après traction",
  DECUBITUS_DORSAL, None,
  "Double abord : antéro-latéral et postéro-médial (ou postérieur de Lobenhoffer), avec un pont cutané large | Fixation du fragment postéro-médial par plaque de soutien | Reconstruction articulaire latérale, plaque latérale verrouillée | Restaurer axe et pente tibiale",
  "Décharge 8 à 12 semaines, mobilisation précoce",
  "Nécrose cutanée, infection | Syndrome des loges | Cal vicieux | Raideur")

F('t-tibia-clou', 'Enclouage centromédullaire du tibia', 'jambe', 'Fracture de la diaphyse tibiale',
  "Fracture diaphysaire du tibia déplacée ou instable, fracture ouverte (après parage) | Fracture métaphysaire avec vis de blocage (Poller)",
  "Radiographies du tibia entier, genou et cheville | Point d'entrée : voie trans- ou para-tendineuse, ou supra-patellaire en semi-extension",
  "Décubitus dorsal, genou fléchi sur un support (ou en semi-extension), scopie", None,
  "Point d'entrée dans l'axe du canal, juste en dedans du tubercule de Gerdy, en avant de la surface articulaire | Réduction (traction, davier percutané, vis de blocage) | Guide, alésage, clou | Verrouillage distal à main levée, proximal par le viseur ; contrôle de la rotation et de l'axe | Aponévrotomie si syndrome des loges",
  "Appui selon le type de fracture",
  "Douleurs antérieures du genou | Syndrome des loges (surveillance !) | Cal vicieux en valgus ou en flessum (fractures proximales) | Pseudarthrose, infection")

F('t-tibia-mipo', 'Plaque mini-invasive du tibia (MIPO)', 'jambe', 'Fracture de la diaphyse tibiale',
  "Fracture métaphysaire distale ou proximale où le clou contrôle mal l'axe | Fracture avec extension articulaire",
  "Plaque pré-moulée médiale (distal) ou latérale (proximal) | Fibula fixée d'abord si elle aide à la longueur",
  DECUBITUS_DORSAL, None,
  "Courte incision métaphysaire, tunnel sous-cutané au ras du périoste | Glissement de la plaque, positionnement sur la scopie | Réduction indirecte (longueur, axe, rotation) | Vis par mini-incisions ; montage en pont, souple",
  "Appui partiel 6 à 8 semaines",
  "Nerf saphène et veine grande saphène (abord médial) | Gêne de la plaque | Cal vicieux | Retard de consolidation")

F('t-fixateur-jambe', 'Fixateur externe de jambe', 'jambe', 'Fracture de la diaphyse tibiale',
  "Fracture ouverte grave, damage control chez le polytraumatisé | Pontage du genou ou de la cheville en attente d'une ostéosynthèse définitive",
  "Fiches de 5 mm, placées hors de la future zone opératoire",
  DECUBITUS_DORSAL, None,
  "Fiches tibiales antéro-médiales (zone sous-cutanée) : incision, pré-forage, fiches bicorticales | Fiches fémorales antéro-latérales ou calcanéennes (montage pontant) | Réduction par traction, assemblage barres-rotules | Contrôle de l'axe et de la longueur",
  "Soins de fiches quotidiens", 
  "Infection sur fiches | Lésion vasculo-nerveuse au passage des fiches | Perte de réduction")

F('t-aponevrotomie', 'Aponévrotomie de jambe (syndrome des loges)', 'jambe', 'Syndrome des loges',
  "Syndrome des loges aigu (douleur à l'étirement passif, tension des loges ; pression différentielle < 30 mmHg) : urgence absolue",
  "Ne pas attendre la disparition des pouls (signe tardif) | Ouvrir les 4 loges",
  DECUBITUS_DORSAL, None,
  "Incision latérale : loges antérieure et latérale, de part et d'autre du septum intermusculaire (nerf fibulaire superficiel) | Incision médiale à 2 cm en arrière du bord médial du tibia : loges postérieures superficielle et profonde (détacher le soléaire du tibia) | Incisions laissées ouvertes ; débridement des muscles nécrosés",
  "Fermeture différée ou greffe de peau à J3-J5",
  "Nécrose musculaire, séquelles (griffe des orteils) | Infection | Rhabdomyolyse (insuffisance rénale)")
