# Fiches de traumatologie — pied et gestes communs (compléments validés le 2026-11-30).
from base import F, DECUBITUS_DORSAL, VENTRAL, LATERAL

F('t-talus-corps', 'Fracture du corps du talus', 'pied', 'Fracture du talus',
  "Fracture déplacée du corps du talus (trait dans le dôme) : réduction anatomique",
  "Scanner | Accès au dôme : ostéotomie de la malléole médiale (pré-percée), ou voie postérieure | Vis sans tête enfouies",
  DECUBITUS_DORSAL, None,
  "Voie antéro-médiale prolongée par une ostéotomie en chevron de la malléole médiale, pré-percée pour la refixation | Exposition du dôme, réduction des fragments, vis enfouies sous le cartilage | Refixation de la malléole (2 vis)",
  "Décharge 10 à 12 semaines",
  "Nécrose du talus | Arthrose talo-crurale et sous-talienne | Pseudarthrose de l'ostéotomie")

F('t-talus-processus', 'Fracture des processus latéral et postérieur du talus', 'pied', 'Fracture du talus',
  "Fracture du processus latéral (« snowboarder's fracture ») ou du processus postérieur, déplacée, avec un fragment assez gros pour être fixé ; sinon excision",
  "Scanner indispensable (souvent invisible sur les radiographies) | Vis de 2 à 3 mm ou excision",
  "Décubitus latéral (processus latéral) ou ventral (processus postérieur)", None,
  "Processus latéral : incision en regard du sinus du tarse, réduction, vis ; petits fragments excisés | Processus postérieur : voie postéro-médiale ou postéro-latérale, en protégeant le pédicule tibial postérieur et le long fléchisseur de l'hallux",
  "Décharge 6 semaines",
  "Arthrose sous-talienne | Pseudarthrose | Lésion du nerf sural ou du pédicule tibial postérieur")

F('t-luxation-subtalienne', 'Luxation sous-talienne et énucléation du talus', 'pied', 'Luxation du pied',
  "Luxation sous-talienne (médiale le plus souvent) ou énucléation totale du talus : réduction en urgence (souffrance cutanée)",
  "Radiographies, scanner après réduction (fractures associées) | Réduction fermée sous anesthésie ; ouverte si incarcération (tibial postérieur dans les luxations latérales, rétinaculum)",
  DECUBITUS_DORSAL, None,
  "Genou fléchi, traction sur le pied, accentuation de la déformation puis manœuvre inverse | Réduction ouverte si échec : libération de l'incarcération | Stabilisation par broches ou fixateur si instable ; énucléation : réimplantation du talus et fixation",
  "Botte 4 à 6 semaines",
  "Nécrose du talus (surtout énucléation) | Infection (luxations ouvertes) | Arthrose, raideur")

F('t-calc-etendue', 'Calcanéus par voie latérale étendue', 'pied', 'Fracture du calcanéus',
  "Fracture thalamique complexe (Sanders III-IV) nécessitant une exposition complète de la paroi latérale | Fracture ancienne en cours de consolidation",
  "Attendre la fonte de l'œdème (plis cutanés, 7-14 jours) | Contre-indications relatives : tabac, diabète, artériopathie | Plaque latérale anatomique",
  LATERAL, None,
  "Incision en L : branche verticale entre fibula et tendon calcanéen, branche horizontale à la limite de la peau plantaire | Lambeau de pleine épaisseur levé au ras de l'os avec les tendons fibulaires et le nerf sural, tenu par broches (« no touch ») | Réduction : tubérosité (broche de Schanz), thalamus relevé, processus antérieur | Plaque latérale, vis vers le sustentaculum | Fermeture en deux plans sur drain",
  "Décharge 10 à 12 semaines",
  "Nécrose du lambeau à l'angle, infection | Lésion du nerf sural | Arthrose sous-talienne")

