# Fiches de traumatologie — genou et jambe (compléments validés le 2026-11-30).
from base import F, DECUBITUS_DORSAL, VENTRAL

F('t-patellectomie-partielle', 'Patellectomie partielle (pôle inférieur)', 'genou', 'Fracture de la patella',
  "Fracture comminutive du pôle inférieur de la patella, non reconstructible, avec perte de l'extension active",
  "Radiographies, scanner | Fils non résorbables (ou bandelettes) réinsérant le ligament patellaire, ± cadre de protection",
  DECUBITUS_DORSAL, None,
  "Incision médiane | Excision des petits fragments du pôle inférieur, en gardant le maximum de patella | Fils de Krackow dans le ligament patellaire, passés dans des tunnels longitudinaux de la patella, sortant au pôle supérieur | Réinsertion au bord antérieur de la tranche osseuse (évite la bascule de la patella) | Cadre de protection (cerclage patella-tubérosité) facultatif ; suture des ailerons",
  "Attelle en extension, flexion progressive sur 6 semaines",
  "Patella basse, douleurs fémoro-patellaires | Rupture de la réinsertion | Faiblesse du quadriceps")

F('t-luxation-patella', 'Luxation de la patella : fragment ostéochondral et ligament fémoro-patellaire médial', 'genou', 'Luxation de la patella',
  "Première luxation avec fragment ostéochondral libre (fixable ou à exciser) | Instabilité récidivante (facteurs : dysplasie, patella haute, TA-GT élevée)",
  "IRM (fragment, lésion du ligament fémoro-patellaire médial) | Fixation du fragment (vis résorbables ou sans tête), réparation ou reconstruction du ligament",
  DECUBITUS_DORSAL, None,
  "Arthroscopie : bilan, ablation des petits fragments libres | Fragment volumineux avec os : arthrotomie, fixation par vis enfouies | Réparation du ligament fémoro-patellaire médial à son insertion fémorale (ancres), ou reconstruction par le gracile si récidive | Gestes osseux associés selon les facteurs d'instabilité",
  "Attelle, flexion progressive",
  "Récidive | Raideur | Arthrose fémoro-patellaire | Fracture de la patella (tunnels)")

F('t-plateau-medial', 'Fracture du plateau tibial médial (voie postéro-médiale)', 'genou', 'Fracture des plateaux tibiaux',
  "Fracture du plateau médial (Schatzker IV), souvent fracture-luxation à haut risque ligamentaire et vasculaire | Fragment postéro-médial des fractures bicondylaires",
  "Scanner, IRM ; pouls et index de pression systolique | Plaque de soutien postéro-médiale",
  "Décubitus dorsal, hanche en rotation externe et genou fléchi (ou décubitus ventral)", None,
  "Incision le long du bord postéro-médial du tibia | Intervalle entre le chef médial du gastrocnémien (en arrière) et la patte d'oie (en avant) ; nerf et veine saphènes protégés | Réduction du fragment postéro-médial sur la scopie de profil | Plaque de soutien en position anti-glissement, vis dans le fragment",
  "Décharge 8 semaines, mobilisation précoce",
  "Lésion vasculaire méconnue (poplitée) | Perte de réduction en varus | Lésion du nerf saphène")

F('t-plateau-posterieur', 'Fragment postérieur du plateau tibial (voie postérieure)', 'genou', 'Fracture des plateaux tibiaux',
  "Fragment postéro-latéral ou postéro-médial non accessible par voie antérieure | Fracture-luxation postérieure du plateau",
  "Scanner 3D | Voie postérieure de Lobenhoffer (postéro-médiale) ou postéro-latérale (Frosch, ostéotomie de la fibula)",
  VENTRAL, None,
  "Décubitus ventral | Voie de Lobenhoffer : intervalle entre le chef médial du gastrocnémien et le semi-membraneux, désinsertion du poplité | Pédicule poplité protégé en dehors, sous le gastrocnémien | Réduction, plaque de soutien postérieure | Postéro-latéral : le nerf fibulaire commun est repéré et protégé",
  "Décharge 8 semaines",
  "Lésion vasculaire poplitée | Lésion du nerf fibulaire commun | Raideur en extension")

