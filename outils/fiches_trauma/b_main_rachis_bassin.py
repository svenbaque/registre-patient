from base import F, MS_TABLE, DECUBITUS_DORSAL, VENTRAL, TABLE_ORTHO

F('t-metacarpien', 'Ostéosynthèse des métacarpiens', 'main', 'Fracture des métacarpiens',
  "Fracture avec trouble de rotation (chevauchement des doigts en flexion), raccourcissement > 5 mm, bascule excessive | Fractures multiples, fracture ouverte | Col du 5e métacarpien : bascule > 40-50° gênante",
  "Radiographies face, profil et 3/4 | Broches (embrochage centromédullaire, en bouquet, transversal) ou plaque/vis 1,5-2 mm",
  MS_TABLE, None,
  "# Embrochage centromédullaire (col du 5e) | Entrée à la base du métacarpien, broches pré-cintrées, réduction de la tête par la manœuvre de Jahss | # Plaque | Voie dorsale entre deux métacarpiens, entre les tendons extenseurs ; décoller l'interosseux | Plaque dorsale, 4 corticales de part et d'autre ; vis seules si trait spiroïde long | Contrôle clinique de la rotation : doigts fléchis convergeant vers le scaphoïde",
  "Mobilisation précoce (syndactylie), attelle de protection",
  "Trouble de rotation | Adhérences des extenseurs | Raideur | Pseudarthrose")

F('t-bennett', 'Fracture de la base du 1er métacarpien (Bennett, Rolando)', 'main', 'Fracture de la base du premier métacarpien',
  "Fracture articulaire déplacée de la base du M1 (Bennett : fragment antéro-médial ; Rolando : en T ou en Y)",
  "Radiographies de Kapandji (face et profil vrais du trapézo-métacarpien), scanner pour Rolando | Brochage percutané (Iselin) ou vissage à ciel ouvert",
  MS_TABLE, None,
  "Réduction : traction, abduction et pronation du M1, pression sur la base | Bennett : broche M1-M2 ou M1-trapèze en percutané, ou vis par une voie de Wagner | Rolando : plaque en T ou fixateur externe si comminution",
  "Attelle prenant le pouce 4 à 6 semaines",
  "Arthrose trapézo-métacarpienne | Déplacement secondaire | Lésion du rameau sensitif du nerf radial")

F('t-flechisseurs', 'Réparation des tendons fléchisseurs', 'main', 'Plaie des tendons fléchisseurs',
  "Section complète ou de plus de 50 % d'un tendon fléchisseur (zones I à V) | À réparer dans les jours qui suivent la plaie",
  "Examen du doigt (fléchisseur profond / superficiel séparément), sensibilité des pédicules digitaux | Fil 3/0 ou 4/0 pour les sutures à 4 ou 6 brins",
  MS_TABLE, None,
  "Voie de Bruner prolongeant la plaie | Ouverture de la gaine dans les zones de poulies cruciformes, respect de A2 et A4 | Récupération du bout proximal (flexion du poignet, traite, contre-incision) | Suture centrale à 4 ou 6 brins (Adelaide, M-Tang), puis surjet épitendineux | Vérifier le glissement sans accrochage | Réparation des nerfs digitaux au microscope",
  "Orthèse dorsale, rééducation active précoce protégée (protocole de Saint-Antoine, Kleinert…)",
  "Rupture de la suture | Adhérences, raideur | Effet de corde d'arc (poulies)")

F('t-rachis-percutane', 'Ostéosynthèse percutanée du rachis thoraco-lombaire', 'rachis', 'Fracture thoraco-lombaire',
  "Fracture instable sans déficit neurologique (type A3-A4 ou B de la classification AO Spine) | Patient polytraumatisé, ostéoporose (avec cimentation)",
  "Scanner et IRM (complexe ligamentaire postérieur) | Vis pédiculaires percutanées un ou deux niveaux au-dessus et au-dessous, ± vis dans la vertèbre fracturée",
  VENTRAL, None,
  "Repérage scopique de face (pédicules symétriques, épineuse centrée) et de profil | Trocarts au bord latéral du pédicule, progression sans franchir le mur médial avant d'avoir passé le mur postérieur | Broches-guides, vis canulées, tiges passées en sous-aponévrotique | Réduction par lordose (ligamentotaxis) puis serrage",
  "Lever précoce sans corset selon la stabilité | Ablation du matériel possible à 1 an",
  "Mauvaise position de vis (racine, canal) | Perte de correction | Infection")

F('t-rachis-arthrodese', 'Arthrodèse postérieure et décompression du rachis', 'rachis', 'Fracture thoraco-lombaire',
  "Fracture avec déficit neurologique et compression canalaire | Lésion disco-ligamentaire (type B, C) | Fracture-luxation",
  "Scanner, IRM | Voie postérieure médiane, vis pédiculaires, laminectomie, ± greffe",
  VENTRAL, None,
  "Voie médiane, désinsertion sous-périostée des muscles paravertébraux | Vis pédiculaires (repères anatomiques + scopie) | Laminectomie de décompression, libération des racines | Réduction, tiges, serrage ; décortication et greffe pour l'arthrodèse | Fermeture sur drain",
  "Lever selon l'état neurologique, rééducation",
  "Brèche durale | Aggravation neurologique | Infection | Pseudarthrose")