F('t-calc-percutane', 'Calcanéus par vissage percutané', 'pied', 'Fracture du calcanéus',
  "Fracture extra-articulaire ou thalamique simple (Sanders II) réductible, patient à risque cutané",
  "Scanner | Réduction par broche de Schanz dans la tubérosité, vis canulées",
  LATERAL, None,
  "Broche de Schanz dans la tubérosité : traction, correction du varus et de la hauteur | Relèvement percutané du thalamus par un poinçon via le sinus du tarse | Vis de la tubérosité vers le sustentaculum et vers le processus antérieur, sous scopie (profil, Broden, axiale)",
  "Décharge 8 à 10 semaines",
  "Réduction imparfaite | Lésion du nerf sural | Arthrose sous-talienne")

F('t-tuberosite-calc', 'Avulsion de la tubérosité calcanéenne', 'pied', 'Fracture du calcanéus',
  "Fracture-avulsion « en bec » de la tubérosité (insertion du tendon calcanéen) : urgence cutanée (la peau postérieure est mise en tension par le fragment)",
  "Radiographie de profil | Réduction et fixation en urgence par vis de traction (± rondelle) ou haubanage",
  VENTRAL, None,
  "Pied en équin pour détendre le tendon calcanéen | Réduction percutanée ou par petite incision, broches | Vis de traction de la tubérosité vers la plante | Contrôle de la peau postérieure en fin d'intervention",
  "Botte en équin 6 semaines",
  "Nécrose cutanée postérieure | Démontage (os ostéoporotique) | Faiblesse du triceps")

F('t-arthrodese-subtalienne', 'Arthrodèse sous-talienne primaire', 'pied', 'Fracture du calcanéus',
  "Fracture thalamique très comminutive (Sanders IV) non reconstructible, dans le même temps que la reconstruction de la forme du calcanéus",
  "Scanner | Voie du sinus du tarse ou latérale | Vis de gros diamètre du calcanéus vers le talus",
  LATERAL, None,
  "Restaurer d'abord la hauteur, la longueur et l'axe du calcanéus (angle de Böhler, varus/valgus) | Avivement complet des surfaces sous-taliennes postérieures | Greffe (os local ou spongieux) | 2 vis du calcanéus au talus, sous scopie | Plaque de rappel si besoin",
  "Décharge 8 à 12 semaines",
  "Pseudarthrose | Cal vicieux en varus | Infection | Conflit fibulaire")

F('t-naviculaire', 'Fracture du naviculaire', 'pied', 'Fracture du médio-pied',
  "Fracture déplacée du corps du naviculaire (marche articulaire talo-naviculaire), fracture de la tubérosité déplacée (tibial postérieur)",
  "Scanner | Vis, mini-plaques, ± fixateur pontant ou greffe si comminution",
  DECUBITUS_DORSAL, None,
  "Voie dorso-médiale entre tibial antérieur et long extenseur de l'hallux | Réduction des fragments en préservant leurs attaches capsulaires | Vis de traction et plaque pontante talus-cunéiformes si comminution | Tubérosité : réinsertion du tibial postérieur",
  "Décharge 8 semaines",
  "Nécrose | Arthrose talo-naviculaire | Effondrement de l'arche médiale")

F('t-cuboide', 'Fracture du cuboïde (« casse-noix »)', 'pied', 'Fracture du médio-pied',
  "Fracture par compression du cuboïde avec raccourcissement de la colonne latérale du pied",
  "Scanner | Restauration de la longueur de la colonne latérale : distraction, greffe, plaque",
  DECUBITUS_DORSAL, None,
  "Voie latérale sur le cuboïde ; nerf sural et tendons fibulaires protégés | Distraction de la colonne latérale (distracteur ou fixateur entre calcanéus et 4e-5e métatarsiens) | Relèvement des surfaces articulaires, greffe | Plaque de pontage",
  "Décharge 6 à 8 semaines",
  "Pied plat et abductus (colonne latérale courte) | Arthrose calcanéo-cuboïdienne")