F('t-plateau-arthroscopie', 'Fracture du plateau tibial sous arthroscopie', 'genou', 'Fracture des plateaux tibiaux',
  "Fracture par enfoncement pur (Schatzker III) ou séparation-enfoncement peu comminutive | Bilan et traitement des lésions associées (ménisques, ligaments)",
  "Scanner | Arthroscopie à basse pression (risque de syndrome des loges), vis percutanées, comblement",
  DECUBITUS_DORSAL, None,
  "Arthroscopie : lavage de l'hémarthrose, bilan du ménisque | Fenêtre corticale métaphysaire, impacteur sous contrôle scopique et arthroscopique pour relever l'enfoncement | Comblement (substitut osseux) | Vis percutanées sous-chondrales en radeau | Suture ou régularisation méniscale",
  "Décharge 6 à 8 semaines, mobilisation précoce ; surveiller les loges",
  "Syndrome des loges (extravasation du liquide) | Affaissement secondaire | Arthrose")

F('t-fixateur-genou', 'Fixateur externe pontant le genou', 'genou', 'Fracture des plateaux tibiaux',
  "Fracture complexe du plateau ou du fémur distal avec parties molles en souffrance (temps 1 avant l'ostéosynthèse) | Luxation du genou instable, réparation vasculaire",
  "Fiches fémorales antéro-latérales et tibiales antéro-médiales, loin des futures voies d'abord | Montage en légère flexion",
  DECUBITUS_DORSAL, None,
  "Deux fiches fémorales (antéro-latérales, au-dessus du cul-de-sac sous-quadricipital) et deux tibiales (antéro-médiales, sous la zone de fracture et des futures plaques) | Traction pour réaligner et ligamentotaxis | Barres et rotules, genou à 10-20° de flexion | Contrôle scopique ; scanner après la mise en place",
  "Soins de fiches, surélévation ; ostéosynthèse quand la peau le permet",
  "Infection sur fiches (et risque de contamination de la future ostéosynthèse) | Raideur | Perte de réduction")

F('t-epines-tibiales', 'Avulsion des épines tibiales (ligament croisé antérieur)', 'genou', 'Lésion ligamentaire avec avulsion osseuse',
  "Fracture-avulsion des épines tibiales déplacée (Meyers et McKeever II non réductible, III, IV), surtout chez l'enfant et l'adolescent",
  "Radiographies, scanner ou IRM (incarcération du ménisque ou du ligament intermeniscal) | Fixation arthroscopique par fils (tirés en trans-osseux) ou vis (en épargnant le cartilage de croissance)",
  DECUBITUS_DORSAL, None,
  "Arthroscopie, lavage, libération de l'incarcération (ligament intermeniscal, corne méniscale) | Réduction du fragment avec un crochet | Fils passés dans la base du ligament croisé et tirés dans deux tunnels tibiaux, noués sur un pont osseux ; ou vis canulée | Contrôle de la réduction et de la stabilité",
  "Attelle, flexion progressive limitée, rééducation",
  "Raideur (arthrofibrose) | Laxité résiduelle | Atteinte du cartilage de croissance")

F('t-avulsion-lcp', 'Avulsion osseuse du ligament croisé postérieur', 'genou', 'Lésion ligamentaire avec avulsion osseuse',
  "Avulsion de l'insertion tibiale du ligament croisé postérieur déplacée",
  "Radiographie de profil, scanner, IRM | Vis (± rondelle) ou fils, par voie postérieure ou arthroscopique",
  VENTRAL, None,
  "Décubitus ventral, voie postéro-médiale (Burks) entre le chef médial du gastrocnémien et le semi-membraneux | Gastrocnémien récliné en dehors avec le pédicule poplité | Capsulotomie postérieure, réduction du fragment | Vis à spongieux et rondelle, ou fils trans-osseux",
  "Attelle en extension avec appui sous le mollet (empêche le tiroir postérieur), rééducation",
  "Lésion vasculaire poplitée | Laxité postérieure résiduelle | Raideur")