F('t-odontoide', 'Vissage antérieur de l’odontoïde', 'rachis', 'Fracture du rachis cervical',
  "Fracture de la base de l'odontoïde (type II d'Anderson-D'Alonzo) à trait oblique en bas et en arrière, réductible",
  "Scanner (orientation du trait), IRM du ligament transverse | Une ou deux vis canulées",
  "Décubitus dorsal, tête en extension dans une têtière, double amplificateur de brillance (face bouche ouverte et profil)", None,
  "Abord antérieur cervical de Smith-Robinson au niveau C5-C6 | Tunnel jusqu'au bord antéro-inférieur de C2 | Broche-guide dans l'axe de l'odontoïde jusqu'à sa pointe | Vis de traction canulée",
  "Collier cervical 6 à 8 semaines",
  "Lésion de l'œsophage ou du nerf laryngé récurrent | Pseudarthrose | Démontage")

F('t-sacro-iliaque', 'Vissage sacro-iliaque percutané', 'bassin', 'Fracture de l’anneau pelvien',
  "Disjonction sacro-iliaque, fracture du sacrum instable (lésion postérieure de l'anneau)",
  "Scanner ; vérifier la morphologie du sacrum (dysmorphie) et le couloir osseux de S1 et S2 | Vis canulées 7 mm",
  DECUBITUS_DORSAL, None,
  "Scopie en incidences de profil strict du sacrum, inlet et outlet | Point d'entrée sur la face latérale de l'ilium, dans le couloir sûr de S1 | Broche-guide jusqu'au corps de S1 sans quitter le couloir (racine L5 en avant, foramen S1 en bas) | Vis de compression (disjonction) ou de position (fracture du sacrum)",
  "Appui selon la stabilité de l'anneau antérieur",
  "Lésion de la racine L5 ou S1 | Lésion vasculaire | Mauvaise position de vis")

F('t-symphyse', 'Ostéosynthèse de la symphyse pubienne', 'bassin', 'Fracture de l’anneau pelvien',
  "Disjonction de la symphyse de plus de 2,5 cm (open-book) | Lésion antérieure de l'anneau associée à une lésion postérieure",
  "Radiographies inlet et outlet, scanner | Plaque de symphyse 3,5 mm, ± fixation postérieure",
  DECUBITUS_DORSAL, None,
  "Incision de Pfannenstiel, ouverture de la ligne blanche | Espace pré-vésical (Retzius) ; vessie protégée par une valve | Réduction au davier à pointes ou à vis | Plaque sur le bord supérieur du pubis, vis longues dans les branches",
  "Appui selon la lésion postérieure", 
  "Lésion de la vessie | Démontage | Infection, hématome")

F('t-fixateur-bassin', 'Fixateur externe pelvien (damage control)', 'bassin', 'Fracture de l’anneau pelvien',
  "Fracture de l'anneau instable avec instabilité hémodynamique, en urgence (avec ceinture pelvienne et embolisation si besoin)",
  "Fiches supra-acétabulaires ou dans la crête iliaque",
  DECUBITUS_DORSAL, None,
  "Fiches dans la crête iliaque (2 de chaque côté) ou supra-acétabulaires sous scopie | Réduction de l'anneau par rotation interne des hémi-bassins, montage antérieur | Le fixateur réduit le volume pelvien mais ne contrôle pas l'arrière",
  "Relais par ostéosynthèse définitive quand l'état le permet",
  "Infection sur fiches | Lésion du nerf cutané latéral de la cuisse | Perte de réduction")

F('t-cotyle-posterieur', 'Ostéosynthèse de la paroi postérieure du cotyle', 'bassin', 'Fracture du cotyle',
  "Fracture de la paroi postérieure avec instabilité de la hanche ou incarcération | Fracture-luxation postérieure",
  "Radiographies (face, obliques alaire et obturatrice), scanner | Réduire la luxation en urgence | Voie de Kocher-Langenbeck, plaque de reconstruction et vis",
  "Décubitus ventral ou latéral, genou fléchi (détendre le nerf sciatique)", None,
  "Voie de Kocher-Langenbeck : dissociation du grand fessier, section des pelvi-trochantériens à distance de l'insertion (protéger l'artère circonflexe médiale) | Nerf sciatique protégé | Réduction des fragments marginaux impactés, retrait des fragments intra-articulaires | Vis de traction puis plaque de soutien courbée sur la colonne postérieure",
  "Décharge 6 à 8 semaines",
  "Lésion du nerf sciatique | Ossifications hétérotopiques | Nécrose de la tête fémorale | Arthrose post-traumatique")

F('t-cotyle-anterieur', 'Ostéosynthèse de la colonne antérieure du cotyle (Stoppa)', 'bassin', 'Fracture du cotyle',
  "Fracture de la colonne antérieure, transversale, des deux colonnes, enfoncement de la lame quadrilatère (souvent chez le sujet âgé)",
  "Scanner 3D | Voie de Stoppa modifiée ± fenêtre latérale de la voie ilio-inguinale | Plaque infra-pectinéale ou de soutien de la lame quadrilatère",
  DECUBITUS_DORSAL, None,
  "Opérateur du côté opposé, abord par une incision médiane ou de Pfannenstiel | Rétraction des droits de l'abdomen, espace de Retzius | Ligature de la corona mortis | Exposition de la ligne innominée et de la lame quadrilatère ; protection du nerf obturateur | Réduction, plaque infra-pectinéale vissée au-dessus du cotyle (vis hors articulation)",
  "Décharge 6 à 8 semaines",
  "Hémorragie (corona mortis, vaisseaux iliaques) | Lésion du nerf obturateur | Hernie | Arthrose")
