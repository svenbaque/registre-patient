# Fiches de traumatologie — bassin et cotyle (compléments validés par Sven le 2026-11-30).
from base import F, DECUBITUS_DORSAL, VENTRAL, LATERAL

F('t-vis-branche-pubienne', 'Vissage percutané de la branche pubienne', 'bassin', 'Fracture de l’anneau pelvien',
  "Fracture de la branche ilio-pubienne (supérieure) participant à l'instabilité de l'anneau | Complément antérieur d'une fixation postérieure, sujet âgé (abord limité)",
  "Scanner : vérifier le couloir osseux de la branche (diamètre, courbure) | Vis canulée 6,5 à 7,3 mm, rétrograde (depuis le tubercule pubien) ou antérograde (depuis la région supra-acétabulaire)",
  DECUBITUS_DORSAL, None,
  "Scopie en incidences obturatrice-outlet et alaire-inlet pour suivre la broche dans le couloir | Petite incision en regard du tubercule pubien controlatéral au cordon spermatique ou au ligament rond, protégés | Broche-guide progressant dans la branche, sans pénétrer l'articulation de la hanche (contrôle en incidence obturatrice) | Mesure, forage, vis",
  "Appui selon la stabilité postérieure",
  "Pénétration articulaire de la hanche | Lésion vasculaire (vaisseaux iliaques externes, corona mortis) | Mauvaise position, démontage")

F('t-plaques-si-ant', 'Plaques sacro-iliaques par voie antérieure', 'bassin', 'Fracture de l’anneau pelvien',
  "Disjonction sacro-iliaque irréductible à foyer fermé | Couloir de vissage insuffisant (dysmorphie sacrée) | Fracture iliaque associée accessible par la même voie",
  "Scanner | Voie ilio-inguinale (fenêtre latérale) ou voie antérieure de la sacro-iliaque | Deux plaques courtes à angle, une vis dans l'aileron sacré",
  DECUBITUS_DORSAL, None,
  "Incision le long de la crête iliaque, désinsertion de l'iliaque en sous-périosté jusqu'à l'articulation | Racine L5 à 1,5-2 cm en dedans de l'articulation, sur l'aileron : ne pas la dépasser | Réduction par manœuvre sur l'aile (broche de Schanz), davier | Deux plaques perpendiculaires, une vis dans le sacre (près de l'articulation), deux dans l'ilium",
  "Décharge 6 à 8 semaines côté atteint",
  "Lésion de la racine L5 | Saignement (vaisseaux ilio-lombaires) | Lésion du nerf cutané latéral de la cuisse")

F('t-lombo-pelvien', 'Fixation lombo-pelvienne (fracture du sacrum instable)', 'bassin', 'Fracture du sacrum',
  "Fracture verticale instable du sacrum, fracture en U ou en H (dissociation spino-pelvienne), souvent après chute de grande hauteur | Compression radiculaire nécessitant une décompression",
  "Scanner et IRM | Vis pédiculaires L4-L5 et vis iliaques, ± vis sacro-iliaques (montage triangulaire)",
  VENTRAL, None,
  "Voie médiane lombo-sacrée (ou deux voies paramédianes) | Vis pédiculaires L4 et L5, vis iliaques depuis l'épine iliaque postéro-supérieure vers le dessus de la grande échancrure ischiatique | Réduction de la translation verticale par distraction | Tiges reliant le rachis au bassin ; vis sacro-iliaque en complément | Décompression des racines sacrées si déficit",
  "Appui précoce possible avec ce montage",
  "Infection, problèmes cicatriciels (zone sacrée) | Saillie des vis iliaques | Lésion radiculaire | Démontage")

F('t-aile-iliaque', 'Ostéosynthèse de l’aile iliaque', 'bassin', 'Fracture de l’anneau pelvien',
  "Fracture de l'aile iliaque déplacée (fracture de Duverney) | Fracture-luxation en croissant (crescent fracture) de la sacro-iliaque",
  "Scanner | Voie le long de la crête iliaque (fenêtre latérale de l'ilio-inguinale) ou postérieure selon le fragment",
  DECUBITUS_DORSAL, None,
  "Incision le long de la crête, désinsertion de l'iliaque (face interne) ou des fessiers (face externe) | Réduction (davier, broches de Schanz) | Vis de traction entre les deux tables, le long de la crête ou au-dessus de l'échancrure | Plaque de reconstruction sur la crête ou la ligne arquée",
  "Appui selon les lésions associées",
  "Lésion du nerf cutané latéral de la cuisse | Hématome, infection | Hernie à travers la paroi (rare)")