F('t-chopart', 'Lésion de Chopart', 'pied', 'Fracture du médio-pied',
  "Luxation ou fracture-luxation de l'articulation transverse du tarse (talo-naviculaire et calcanéo-cuboïdienne), souvent méconnue",
  "Scanner | Réduction et stabilisation : broches, vis, plaques pontantes ou fixateur externe",
  DECUBITUS_DORSAL, None,
  "Réduction fermée ou par voies dorso-médiale et latérale | Fixation de la colonne médiale (talo-naviculaire) puis latérale (calcanéo-cuboïdienne), en rétablissant leur longueur | Plaques pontantes ou broches temporaires",
  "Décharge 8 semaines",
  "Arthrose | Déformation du pied | Raideur")

F('t-lisfranc-arthrodese', 'Arthrodèse primaire de Lisfranc', 'pied', 'Lésion de Lisfranc',
  "Lésion de Lisfranc purement ligamentaire (meilleurs résultats que l'ostéosynthèse dans plusieurs études) | Lésion très comminutive des bases métatarsiennes",
  "Scanner | Arthrodèse des 1re, 2e (± 3e) cunéo-métatarsiennes ; rayons latéraux seulement brochés",
  DECUBITUS_DORSAL, None,
  "Voie dorsale entre long et court extenseurs de l'hallux | Avivement du cartilage des articulations cunéo-métatarsiennes médiales | Réduction (base de M2 dans sa mortaise) | Vis de compression croisées ou plaques dorsales, vis de Lisfranc | Broches pour les 4e et 5e rayons",
  "Décharge 6 à 8 semaines",
  "Pseudarthrose | Métatarsalgie de transfert | Lésion de l'artère dorsale du pied")

F('t-metatarsiens', 'Fractures des métatarsiens', 'pied', 'Fracture des métatarsiens',
  "Fracture déplacée dans le plan sagittal (tête ascensionnée ou abaissée : métatarsalgies) | Fractures multiples, fracture du 1er métatarsien déplacée",
  "Radiographies en charge si possible | Broches centromédullaires rétrogrades ou plaques dorsales (1er rayon, fractures multiples)",
  DECUBITUS_DORSAL, None,
  "Broche : introduite à la base de la phalange (pied en flexion dorsale), rétrograde dans le métatarsien jusqu'à sa base | Plaque : voie dorsale dans l'espace intermétatarsien, entre les tendons extenseurs | Rétablir la longueur et la hauteur de la tête",
  "Chaussure de décharge de l'avant-pied 6 semaines ; ablation des broches à 4-6 semaines",
  "Métatarsalgies de transfert | Cal vicieux | Infection sur broche")

F('t-hallux-orteils', 'Fractures et luxations de l’hallux et des orteils', 'pied', 'Fracture des phalanges et luxations',
  "Fracture articulaire déplacée de la phalange proximale de l'hallux | Luxation métatarso-phalangienne irréductible (incarcération des sésamoïdes ou de la plaque plantaire)",
  "Radiographies | Broches, vis, mini-plaques ; réduction ouverte des luxations irréductibles",
  DECUBITUS_DORSAL, None,
  "Hallux : voie médiale, réduction articulaire, vis ou mini-plaque | Luxation métatarso-phalangienne irréductible : voie dorsale, libération de la plaque plantaire incarcérée, réduction, broche temporaire | Orteils latéraux : réduction et syndactylie le plus souvent",
  "Chaussure de décharge 4 à 6 semaines",
  "Raideur de l'hallux, arthrose | Récidive de la luxation")

