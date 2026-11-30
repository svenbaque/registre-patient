from base import F, DECUBITUS_DORSAL, VENTRAL, LATERAL

F('t-bimalleolaire', 'Ostéosynthèse bimalléolaire', 'cheville', 'Fracture de la cheville',
  "Fracture bimalléolaire ou équivalent (malléole latérale + rupture du ligament deltoïde), fracture déplacée de la malléole latérale avec bâillement médial",
  "Radiographies de face, mortaise et profil ; scanner si malléole postérieure | Malléole latérale : vis de traction + plaque tiers de tube ou plaque anatomique | Malléole médiale : 2 vis ou haubanage",
  DECUBITUS_DORSAL, None,
  "# Malléole latérale | Incision latérale (protéger le nerf fibulaire superficiel en haut), réduction de la longueur et de la rotation de la fibula | Vis de traction perpendiculaire au trait, plaque de neutralisation latérale ou postérieure (anti-glissement) | # Malléole médiale | Incision médiale (veine et nerf saphènes), nettoyage du périoste interposé | 2 vis à spongieux parallèles perpendiculaires au trait | # Contrôle | Test de la syndesmose (traction latérale de la fibula, rotation externe) sous scopie",
  "Botte ou attelle, décharge ou appui protégé 6 semaines selon la solidité",
  "Infection, nécrose cutanée (patient diabétique, fumeur) | Arthrose | Gêne du matériel | Lésion du nerf fibulaire superficiel")

F('t-syndesmose', 'Stabilisation de la syndesmose tibio-fibulaire', 'cheville', 'Fracture de la cheville',
  "Diastasis tibio-fibulaire après fixation des malléoles (fractures hautes de la fibula, Maisonneuve) | Test peropératoire positif",
  "Vis de syndesmose (1 ou 2, 3 ou 4 corticales) ou dispositif à bouton suturable | Scanner postopératoire conseillé",
  DECUBITUS_DORSAL, None,
  "Réduction de la fibula dans l'incisure tibiale sous contrôle de la vue ou de la scopie (pince de réduction dans l'axe) | Vis ou bouton 2 à 3 cm au-dessus de l'interligne, parallèle à l'interligne, orientée de 20 à 30° en avant | Contrôle comparatif de la réduction (scopie, scanner)",
  "Décharge 6 semaines ; ablation de la vis discutée",
  "Mauvaise réduction (cause principale d'arthrose) | Rupture de la vis | Synostose")

F('t-malleole-post', 'Ostéosynthèse de la malléole postérieure', 'cheville', 'Fracture de la cheville',
  "Fragment postérieur large (plus de 25 % de la surface) ou marche articulaire, instabilité de la syndesmose",
  "Scanner indispensable | Voie postéro-latérale (entre long fibulaire et long fléchisseur de l'hallux) | Plaque anti-glissement ou vis",
  VENTRAL, None,
  "Décubitus ventral, incision entre tendon calcanéen et fibula ; nerf sural protégé | Accès à la fibula (même voie) et au fragment postérieur | Réduction, vis postéro-antérieures ou plaque de soutien | Puis malléole latérale par la même voie",
  "Décharge 6 semaines",
  "Lésion du nerf sural | Nécrose cutanée | Arthrose")

F('t-pilon', 'Fracture du pilon tibial (en deux temps)', 'cheville', 'Fracture du pilon tibial',
  "Fracture articulaire de l'extrémité distale du tibia par compression axiale",
  "Temps 1 (urgence) : fixateur externe pontant tibio-calcanéen, ± ostéosynthèse de la fibula | Temps 2 (après fonte de l'œdème, plis cutanés revenus) : scanner, ostéosynthèse définitive",
  DECUBITUS_DORSAL, None,
  "Choix des voies selon le scanner (antéro-médiale, antéro-latérale, postéro-latérale), ponts cutanés d'au moins 7 cm | Reconstruction articulaire d'abord, rattachée au fragment intact (souvent postéro-latéral) | Comblement de l'impaction métaphysaire | Plaque de soutien à faible profil, montage en pont sur la métaphyse",
  "Décharge 10 à 12 semaines",
  "Complications cutanées et infection (fréquentes) | Arthrose précoce | Pseudarthrose | Cal vicieux")

F('t-achille', 'Suture du tendon calcanéen (Achille)', 'cheville', 'Rupture du tendon calcanéen',
  "Rupture aiguë chez le patient actif, sportif (alternative : traitement fonctionnel)",
  "Diagnostic clinique (test de Thompson), échographie | Suture percutanée ou mini-invasive, ou à ciel ouvert",
  VENTRAL, None,
  "Décubitus ventral, pieds en bout de table (comparer la tension au côté sain) | Incision postéro-médiale (nerf sural en latéral) | Suture des moignons (fils de Krackow ou Bunnell) en équin modéré | Suture du paratendon",
  "Botte en équin dégressif 6 à 8 semaines, puis rééducation",
  "Rerupture | Lésion du nerf sural | Problèmes cicatriciels")