F('t-cotyle-colonne-post', 'Ostéosynthèse de la colonne postérieure du cotyle', 'bassin', 'Fracture du cotyle',
  "Fracture déplacée de la colonne postérieure (avec ou sans paroi postérieure)",
  "Radiographies (face, obliques alaire et obturatrice), scanner 3D | Voie de Kocher-Langenbeck, plaque de reconstruction",
  "Décubitus ventral (facilite la réduction) ou latéral, genou fléchi et hanche en extension pour détendre le nerf sciatique", None,
  "Voie de Kocher-Langenbeck ; section des pelvi-trochantériens à distance de l'insertion (artère circonflexe médiale) | Exposition de la grande échancrure et de l'ischion ; nerf sciatique protégé, pas d'écarteur dans la petite échancrure | Réduction par broche de Schanz dans l'ischion et davier à travers la grande échancrure | Vis de traction puis plaque de reconstruction de l'ischion au-dessus du cotyle",
  "Décharge 8 à 12 semaines",
  "Lésion du nerf sciatique | Ossifications hétérotopiques | Nécrose de la tête | Arthrose")

F('t-cotyle-transverse', 'Fracture transversale ou en T du cotyle', 'bassin', 'Fracture du cotyle',
  "Fracture transversale déplacée, en T, transversale + paroi postérieure",
  "Scanner 3D | Voie selon le déplacement dominant : Kocher-Langenbeck (déplacement postérieur), ilio-inguinale ou Stoppa (antérieur), parfois deux voies",
  "Décubitus ventral ou latéral (voie postérieure), dorsal (voie antérieure)", None,
  "Réduction de la colonne la plus déplacée d'abord | Davier à travers la grande échancrure (voie postérieure), palpation de la surface quadrilatère | Plaque postérieure + vis de colonne antérieure (vis « longue » depuis la face externe) pour fixer l'autre colonne | En T : contrôle séparé des deux colonnes",
  "Décharge 8 à 12 semaines",
  "Réduction imparfaite (arthrose) | Lésion du nerf sciatique | Vis intra-articulaire | Ossifications hétérotopiques")

F('t-cotyle-deux-colonnes', 'Fracture des deux colonnes du cotyle', 'bassin', 'Fracture du cotyle',
  "Fracture des deux colonnes déplacée (signe de l'éperon) chez le patient capable de rééducation",
  "Scanner 3D | Voie ilio-inguinale ou Stoppa + fenêtre latérale, ± voie postérieure | Plaques supra- et infra-pectinéales, vis de colonne postérieure",
  DECUBITUS_DORSAL, None,
  "Réduction de proche en proche, de la périphérie (aile iliaque) vers l'articulation | Fixation de l'aile à l'ilium intact, puis de la colonne antérieure | Colonne postérieure réduite par la fenêtre médiale (lame quadrilatère), fixée par vis depuis le bord pelvien | Contrôle scopique (obliques alaire et obturatrice)",
  "Décharge 10 à 12 semaines",
  "Saignement | Lésion du nerf obturateur, du nerf fémoral, des vaisseaux iliaques | Arthrose, nécrose")

F('t-cotyle-percutane', 'Vissage percutané du cotyle', 'bassin', 'Fracture du cotyle',
  "Fracture peu déplacée ou réductible à foyer fermé (colonne antérieure ou postérieure, transversale) | Sujet âgé fragile, pour permettre un lever précoce",
  "Scanner : couloirs osseux de la colonne antérieure et postérieure | Vis canulées 6,5 à 7,3 mm",
  DECUBITUS_DORSAL, None,
  "Scopie en incidences obturatrice, alaire, inlet et outlet | Colonne antérieure : vis rétrograde depuis le tubercule pubien ou antérograde | Colonne postérieure : vis antérograde depuis le bord pelvien, ou rétrograde depuis l'ischion (décubitus ventral) | Aucune spire dans l'articulation (contrôle multi-incidences)",
  "Appui selon le montage",
  "Vis intra-articulaire | Lésion vasculaire ou nerveuse (vaisseaux iliaques, nerf sciatique) | Perte de réduction")

F('t-pth-cotyle', 'Prothèse totale de hanche pour fracture du cotyle du sujet âgé', 'bassin', 'Fracture du cotyle',
  "Fracture du cotyle du sujet âgé avec impaction du toit (signe de la mouette), lésion de la tête, arthrose préexistante, ostéoporose rendant la reconstruction aléatoire",
  "Scanner 3D | Ostéosynthèse des colonnes (plaque, vis ou anneau de soutien) puis cupule multi-perforée vissée ou double mobilité | Prévoir greffe (tête fémorale)",
  LATERAL, None,
  "Stabilisation des colonnes : plaque de la colonne postérieure (voie postérieure) ou anneau de reconstruction | Greffe de l'impaction avec la tête fémorale réséquée | Fraisage prudent, cupule press-fit renforcée par des vis | Tige fémorale, essais, réduction stable",
  "Appui précoce protégé selon la solidité du montage",
  "Migration de la cupule, descellement | Luxation | Infection | Lésion du nerf sciatique")