F('t-luxation-genou', 'Luxation du genou : prise en charge chirurgicale', 'genou', 'Luxation du genou',
  "Luxation du genou (lésion d'au moins deux ligaments) : urgence vasculaire (artère poplitée) | Réparation ligamentaire précoce (avant 3 semaines) des lésions périphériques et avulsions",
  "Réduction immédiate, pouls et index de pression systolique (angio-scanner si < 0,9) | IRM | Fixateur pontant si instable ou réparation vasculaire",
  DECUBITUS_DORSAL, None,
  "Urgence : réduction, revascularisation (pontage par chirurgien vasculaire), aponévrotomie, fixateur externe | Différé : réparation des structures périphériques (coin postéro-latéral, plan médial) et reconstruction des ligaments croisés (greffes) | Nerf fibulaire commun exploré si atteinte postéro-latérale",
  "Attelle articulée, rééducation longue",
  "Ischémie, amputation | Paralysie du nerf fibulaire commun | Raideur | Laxité résiduelle")

F('t-tta-ado', 'Fracture de la tubérosité tibiale antérieure (adolescent)', 'genou', 'Fracture de la tubérosité tibiale',
  "Fracture-avulsion déplacée de la tubérosité tibiale chez l'adolescent en fin de croissance (types Ogden II et III ; III = articulaire)",
  "Radiographie de profil, scanner si articulaire | Vis à spongieux de traction (± rondelle), parallèles au cartilage de croissance proche de sa fermeture",
  DECUBITUS_DORSAL, None,
  "Incision antérieure | Nettoyage du foyer (périoste interposé), contrôle articulaire si type III | Réduction, 2 ou 3 vis de traction d'avant en arrière | Suture du périoste et des ailerons | Surveiller le syndrome des loges (artère récurrente tibiale antérieure)",
  "Attelle 4 à 6 semaines",
  "Syndrome des loges | Genu recurvatum (épiphysiodèse antérieure) | Gêne des vis")

F('t-tibia-plaque-ouverte', 'Plaque du tibia à ciel ouvert', 'jambe', 'Fracture de la diaphyse tibiale',
  "Fracture simple du tibia distal ou proximal avec trait articulaire ou extension métaphysaire nécessitant une réduction anatomique | Contre-indication à l'enclouage",
  "Respect des parties molles (attendre la fonte de l'œdème) | Plaque anatomique médiale ou antéro-latérale",
  DECUBITUS_DORSAL, None,
  "Incision évitant la crête tibiale (antéro-latérale pour une plaque latérale) | Dépériostage limité au foyer | Réduction anatomique, vis de traction | Plaque de neutralisation ou compression ; fermeture sans tension",
  "Appui partiel 6 à 8 semaines",
  "Nécrose cutanée, exposition de la plaque | Infection | Pseudarthrose")

F('t-jambe-ouverte', 'Fracture ouverte de jambe : parage et couverture', 'jambe', 'Fracture ouverte',
  "Fracture ouverte du tibia de type II ou III de Gustilo | Perte de substance cutanée exposant l'os ou le matériel",
  "Antibiothérapie précoce (dans l'heure), prévention antitétanique | Plan conjoint orthopédiste-plasticien : stabilisation (fixateur ou clou) et couverture dans la semaine (« fix and flap ») | Choix du lambeau selon le siège : gastrocnémien (tiers proximal), soléaire (tiers moyen), lambeau libre ou perforant (tiers distal)",
  DECUBITUS_DORSAL, None,
  "Parage : excision des tissus dévitalisés, lavage abondant à basse pression | Stabilisation (fixateur provisoire ou clou si contamination faible) | Pression négative en attendant la couverture | Couverture par lambeau musculaire ou fascio-cutané, greffe de peau",
  "Surveillance du lambeau, antibiothérapie adaptée",
  "Infection, ostéite | Nécrose du lambeau | Pseudarthrose | Amputation secondaire")

F('t-ecmes-tibia', 'Embrochage élastique du tibia (enfant)', 'jambe', 'Fracture de la diaphyse tibiale',
  "Fracture diaphysaire instable du tibia de l'enfant, irréductible ou instable sous plâtre, fracture ouverte",
  "Deux broches élastiques (40 % du canal chacune)",
  DECUBITUS_DORSAL, None,
  "Entrées métaphysaires proximales médiale et latérale, en arrière de la tubérosité tibiale et sous le cartilage de croissance | Broches pré-cintrées, réduction et passage du foyer | Contrôle de l'axe (tendance au valgus) | Extrémités coupées courtes",
  "Botte de protection quelques semaines ; ablation des broches à 4-6 mois",
  "Cal vicieux en valgus ou recurvatum | Irritation cutanée | Syndrome des loges")