F('t-talus', 'Vissage du col du talus', 'pied', 'Fracture du talus',
  "Fracture déplacée du col du talus (Hawkins II-IV) : urgence relative (risque de nécrose et de souffrance cutanée)",
  "Scanner | Double abord antéro-médial et antéro-latéral pour juger la réduction | Vis à compression ou de position (comminution médiale), mini-plaque",
  DECUBITUS_DORSAL, None,
  "Réduction de la luxation éventuelle en urgence | Abord antéro-médial (entre tibial antérieur et tibial postérieur) et antéro-latéral | Réduction anatomique, contrôle des deux corticales (éviter le varus) | Vis d'avant en arrière ou de postérieur vers l'avant",
  "Décharge 8 à 12 semaines ; surveiller le signe de Hawkins (radiotransparence sous-chondrale à 6-8 semaines : bon signe)",
  "Nécrose du corps du talus | Arthrose sous-talienne ou talo-crurale | Cal vicieux en varus")

F('t-calcaneus', 'Ostéosynthèse du calcanéus par le sinus du tarse', 'pied', 'Fracture du calcanéus',
  "Fracture thalamique déplacée (Sanders II-III), perte de hauteur (angle de Böhler effondré), élargissement",
  "Scanner (coupes de Sanders) | Voie du sinus du tarse (mini-invasive) ou voie latérale étendue | Attendre la fonte de l'œdème (plis cutanés)",
  LATERAL, None,
  "Restaurer la longueur, la hauteur et l'axe de la tubérosité (broche de Schanz) | Relèvement du thalamus enfoncé sous contrôle de la vue, fixation sur le fragment sustentaculaire | Plaque du sinus du tarse ou plaque latérale, vis vers le sustentaculum tali | Voie étendue : lambeau de pleine épaisseur, « no touch »",
  "Décharge 8 à 12 semaines, mobilisation de la cheville précoce",
  "Complications cutanées et infection (voie étendue) | Arthrose sous-talienne | Conflit fibulaire | Lésion du nerf sural")

F('t-lisfranc', 'Ostéosynthèse de l’articulation de Lisfranc', 'pied', 'Lésion de Lisfranc',
  "Entorse grave ou fracture-luxation tarso-métatarsienne déplacée (diastasis M1-M2 > 2 mm)",
  "Radiographies en charge si possible, scanner | Vis, plaques dorsales pontantes, broches pour les rayons latéraux | Arthrodèse primaire des colonnes médiales si lésion purement ligamentaire",
  DECUBITUS_DORSAL, None,
  "Incision dorsale entre long et court extenseurs de l'hallux ; paquet pédieux et nerf fibulaire profond réclinés | Réduction de dedans en dehors : 1re cunéo-métatarsienne, puis base de M2 (davier) | Vis de Lisfranc (cunéiforme médial vers M2), vis ou plaques des 1re et 2e articulations | Broches pour les 4e et 5e rayons (mobiles)",
  "Décharge 6 à 8 semaines",
  "Arthrose tarso-métatarsienne | Diastasis résiduel | Lésion de l'artère dorsale du pied")

F('t-m5', 'Vissage de la base du 5e métatarsien', 'pied', 'Fracture des métatarsiens',
  "Fracture de la zone 2 (Jones) chez le sportif, pseudarthrose de la zone 2 ou 3 | Avulsion de la styloïde déplacée",
  "Radiographies 3/4 du pied | Vis canulée intra-médullaire (4,5 mm ou plus)",
  DECUBITUS_DORSAL, None,
  "Incision proximale à la base de la styloïde (nerf sural) | Broche-guide dans l'axe du canal, point d'entrée « haut et en dedans » | Forage, vis la plus large possible sans dépasser la courbure de la diaphyse",
  "Chaussure de décharge, reprise sportive après consolidation",
  "Pseudarthrose, refracture | Lésion du nerf sural | Fracture iatrogène de la corticale médiale")

F('t-fracture-ouverte', 'Parage d’une fracture ouverte', 'general', 'Fractures ouvertes',
  "Toute fracture ouverte (classification de Gustilo-Anderson) : antibiothérapie précoce, prévention antitétanique, parage dans les heures qui suivent",
  "Photographie de la plaie, vérification vasculo-nerveuse | Stabilisation adaptée : fixateur externe (damage control) ou ostéosynthèse interne si plaie propre | Prévoir une couverture précoce (chirurgien plasticien)",
  DECUBITUS_DORSAL, None,
  "Lavage abondant à basse pression | Agrandissement de la plaie dans l'axe du membre | Excision de tous les tissus dévitalisés : peau, muscle (couleur, consistance, contractilité, saignement), fragments osseux libres | Stabilisation | Fermeture sans tension ou pansement à pression négative ; reprise (second look) à 48-72 h",
  "Antibiothérapie adaptée au type, couverture cutanée avant J7 si possible",
  "Infection, ostéite | Pseudarthrose | Nécrose cutanée | Amputation dans les formes graves (IIIC)")

F('t-ablation-materiel', 'Ablation de matériel d’ostéosynthèse', 'general', 'Ablation de matériel',
  "Matériel gênant, infection, avant une nouvelle chirurgie | Pas d'ablation systématique chez l'adulte",
  "Compte rendu opératoire initial (type de matériel, tournevis adapté) | Prévoir un set d'extraction pour vis cassées ou foirées",
  DECUBITUS_DORSAL, None,
  "Reprise de l'ancienne cicatrice | Repérage du matériel (scopie) | Nettoyage des têtes de vis, tournevis adapté bien engagé | Vis verrouillées bloquées : déverrouiller les autres d'abord, extracteurs coniques | Contrôle scopique final",
  "Protection du membre : risque de fracture itérative dans les semaines qui suivent (trous de vis)",
  "Fracture itérative | Vis cassée ou impossible à retirer | Lésion nerveuse (cicatrice adhérente)")