F('t-loges-pied', 'Syndrome des loges du pied', 'pied', 'Syndrome des loges',
  "Syndrome des loges du pied (écrasement, fracture du calcanéus ou de Lisfranc) : douleur, tension, pression intra-compartimentale élevée",
  "Ouvrir les 9 loges du pied | Mesure des pressions si doute",
  DECUBITUS_DORSAL, None,
  "Deux incisions dorsales (sur les 2e et 4e métatarsiens) : loges interosseuses et adductrice | Une incision médiale le long de l'arche : loges médiale, superficielle, latérale et calcanéenne (pédicule plantaire médial protégé) | Incisions laissées ouvertes ; stabilisation des fractures associées",
  "Fermeture différée ou greffe de peau",
  "Griffe des orteils, douleurs chroniques (séquelles d'ischémie) | Infection")

F('t-amputation', 'Amputation traumatique (trans-tibiale et pied)', 'jambe', 'Amputation',
  "Membre non viable ou non reconstructible (écrasement majeur, ischémie dépassée, infection incontrôlable) | Décision collégiale ; scores (MESS) seulement indicatifs",
  "Niveau le plus distal permettant un moignon solide et appareillable : trans-tibiale (idéalement 12-15 cm sous l'interligne), Chopart ou Lisfranc pour le pied | Souvent en deux temps (parage, puis fermeture)",
  DECUBITUS_DORSAL, None,
  "# Trans-tibiale | Lambeau postérieur long (gastrocnémien-soléaire), section du tibia biseautée en avant, fibula 1 à 2 cm plus courte | Nerfs tirés et sectionnés haut (névromes), ligature séparée des vaisseaux | Myodèse ou myoplastie, fermeture sans tension | # Pied | Lisfranc ou Chopart avec rééquilibrage tendineux (réinsertion du tibial antérieur, allongement du tendon calcanéen pour éviter l'équin)",
  "Pansement compressif, prévention du flessum du genou, appareillage précoce",
  "Infection, nécrose du lambeau | Névrome, douleur du membre fantôme | Équin (amputations du pied)")

F('t-infection-materiel', 'Infection sur matériel d’ostéosynthèse', 'general', 'Infection et pseudarthrose',
  "Infection du site opératoire avec matériel en place : précoce (moins de 3 semaines, matériel conservé si stable), retardée ou tardive (biofilm : ablation ou changement du matériel)",
  "Bilan : CRP, imagerie, ponction ; antibiothérapie seulement après les prélèvements | Stratégie : lavage-débridement avec conservation du matériel, ou ablation, ou changement (en un ou deux temps)",
  DECUBITUS_DORSAL, None,
  "Excision de la cicatrice et des tissus infectés, 5 prélèvements bactériologiques profonds (instruments différents) | Lavage abondant | Matériel stable et infection précoce : conservation ; sinon ablation, curetage du canal, stabilisation par fixateur ou nouveau matériel | Ciment ou billes aux antibiotiques, couverture par lambeau si besoin",
  "Antibiothérapie adaptée prolongée (souvent 6 à 12 semaines), avis de réunion pluridisciplinaire",
  "Récidive, ostéite chronique | Pseudarthrose | Amputation dans les cas extrêmes")

F('t-pseudarthrose-cal', 'Pseudarthrose et cal vicieux', 'general', 'Infection et pseudarthrose',
  "Pseudarthrose (absence de consolidation à 6-9 mois) : hypertrophique (défaut de stabilité), atrophique (défaut biologique), infectée | Cal vicieux symptomatique (axe, rotation, longueur)",
  "Bilan infectieux systématique, scanner | Pseudarthrose hypertrophique : stabiliser (changement de clou alésé, plaque de compression) ; atrophique : greffe (crête iliaque, technique de Masquelet si perte de substance) | Cal vicieux : ostéotomie planifiée (calques, scanner de rotation)",
  DECUBITUS_DORSAL, None,
  "Ablation du matériel, prélèvements | Avivement des berges jusqu'à l'os qui saigne, recanalisation du canal | Stabilisation rigide adaptée | Greffe spongieuse autologue (crête iliaque) ou membrane induite | Cal vicieux : ostéotomie, correction, ostéosynthèse",
  "Décharge selon le montage, suivi radiologique",
  "Échec de consolidation | Infection | Douleurs du site de prélèvement de la greffe")
