const SOURCES = {
  terre: { label: "Armée de Terre", url: "https://www.sengager.fr/" },
  air: { label: "Armée de l’Air et de l’Espace", url: "https://devenir-aviateur.gouv.fr/choisir-votre-metier/tous-nos-domaines-et-metiers" },
  marine: { label: "Marine nationale", url: "https://lamarinerecrute.gouv.fr/les-metiers/tous-les-metiers" },
  gendarmerie: { label: "Gendarmerie nationale", url: "https://www.gendarmerie.interieur.gouv.fr/recrutement" },
  histoire: { label: "Chemins de mémoire", url: "https://www.cheminsdememoire.gouv.fr/" },
  defense: { label: "Ministère des Armées", url: "https://www.defense.gouv.fr/" },
  musee: { label: "Musée de l’Armée", url: "https://www.musee-armee.fr/" }
};

const IMAGE_CREDITS = {
  "assets/rafale.jpg": { label: "Mztourist · CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:French_Air_Force_Dassault_Rafale_at_Dubai_Airshow_2021.jpg" },
  "assets/soldats-francais.jpg": { label: "Matthieu L. / Armée de Terre · Licence Ouverte 2.0", url: "https://commons.wikimedia.org/wiki/File:French_soldiers.jpg" },
  "assets/infanterie-francaise.jpg": { label: "35e RI / Armée de Terre · Licence Ouverte 2.0", url: "https://commons.wikimedia.org/wiki/File:French_soldiers_ghillies.jpg" },
  "assets/leclerc.jpg": { label: "Les Hutchins · CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Leclerc_Main_Battle_Tank,_Orleans_2006.jpg" },
  "assets/charles-de-gaulle.jpg": { label: "U.S. Navy · domaine public (US)", url: "https://commons.wikimedia.org/wiki/File:French_aircraft_carrier_Charles_de_Gaulle_(R91)_underway_on_24_April_2019_(190424-M-BP588-1005).jpg" },
  "assets/gendarmerie.jpg": { label: "Rama · CC BY-SA 2.0 France", url: "https://commons.wikimedia.org/wiki/File:Gengarmerie_img_1069.jpg" },
  "assets/ww1-french-soldiers.jpg": { label: "Photographic Heritage · CC BY 2.0 · recadrée", url: "https://commons.wikimedia.org/wiki/File:French_soldiers_in_Berry-au-Bac_trench_during_WWI_(stereoscopic_plate,_France)_(15126731698).jpg" },
  "assets/histoire-cent-ans.jpg": { label: "Eugène Lenepveu · domaine public", url: "https://commons.wikimedia.org/wiki/File:Lenepveu,_Jeanne_d%27Arc_au_si%C3%A8ge_d%27Orl%C3%A9ans.jpg" },
  "assets/histoire-revolution-empire.jpg": { label: "François Gérard · domaine public", url: "https://commons.wikimedia.org/wiki/File:La_bataille_d%27Austerlitz._2_decembre_1805_(Fran%C3%A7ois_G%C3%A9rard).jpg" },
  "assets/histoire-1870.jpg": { label: "Anton von Werner · domaine public", url: "https://commons.wikimedia.org/wiki/File:Franco_Prussian_War_after_surrender_of_Sedan_Anton_von_Werner.jpg" },
  "assets/histoire-1939-1945.jpg": { label: "Signal Corps Archive · domaine public (États-Unis)", url: "https://commons.wikimedia.org/wiki/File:SC_193001-S_-_Residents_of_Paris_help_in_the_removal_of_road_blocks_set_up_by_the_Germans_in_a_vain_effort_to_keep_American_armor_and_troops_from_aiding_the_Free_French_troops_in_the_liberation_of_the_French_capital_(53401981713).jpg" },
  "assets/histoire-indochine.jpg": { label: "Rundvald (retouches) · CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Patrice-Le-Nepvou-de-Carfort-medecin-du-8e-Choc-soigne-les-blesses-pistePavie-DienBienPhu-Indochine.jpg" },
  "assets/histoire-algerie.jpg": { label: "A. Martinez · CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Flotille_32F,_11_mars_1958.jpg" },
  "assets/histoire-contemporaine.jpg": { label: "U.S. Air Force · domaine public (États-Unis)", url: "https://commons.wikimedia.org/wiki/File:French_troops_arrive_in_Mali_130123-F-GO452-629.jpg" },
  "assets/histoire-strategie.png": { label: "Mighty mikem · CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Napoleon_Russia_campaign.svg" }
};

const BRANCHES = [
  { id: "terre", name: "Armée de Terre", number: "01", label: "FORCES TERRESTRES", image: "assets/soldats-francais.jpg", alt: "Soldats français du 35e régiment d’infanterie en patrouille en France, en 2022", record: "branche-terre", description: "Repères sur les missions terrestres, les métiers et les parcours d’engagement.", source: "terre" },
  { id: "air", name: "Armée de l’Air et de l’Espace", number: "02", label: "AIR & ESPACE", image: "assets/rafale.jpg", record: "branche-air", description: "Métiers de l’aéronautique, opérations aériennes et domaines liés à l’espace.", source: "air" },
  { id: "marine", name: "Marine nationale", number: "03", label: "FORCES NAVALES", image: "assets/charles-de-gaulle.jpg", record: "branche-marine", description: "Découvrir la vie maritime, les métiers embarqués et les voies de recrutement.", source: "marine" },
  { id: "gendarmerie", name: "Gendarmerie nationale", number: "04", label: "SÉCURITÉ INTÉRIEURE", image: "assets/gendarmerie.jpg", record: "branche-gendarmerie", description: "Une force armée à statut militaire, avec des missions de sécurité intérieure.", source: "gendarmerie" }
];

const ITEMS = [
  { id: "branche-terre", type: "Branche", branch: "Armée de Terre", title: "Armée de Terre", image: "assets/soldats-francais.jpg", alt: "Soldats français du 35e régiment d’infanterie en patrouille en France, en 2022", description: "Repères sur les missions terrestres, les métiers et les parcours d’engagement.", body: "L’Armée de Terre constitue la composante terrestre des armées françaises. Ses métiers couvrent notamment le combat, le soutien, la maintenance, la logistique et les systèmes d’information. Cette fiche est une porte d’entrée vers les informations de recrutement et les domaines professionnels.", sourceIds: ["terre", "defense"], tags: ["terre", "armée", "armée de terre", "branche"] },
  { id: "branche-air", type: "Branche", branch: "Armée de l’Air et de l’Espace", title: "Armée de l’Air et de l’Espace", image: "assets/rafale.jpg", alt: "Rafale de l’armée de l’air", description: "Métiers de l’aéronautique, opérations aériennes et domaines liés à l’espace.", body: "L’Armée de l’Air et de l’Espace regroupe des métiers liés aux opérations aériennes, à la maintenance, à la protection, au soutien et aux activités spatiales. Les spécialités et prérequis sont propres à chaque poste : consultez le portail officiel pour les informations à jour.", sourceIds: ["air", "defense"], tags: ["air", "espace", "aviateur", "branche"] },
  { id: "branche-marine", type: "Branche", branch: "Marine nationale", title: "Marine nationale", image: "assets/charles-de-gaulle.jpg", alt: "Porte-avions Charles de Gaulle en mer", description: "Découvrir la vie maritime, les métiers embarqués et les voies de recrutement.", body: "La Marine nationale rassemble des métiers exercés en mer et à terre, dans des domaines variés comme les opérations navales, la mécanique, les systèmes d’information, la santé et le soutien. Les conditions dépendent de la spécialité et du parcours choisi.", sourceIds: ["marine", "defense"], tags: ["marine", "navire", "marin", "branche"] },
  { id: "branche-gendarmerie", type: "Branche", branch: "Gendarmerie nationale", title: "Gendarmerie nationale", image: "assets/gendarmerie.jpg", alt: "Gendarmes français en uniforme", description: "Une force armée à statut militaire, avec des missions de sécurité intérieure.", body: "La Gendarmerie nationale est une force armée à statut militaire qui exerce principalement des missions de sécurité intérieure. Elle propose plusieurs voies et spécialités de recrutement; les conditions officielles varient selon le concours, le statut et le poste.", sourceIds: ["gendarmerie"], tags: ["gendarmerie", "sécurité", "branche", "recrutement"] },
  { id: "metier-infanterie", type: "Métier", branch: "Armée de Terre", title: "Métiers de l’infanterie", image: "assets/infanterie-francaise.jpg", alt: "Soldats français du 35e régiment d’infanterie pendant un entraînement, en 2020", description: "Un domaine opérationnel parmi les spécialités proposées dans l’Armée de Terre.", body: "L’infanterie regroupe des spécialités terrestres orientées vers les missions de combat et la vie en unité. Les tâches, le niveau de responsabilité, les aptitudes et les parcours de formation dépendent du poste. Cette présentation reste générale et ne constitue pas un guide tactique.", sourceIds: ["terre"], tags: ["métier", "infanterie", "terre", "emploi"] },
  { id: "metier-maintenance-air", type: "Métier", branch: "Armée de l’Air et de l’Espace", title: "Maintenance aéronautique", image: "assets/rafale.jpg", alt: "Avion Rafale lors d’un salon aéronautique", description: "Des métiers techniques liés à l’entretien des aéronefs et de leurs systèmes.", body: "Les métiers de la mécanique et de la maintenance aéronautique contribuent à la disponibilité des aéronefs. Les formations, diplômes et critères médicaux sont propres à chaque spécialité. Le site officiel détaille les postes ouverts et leurs conditions.", sourceIds: ["air"], tags: ["métier", "mécanique", "maintenance", "aéronautique", "diplôme", "bac", "bts"] },
  { id: "metier-pilote", type: "Métier", branch: "Armée de l’Air et de l’Espace", title: "Devenir pilote", image: "assets/rafale.jpg", alt: "Avion de chasse Rafale", description: "Un parcours exigeant, soumis à des critères de sélection et d’aptitude.", body: "Le métier de pilote militaire requiert un parcours de sélection et de formation spécifique. Les critères d’âge, d’études, d’aptitude médicale et les possibilités d’accès évoluent; vérifiez les conditions précises sur le portail officiel de recrutement.", sourceIds: ["air"], tags: ["métier", "pilote", "aviation", "air", "formation", "études", "bac"] },
  { id: "metier-marin-mecanicien", type: "Métier", branch: "Marine nationale", title: "Mécanicien de la Marine", image: "assets/charles-de-gaulle.jpg", alt: "Navire de la Marine nationale en mer", description: "Des spécialités techniques pour contribuer au fonctionnement des bâtiments et systèmes.", body: "La Marine nationale présente des métiers techniques exercés à bord ou à terre. Les missions quotidiennes et les compétences requises varient selon la spécialité; le portail officiel recense les postes et les parcours de formation.", sourceIds: ["marine"], tags: ["métier", "marine", "mécanicien", "formation", "bts", "diplôme"] },
  { id: "metier-gendarme", type: "Métier", branch: "Gendarmerie nationale", title: "Gendarme", image: "assets/gendarmerie.jpg", alt: "Gendarmerie nationale française", description: "Un métier militaire au service de missions de sécurité intérieure.", body: "Les voies d’accès à la Gendarmerie comprennent différents statuts et spécialités, avec des conditions distinctes. Les concours, critères d’admission et modalités de formation étant susceptibles d’évoluer, reportez-vous au portail officiel.", sourceIds: ["gendarmerie"], tags: ["métier", "gendarme", "sécurité", "recrutement", "formation"] },
  { id: "grade-categories", type: "Grade", branch: "Toutes branches", title: "Comprendre les grades", image: "assets/soldats-francais.jpg", alt: "Soldats français du 35e régiment d’infanterie en patrouille en France, en 2022", description: "Les grades situent le niveau hiérarchique; leur appellation dépend de l’armée et du corps.", body: "Dans les armées françaises, les grades s’organisent généralement entre militaires du rang, sous-officiers et officiers. Les appellations et les équivalences ne sont pas identiques dans toutes les forces; la Marine, par exemple, utilise ses propres dénominations. Cette fiche donne un repère général et ne remplace pas les textes statutaires.", sourceIds: ["defense", "terre", "air", "marine", "gendarmerie"], tags: ["grade", "grades", "hiérarchie", "officier", "sous-officier"] },
  { id: "grade-exemples", type: "Grade", branch: "Repères généraux", title: "Quelques exemples de grades", image: "assets/infanterie-francaise.jpg", alt: "Soldats français du 35e régiment d’infanterie pendant un entraînement, en 2020", description: "Soldat, sergent, lieutenant ou capitaine : des appellations à replacer dans leur armée.", body: "À titre de repères, on rencontre notamment des grades comme soldat, caporal, sergent, adjudant, lieutenant et capitaine dans plusieurs armées. La liste est partielle : les grades, les niveaux et les appellations varient selon la force, le corps et le statut. Consultez les sources institutionnelles pour une nomenclature complète et actuelle.", sourceIds: ["defense", "terre", "air", "marine"], tags: ["grade", "soldat", "sergent", "lieutenant", "capitaine"] },
  { id: "recrutement-general", type: "Recrutement", branch: "Toutes branches", title: "Comprendre le recrutement", image: "assets/charles-de-gaulle.jpg", alt: "Bâtiment de la Marine nationale", description: "Les critères varient selon le métier, la voie d’accès, l’âge et les aptitudes demandées.", body: "Les modalités de recrutement ne sont pas uniformes : elles dépendent de l’armée, de la spécialité, du statut et de la voie d’accès. Les critères peuvent inclure des conditions d’âge, de nationalité, de niveau d’études et d’aptitude médicale. Vérifiez chaque point sur le portail officiel avant toute démarche.", sourceIds: ["terre", "air", "marine", "gendarmerie"], tags: ["recrutement", "conditions", "diplôme", "formation", "engagement"] },
  { id: "diplome-sans", type: "Diplôme", branch: "Parcours de recrutement", title: "Parcours sans diplôme", image: "assets/leclerc.jpg", alt: "Char Leclerc de l’Armée française à Orléans, en 2006", description: "Certaines voies peuvent être accessibles sans diplôme; cela dépend du poste et des critères en vigueur.", body: "Il existe des parcours de recrutement dont le niveau d’études demandé peut être inférieur au baccalauréat, parfois sans diplôme. Cela ne vaut pas pour tous les métiers et ne dispense pas des autres conditions de sélection. Le portail de l’armée concernée fait foi pour chaque offre.", sourceIds: ["terre", "air", "marine", "gendarmerie"], tags: ["diplôme", "sans diplôme", "recrutement", "niveau"] },
  { id: "diplome-cap", type: "Diplôme", branch: "Parcours de recrutement", title: "Parcours avec un CAP", image: "assets/rafale.jpg", alt: "Avion militaire", description: "Un CAP peut correspondre à certains métiers techniques ou de soutien, selon les offres.", body: "Un CAP peut être pertinent pour certains emplois ou parcours de formation, mais aucun diplôme ne garantit à lui seul l’accès à une spécialité. Les prérequis sont indiqués dans les offres officielles et peuvent changer.", sourceIds: ["terre", "air", "marine"], tags: ["diplôme", "cap", "recrutement", "formation"] },
  { id: "diplome-bac", type: "Diplôme", branch: "Parcours de recrutement", title: "Parcours avec le baccalauréat", image: "assets/gendarmerie.jpg", alt: "Gendarmes en tenue", description: "Le niveau bac peut ouvrir différentes voies, avec des conditions propres à chaque concours ou poste.", body: "Le baccalauréat est demandé ou utile dans certaines voies de recrutement, mais les critères exacts dépendent du statut et du métier. Consultez l’annonce officielle pour connaître les diplômes acceptés, les épreuves et les autres conditions.", sourceIds: ["terre", "air", "marine", "gendarmerie"], tags: ["diplôme", "bac", "baccalauréat", "recrutement", "études"] },
  { id: "diplome-bts", type: "Diplôme", branch: "Parcours de recrutement", title: "Parcours avec un BTS", image: "assets/charles-de-gaulle.jpg", alt: "Porte-avions en mer", description: "Un BTS peut être recherché pour des spécialités techniques; vérifiez les équivalences demandées.", body: "Les diplômes de niveau bac+2 peuvent correspondre à des métiers techniques ou à des voies particulières. Les spécialités acceptées et les conditions varient selon les besoins de recrutement; confirmez-les auprès de l’organisme recruteur.", sourceIds: ["terre", "air", "marine"], tags: ["diplôme", "bts", "bac+2", "recrutement", "études"] },
  { id: "diplome-superieur", type: "Diplôme", branch: "Parcours de recrutement", title: "Études supérieures", image: "assets/rafale.jpg", alt: "Rafale lors d’un meeting", description: "Des voies d’officier et des métiers spécialisés peuvent nécessiter des études supérieures.", body: "Certaines voies de recrutement et certains métiers spécialisés nécessitent des études supérieures ou un diplôme précis. Le niveau et la discipline exigés varient selon la spécialité et le mode de recrutement; vérifiez les fiches officielles correspondantes.", sourceIds: ["terre", "air", "marine", "gendarmerie"], tags: ["diplôme", "études supérieures", "officier", "bac+3", "bac+5"] },
  { id: "tenues", type: "Uniforme", branch: "Toutes branches", title: "Tenues et uniformes", image: "assets/gendarmerie.jpg", alt: "Gendarme français en uniforme", description: "Les tenues sont adaptées aux fonctions, aux cérémonies et au cadre d’emploi.", body: "Les uniformes militaires répondent à des usages et règlements propres aux armées et aux corps. Il existe notamment des tenues de cérémonie, de service ou adaptées à certaines activités. Les règles précises relèvent des textes et consignes institutionnels.", sourceIds: ["defense", "gendarmerie"], tags: ["uniforme", "tenue", "insigne", "équipement"] },
  { id: "materiel-terrestre", type: "Équipement", branch: "Armée de Terre", title: "Matériel terrestre : repères", image: "assets/leclerc.jpg", alt: "Char Leclerc de l’Armée française à Orléans, en 2006", description: "Des repères sur le matériel français, illustrés par un char Leclerc photographié à Orléans.", body: "Cette fiche propose des repères généraux sur les équipements terrestres. La photographie montre un char Leclerc de l’Armée française à Orléans, en 2006. Pour les matériels et caractéristiques actuels, consultez les publications institutionnelles.", sourceIds: ["terre", "defense"], tags: ["équipement", "matériel", "terre", "véhicule", "char"] },
  { id: "materiel-rafale", type: "Équipement", branch: "Armée de l’Air et de l’Espace", title: "Le Rafale", image: "assets/rafale.jpg", alt: "Avion de chasse Rafale", description: "Un avion de combat français présenté ici dans une perspective historique et documentaire.", body: "Le Rafale est un avion militaire français. Cette fiche est une introduction générale; elle ne détaille pas de procédures opérationnelles ni de données sensibles. Le crédit photographique et la licence de l’image sont disponibles dans les crédits du site.", sourceIds: ["air", "defense"], tags: ["équipement", "matériel", "rafale", "avion", "air"] },
  { id: "materiel-charles", type: "Équipement", branch: "Marine nationale", title: "Le porte-avions Charles de Gaulle", image: "assets/charles-de-gaulle.jpg", alt: "Porte-avions Charles de Gaulle en mer", description: "Le bâtiment amiral de la Marine nationale, dans une fiche de découverte générale.", body: "Le Charles de Gaulle est un porte-avions de la Marine nationale. La fiche propose un point d’entrée documentaire et historique; pour les données actualisées, consultez les publications de la Marine et du ministère des Armées.", sourceIds: ["marine", "defense"], tags: ["équipement", "matériel", "marine", "navire", "porte-avions"] },
  { id: "formation", type: "Formation", branch: "Toutes branches", title: "La formation initiale", image: "assets/leclerc.jpg", alt: "Char Leclerc de l’Armée française à Orléans, en 2006", description: "Les formations militaires et professionnelles dépendent de la voie d’accès et de la spécialité.", body: "Après le recrutement, les parcours de formation varient selon le statut, l’armée et l’emploi. Les écoles, durées et certifications ne sont pas les mêmes pour tous. Les sites officiels détaillent les parcours propres à chaque métier.", sourceIds: ["terre", "air", "marine", "gendarmerie"], tags: ["formation", "école", "recrutement", "métier"] },
  { id: "mission-securite", type: "Mission", branch: "Gendarmerie nationale", title: "Sécurité intérieure", image: "assets/gendarmerie.jpg", alt: "Gendarmerie française", description: "Un domaine central des missions de la Gendarmerie nationale.", body: "La Gendarmerie nationale participe à des missions de sécurité intérieure et de protection de la population. Cette fiche reste volontairement générale; les attributions et les informations institutionnelles sont présentées par la Gendarmerie.", sourceIds: ["gendarmerie"], tags: ["mission", "sécurité", "gendarmerie", "protection"] },
  { id: "mission-air", type: "Mission", branch: "Armée de l’Air et de l’Espace", title: "Surveillance et défense aériennes", image: "assets/rafale.jpg", alt: "Rafale de l’armée de l’air", description: "Un aperçu général des missions de protection et de surveillance de l’espace aérien.", body: "La défense et la surveillance de l’espace aérien font partie des missions générales de l’Armée de l’Air et de l’Espace. Cette présentation ne décrit aucune procédure opérationnelle; les informations institutionnelles sont disponibles auprès du ministère et de l’armée.", sourceIds: ["air", "defense"], tags: ["mission", "surveillance", "défense", "air"] },
  { id: "histoire-cent-ans", type: "Histoire", branch: "Histoire militaire", title: "La guerre de Cent Ans (1337–1453)", image: "assets/histoire-cent-ans.jpg", alt: "Peinture historique d’Eugène Lenepveu représentant Jeanne d’Arc au siège d’Orléans", description: "Un long conflit dynastique et territorial entre les royaumes de France et d’Angleterre.", body: "La guerre de Cent Ans comprend plusieurs phases, trêves et crises. Elle contribue au renforcement du pouvoir royal, sans être une guerre nationale au sens moderne.", sourceIds: ["histoire", "musee"], tags: ["histoire", "moyen âge", "guerre de cent ans", "Jeanne d’Arc"] },
  { id: "histoire-revolution-empire", type: "Histoire", branch: "Histoire militaire", title: "Révolution et Empire (1792–1815)", image: "assets/histoire-revolution-empire.jpg", alt: "Tableau historique de François Gérard représentant la bataille d’Austerlitz", description: "Des guerres qui transforment l’armée et bouleversent l’équilibre politique européen.", body: "Les guerres de la Révolution puis de l’Empire voient la mobilisation de masse et la réorganisation des forces. Elles s’inscrivent dans une période de profonds changements politiques et de lourdes pertes humaines.", sourceIds: ["histoire", "musee"], tags: ["histoire", "Révolution", "Empire", "Napoléon", "Waterloo"] },
  { id: "histoire-1870", type: "Histoire", branch: "Histoire militaire", title: "La guerre de 1870–1871", image: "assets/histoire-1870.jpg", alt: "Tableau d’Anton von Werner sur les négociations après la capitulation de Sedan en 1870", description: "Une défaite qui entraîne la chute du Second Empire et ouvre une nouvelle période républicaine.", body: "Le conflit oppose la France à la Prusse et à ses alliés allemands. La défaite française, la proclamation de la République et le traité de Francfort redessinent la situation politique et territoriale.", sourceIds: ["histoire", "musee"], tags: ["histoire", "1870", "Prusse", "Second Empire", "République"] },
  { id: "histoire-1918", type: "Histoire", branch: "Histoire militaire", title: "Première Guerre mondiale (1914–1918)", image: "assets/ww1-french-soldiers.jpg", alt: "Soldats français dans une tranchée à Berry-au-Bac, en 1916", description: "Une guerre de masse qui bouleverse les sociétés et laisse des pertes humaines immenses.", body: "La Première Guerre mondiale mobilise des millions de personnes. Les batailles de la Marne et de Verdun marquent le front occidental; l’armistice du 11 novembre 1918 met fin aux combats, sans clore les bouleversements de l’après-guerre.", sourceIds: ["histoire", "musee"], tags: ["histoire", "1914", "1918", "mémoire", "guerre mondiale", "Verdun", "Marne"] },
  { id: "histoire-1939-1945", type: "Histoire", branch: "Histoire militaire", title: "Seconde Guerre mondiale (1939–1945)", image: "assets/histoire-1939-1945.jpg", alt: "Habitants de Paris retirant des barricades lors de la Libération, le 26 août 1944", description: "Défaite de 1940, France libre, Résistance et Libération : des expériences françaises multiples.", body: "Après la défaite de 1940 et l’Occupation, des Français poursuivent la lutte dans les Forces françaises libres et dans la Résistance intérieure. La Libération est menée avec les Alliés et mobilise des forces venues de plusieurs horizons.", sourceIds: ["histoire", "musee", "defense"], tags: ["histoire", "1939", "1945", "France libre", "Résistance", "Libération"] },
  { id: "histoire-indochine", type: "Histoire", branch: "Histoire militaire", title: "La guerre d’Indochine (1946–1954)", image: "assets/histoire-indochine.jpg", alt: "Le médecin militaire Patrice Le Nepvou de Carfort soigne un parachutiste blessé à Diên Biên Phu, en 1954", description: "Un conflit de décolonisation qui s’achève après la bataille de Điện Biên Phủ et les accords de Genève.", body: "La guerre oppose les forces françaises au Việt Minh dans le contexte de la décolonisation. Elle prend fin en 1954, après la chute de Điện Biên Phủ et la conférence de Genève; ses conséquences politiques transforment l’Asie du Sud-Est.", sourceIds: ["histoire", "musee", "defense"], tags: ["histoire", "Indochine", "Việt Minh", "Điện Biên Phủ", "décolonisation"] },
  { id: "histoire-algerie", type: "Histoire", branch: "Histoire militaire", title: "La guerre d’Algérie (1954–1962)", image: "assets/histoire-algerie.jpg", alt: "Équipage de la flottille 32F lors de l’inauguration de la base aéronavale de Lartigue, en mars 1958", description: "Un conflit majeur de la décolonisation, aux conséquences humaines, politiques et mémorielles durables.", body: "La guerre oppose notamment l’État français au mouvement indépendantiste algérien et affecte profondément les populations civiles. Les accords d’Évian de mars 1962 ouvrent le cessez-le-feu; l’indépendance de l’Algérie est proclamée en juillet.", sourceIds: ["histoire", "musee", "defense"], tags: ["histoire", "Algérie", "1954", "1962", "indépendance", "décolonisation"] },
  { id: "histoire-contemporaine", type: "Histoire", branch: "Histoire militaire", title: "Les armées françaises depuis 1962", image: "assets/histoire-contemporaine.jpg", alt: "Des soldats français quittent un avion C-17 de l’US Air Force à Bamako, le 23 janvier 2013", description: "Guerre froide, dissuasion, professionnalisation et nouvelles missions de défense.", body: "Après la décolonisation, les armées françaises se réorganisent dans le contexte de la guerre froide et développent la dissuasion nucléaire. La professionnalisation décidée dans les années 1990 transforme ensuite le recrutement et la structure des forces.", sourceIds: ["histoire", "musee", "defense"], tags: ["histoire", "guerre froide", "dissuasion", "professionnalisation", "armée française"] },
  { id: "histoire-strategie", type: "Stratégie", branch: "Histoire militaire", title: "Lire une stratégie dans son contexte", image: "assets/histoire-strategie.png", alt: "Carte de la campagne de Russie de Napoléon en 1812", description: "Quelques clés historiques pour analyser les objectifs, les contraintes et les décisions d’une époque.", body: "L’analyse historique d’une stratégie consiste à replacer les décisions dans leur époque, leurs objectifs politiques, les moyens disponibles et leurs conséquences. Cette fiche est pédagogique et descriptive; elle ne propose pas de méthode applicable à des opérations actuelles.", sourceIds: ["histoire", "musee"], tags: ["stratégie", "histoire", "analyse", "éducation"] }
];

const DETAIL_FACTS = {
  "branche-terre": [
    "Elle rassemble des unités et des métiers très différents : combat, génie, logistique, santé, maintenance et soutien.",
    "Les missions et les équipements dépendent des unités et du contexte; cette fiche présente des repères généraux, pas des consignes opérationnelles.",
    "Les parcours d’engagement et les spécialités disponibles sont détaillés par le recrutement officiel de l’Armée de Terre."
  ],
  "branche-air": [
    "Ses activités couvrent les opérations aériennes, la surveillance de l’espace aérien, la maintenance et le soutien.",
    "L’Armée de l’Air et de l’Espace comprend également des métiers liés au domaine spatial.",
    "Pilotes, mécaniciens, contrôleurs et personnels de soutien suivent des parcours de formation propres à leur spécialité."
  ],
  "branche-marine": [
    "La Marine exerce des activités en mer et à terre, avec des bâtiments, des bases et des services de soutien.",
    "Selon leur spécialité, les marins peuvent travailler à bord ou dans une implantation à terre.",
    "La vie embarquée et les conditions de travail varient selon le navire, la mission et le métier."
  ],
  "branche-gendarmerie": [
    "La Gendarmerie nationale est une force armée à statut militaire qui participe à la sécurité intérieure.",
    "Ses missions comprennent notamment la protection des personnes, la prévention et des activités de police judiciaire.",
    "Les statuts et voies d’accès diffèrent selon les fonctions; les conditions à jour sont publiées par le recrutement officiel."
  ],
  "metier-infanterie": [
    "L’infanterie regroupe plusieurs fonctions au sein d’unités terrestres; le quotidien dépend du poste et de l’unité.",
    "La préparation associe formation militaire, entraînement physique, travail collectif et apprentissage du matériel autorisé.",
    "Les exigences, les spécialisations et les perspectives d’évolution doivent être vérifiées sur les fiches de recrutement."
  ],
  "metier-maintenance-air": [
    "Les équipes interviennent sur des domaines mécaniques, électriques ou électroniques selon leur spécialité.",
    "La maintenance suit des procédures de sécurité et de contrôle prévues pour préserver les personnes et les aéronefs.",
    "Les diplômes et formations demandés varient selon le métier et l’offre de recrutement."
  ],
  "metier-pilote": [
    "Le parcours comprend une sélection et une formation progressive; les conditions exactes dépendent de la voie d’accès.",
    "L’aptitude médicale et les évaluations propres au pilotage font partie des critères importants de sélection.",
    "Les appareils et missions accessibles dépendent de la formation, des besoins et de l’affectation."
  ],
  "metier-marin-mecanicien": [
    "Les spécialités techniques contribuent au fonctionnement et à l’entretien des installations d’un navire ou d’une base.",
    "Le travail demande de la rigueur, le respect des règles de sécurité et une bonne coordination avec l’équipage.",
    "Les conditions de vie et le rythme de travail varient entre un poste embarqué et un poste à terre."
  ],
  "metier-gendarme": [
    "Le métier associe le statut militaire à des missions de service public et de sécurité intérieure.",
    "Les activités peuvent relever de la prévention, de l’accueil du public, de la sécurité routière ou d’enquêtes, selon le poste.",
    "Les concours, statuts et formations sont distincts : consultez les informations officielles avant de préparer une candidature."
  ],
  "grade-categories": [
    "Un grade situe un militaire dans une hiérarchie; il ne désigne pas à lui seul un métier ou une spécialité.",
    "Les grandes catégories comprennent les militaires du rang, les sous-officiers et les officiers, avec des appellations propres à chaque force.",
    "Les responsabilités associées dépendent aussi du poste occupé, de l’expérience et de l’organisation de l’unité."
  ],
  "grade-exemples": [
    "Les appellations telles que caporal, sergent ou lieutenant ne s’emploient pas de façon identique dans toutes les armées.",
    "Dans la Marine nationale, plusieurs grades portent des noms spécifiques, par exemple matelot, quartier-maître ou enseigne de vaisseau.",
    "Une liste complète et les règles de progression doivent être vérifiées dans les références institutionnelles."
  ],
  "recrutement-general": [
    "Commencez par choisir une branche et un métier : les critères ne sont pas les mêmes pour tous les postes.",
    "Les conditions peuvent porter sur l’âge, la nationalité, les études, la santé et la réussite aux évaluations.",
    "Un conseiller officiel peut confirmer les conditions actuelles et expliquer les étapes de candidature."
  ],
  "diplome-sans": [
    "Certaines offres peuvent ne pas exiger de diplôme, mais cela dépend du métier, du statut et des besoins de recrutement.",
    "L’absence de diplôme ne supprime pas les autres critères de sélection ni la formation à suivre.",
    "Vérifiez le niveau demandé dans l’offre officielle correspondant précisément au poste envisagé."
  ],
  "diplome-cap": [
    "Un CAP atteste de compétences professionnelles dans un domaine précis; il peut être pertinent pour certains emplois techniques.",
    "La spécialité du diplôme et son adéquation avec le poste comptent autant que son niveau.",
    "Les équivalences et prérequis sont indiqués dans chaque offre de recrutement."
  ],
  "diplome-bac": [
    "Le baccalauréat peut être requis pour certaines voies ou constituer un niveau de formation utile pour d’autres.",
    "Les voies d’accès, les épreuves et les possibilités d’évolution dépendent du statut et du métier.",
    "Lisez les critères de l’offre officielle : un même niveau d’études ne donne pas accès à tous les postes."
  ],
  "diplome-bts": [
    "Un BTS apporte une formation professionnelle de niveau bac+2 dans une spécialité donnée.",
    "Des compétences techniques peuvent être recherchées dans les domaines de la maintenance, des systèmes ou du soutien.",
    "La spécialité acceptée et les conditions d’accès sont définies pour chaque poste."
  ],
  "diplome-superieur": [
    "Certaines voies d’officier et certains métiers spécialisés demandent des études supérieures.",
    "Les diplômes recherchés peuvent être liés à des domaines variés, selon les besoins et le statut.",
    "Les conditions de concours ou de candidature sont susceptibles d’évoluer : consultez les pages officielles."
  ],
  tenues: [
    "Les tenues se distinguent selon leur usage : service courant, cérémonie ou activités spécifiques.",
    "Les insignes peuvent identifier un grade, une spécialité ou une appartenance; leur port est encadré par des règles.",
    "Les modèles et règlements varient d’une armée ou d’un corps à l’autre."
  ],
  "materiel-terrestre": [
    "Les équipements terrestres incluent des véhicules, des moyens de mobilité, du matériel de communication et des équipements de soutien.",
    "Le matériel est choisi selon les missions et les besoins des unités; cette fiche n’en décrit pas l’emploi opérationnel.",
    "La photo montre un char Leclerc de l’Armée française photographié à Orléans en 2006."
  ],
  "materiel-rafale": [
    "Le Rafale est un avion de combat multirôle conçu par l’entreprise française Dassault Aviation.",
    "Il existe des versions destinées à l’Armée de l’Air et de l’Espace et une version adaptée à l’emploi depuis un porte-avions.",
    "Cette présentation est documentaire; les caractéristiques détaillées et leur évolution sont à vérifier auprès des sources officielles."
  ],
  "materiel-charles": [
    "Le Charles de Gaulle est le porte-avions de la Marine nationale, nommé en hommage au général et président Charles de Gaulle.",
    "Le bâtiment est à propulsion nucléaire et accueille des métiers variés : aviation, navigation, maintenance, santé et soutien.",
    "Les informations publiques sur son histoire et ses activités sont disponibles auprès de la Marine nationale."
  ],
  formation: [
    "La formation initiale transmet les bases militaires et les connaissances nécessaires au premier poste.",
    "Une formation spécialisée peut ensuite compléter ces bases; son contenu et sa durée dépendent du métier.",
    "La formation continue permet aussi d’entretenir les compétences et d’accompagner certaines évolutions professionnelles."
  ],
  "mission-securite": [
    "La sécurité intérieure comprend des missions de prévention, de protection de la population et de respect des lois.",
    "La Gendarmerie travaille avec d’autres services publics; les responsabilités dépendent du cadre de la mission.",
    "Cette fiche reste générale et ne remplace pas les informations du ministère de l’Intérieur ou de la Gendarmerie."
  ],
  "mission-air": [
    "La protection de l’espace aérien fait partie des missions générales de l’État et mobilise différentes compétences.",
    "Les métiers concernés peuvent inclure la surveillance, la coordination, la maintenance et le soutien.",
    "Les informations présentées ici sont éducatives et ne décrivent ni procédures ni données opérationnelles."
  ],
  "histoire-cent-ans": [
    "Le conflit s’ouvre en 1337 autour de rivalités dynastiques et territoriales entre les couronnes de France et d’Angleterre.",
    "Jeanne d’Arc devient une figure marquante à partir de 1429, notamment lors du siège d’Orléans et du sacre de Charles VII à Reims.",
    "La fin des combats en 1453 renforce le pouvoir royal; Calais reste anglaise jusqu’en 1558."
  ],
  "histoire-revolution-empire": [
    "La levée en masse, décrétée en 1793, mobilise la nation pour défendre la République.",
    "Les guerres opposent la France à plusieurs coalitions européennes et accompagnent des changements de régime.",
    "La défaite de Waterloo, le 18 juin 1815, met fin aux Cent-Jours et à l’épopée impériale."
  ],
  "histoire-1870": [
    "La défaite de Sedan, en septembre 1870, entraîne la capture de Napoléon III et la chute du Second Empire.",
    "La République est proclamée le 4 septembre 1870, alors que le conflit se poursuit.",
    "Le traité de Francfort de mai 1871 clôt la guerre et impose à la France des pertes territoriales et une indemnité."
  ],
  "histoire-1918": [
    "La Première Guerre mondiale dure de 1914 à 1918 et mobilise des soldats et des civils à une échelle sans précédent.",
    "Les batailles de la Marne en 1914 et de Verdun en 1916 sont devenues des repères majeurs du front occidental.",
    "La photographie montre des soldats français dans une tranchée à Berry-au-Bac, dans l’Aisne, en 1916.",
    "L’armistice du 11 novembre 1918 met fin aux combats sur le front occidental; les traités et conséquences se déploient ensuite."
  ],
  "histoire-1939-1945": [
    "Après l’offensive allemande de mai 1940, l’armistice est signé le 22 juin; la France est occupée et divisée.",
    "La France libre, les Forces françaises libres et les mouvements de Résistance poursuivent le combat dans des cadres différents.",
    "Les débarquements alliés de 1944 ouvrent la Libération; la guerre en Europe s’achève en mai 1945."
  ],
  "histoire-indochine": [
    "Le conflit s’inscrit dans la lutte pour l’indépendance et la décolonisation de l’Indochine française.",
    "La bataille de Điện Biên Phủ s’achève le 7 mai 1954 par la défaite des forces françaises.",
    "Les accords de Genève de 1954 accompagnent la fin de la présence française et la division provisoire du Viêt Nam."
  ],
  "histoire-algerie": [
    "Le conflit commence le 1er novembre 1954 et implique des forces françaises, le mouvement indépendantiste et des populations civiles.",
    "Les accords d’Évian sont signés le 18 mars 1962; le cessez-le-feu entre en vigueur le lendemain.",
    "L’indépendance algérienne est proclamée en juillet 1962; les mémoires de la guerre restent diverses et douloureuses."
  ],
  "histoire-contemporaine": [
    "La France développe sa dissuasion nucléaire au début des années 1960 et adapte sa défense au contexte de la guerre froide.",
    "La décision de professionnaliser les armées est prise en 1996 et mise en œuvre au cours des années suivantes.",
    "Depuis la fin de la guerre froide, les armées françaises poursuivent des missions de défense et participent à des opérations à l’étranger."
  ],
  "histoire-strategie": [
    "Une étude historique distingue les objectifs politiques, les moyens disponibles et les décisions prises à l’époque.",
    "Le terrain, la logistique, les alliances, la société et les informations disponibles influencent les choix et leurs conséquences.",
    "Comparer des sources et tenir compte du contexte évite de juger le passé avec les seules idées du présent."
  ]
};

const COMMON_ACCESS_GUIDANCE = [
  "Selon le statut choisi, les critères peuvent porter sur l’âge, la nationalité, les études et l’aptitude médicale.",
  "La sélection peut inclure un dossier, des tests, un entretien, un concours ou des évaluations physiques et médicales.",
  "Les règles évoluent : confirme chaque critère auprès du recruteur officiel de la branche."
];

const CAREER_GUIDES = {
  "branche-terre": {
    skills: ["Esprit d’équipe, discipline et sens des responsabilités.", "Bonne capacité d’adaptation et envie d’apprendre un métier.", "Condition physique à entretenir; le niveau demandé dépend du poste."],
    access: "Les exigences diffèrent entre métiers de terrain, métiers techniques et fonctions de soutien."
  },
  "branche-air": {
    skills: ["Rigueur, attention et respect des règles de sécurité.", "Intérêt pour l’aéronautique, les sciences ou les métiers techniques.", "Travail en équipe et capacité à suivre une formation exigeante."],
    access: "Les critères sont différents pour le personnel navigant, la maintenance et les métiers de soutien."
  },
  "branche-marine": {
    skills: ["Esprit d’équipage, fiabilité et sens des responsabilités.", "Capacité à s’adapter à des rythmes et à des conditions de vie variables.", "Intérêt pour les métiers maritimes, techniques ou de service."],
    access: "Pour un poste embarqué, renseigne-toi aussi sur la vie à bord et les périodes d’absence."
  },
  "branche-gendarmerie": {
    skills: ["Intégrité, maîtrise de soi et respect du cadre légal.", "Écoute, communication claire et sens du service public.", "Aptitude à travailler en équipe et à garder son calme."],
    access: "Les conditions diffèrent selon le statut, le concours ou la voie de volontariat."
  },
  "metier-infanterie": {
    skills: ["Esprit d’équipe, discipline et capacité à suivre des consignes.", "Endurance et préparation physique progressive.", "Motivation pour la vie en unité et volonté d’apprendre."],
    access: "Le poste, le statut et les aptitudes médicales déterminent les critères exacts."
  },
  "metier-maintenance-air": {
    skills: ["Méthode, précision et attention aux détails.", "Intérêt pour la mécanique, l’électricité ou l’électronique.", "Rigueur dans l’application des procédures de sécurité."],
    access: "Le diplôme ou l’expérience technique demandés dépendent de la spécialité et de l’offre."
  },
  "metier-pilote": {
    skills: ["Bonnes bases en sciences et goût pour l’apprentissage.", "Concentration, coordination et capacité à communiquer en équipe.", "Intérêt pour l’anglais aéronautique et la culture de sécurité."],
    access: "Les critères d’âge, d’études, de sélection et d’aptitude médicale sont propres à chaque voie de pilotage."
  },
  "metier-marin-mecanicien": {
    skills: ["Intérêt pour la mécanique et les systèmes techniques.", "Méthode, précision et attention à la sécurité.", "Esprit d’équipe et capacité à s’adapter au travail embarqué ou à terre."],
    access: "Les diplômes et connaissances techniques attendus varient selon le poste proposé."
  },
  "metier-gendarme": {
    skills: ["Intégrité, discernement et respect des personnes.", "Bonne expression orale et écrite, écoute et maîtrise de soi.", "Aptitude à travailler en équipe et à se préparer physiquement."],
    access: "Vérifie les conditions du statut choisi : elles varient selon les concours et les voies d’accès."
  },
  "recrutement-general": {
    skills: ["Motivation réfléchie et connaissance du métier visé.", "Esprit d’équipe, fiabilité et sens des responsabilités.", "Préparation régulière aux évaluations prévues pour la voie choisie."],
    access: "Commence par choisir une branche, un statut et un métier précis : les critères dépendent de ces choix."
  }
};

const state = { view: "accueil", type: "Toutes", query: "", favorites: loadFavorites() };
const branchGrid = document.querySelector("#branch-grid");
const resultsGrid = document.querySelector("#results-grid");
const filterRow = document.querySelector("#filter-row");
const searchInput = document.querySelector("#site-search");
const resultTitle = document.querySelector("#results-title");
const resultEyebrow = document.querySelector("#results-eyebrow");
const resultCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const detailDialog = document.querySelector("#detail-dialog");
const infoDialog = document.querySelector("#info-dialog");

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem("ms-favorites") || "[]");
    return Array.isArray(saved) ? saved.filter((id) => typeof id === "string") : [];
  } catch (error) {
    console.warn("Les favoris enregistrés n’ont pas pu être lus.", error);
    return [];
  }
}

function photoCredit(image, className = "media-credit") {
  const credit = IMAGE_CREDITS[image];
  if (!credit) return "";
  return `<a class="${className}" href="${credit.url}" target="_blank" rel="noopener noreferrer">${credit.label} ↗</a>`;
}

function saveFavorites() {
  try {
    localStorage.setItem("ms-favorites", JSON.stringify(state.favorites));
  } catch (error) {
    console.warn("Les favoris ne peuvent pas être enregistrés dans ce navigateur.", error);
  }
}

function renderBranches() {
  branchGrid.innerHTML = BRANCHES.map((branch) => `
    <div class="branch-card-wrap">
      <button class="branch-card" type="button" data-branch="${branch.id}" aria-label="Explorer ${branch.name}">
        <img class="branch-card__image branch-card__image--${branch.id}" src="${branch.image}" alt="${branch.alt || branch.name}" loading="lazy">
        <span class="branch-card__top">${branch.number}</span>
        <span class="branch-card__content">
          <small>${branch.label}</small>
          <strong>${branch.name}</strong>
          <span>Explorer la branche <b class="branch-card__arrow">→</b></span>
        </span>
      </button>
      ${photoCredit(branch.image, "media-credit branch-card-credit")}
    </div>
  `).join("");
}

function getTypes() {
  return ["Toutes", ...new Set(ITEMS.map((item) => item.type))];
}

function renderFilters() {
  filterRow.innerHTML = getTypes().map((type) => `
    <button class="filter-chip${state.type === type ? " is-active" : ""}" type="button" data-type="${type}" aria-pressed="${state.type === type}">${type}</button>
  `).join("");
}

function getViewInfo() {
  const views = {
    accueil: { title: "À découvrir maintenant.", eyebrow: "LA BIBLIOTHÈQUE", test: () => true },
    tout: { title: "Toute l’encyclopédie.", eyebrow: "EXPLORER", test: () => true },
    branches: { title: "Les branches militaires.", eyebrow: "EXPLORER PAR BRANCHE", test: (item) => item.type === "Branche" },
    terre: { title: "Armée de Terre.", eyebrow: "FICHE BRANCHE", test: (item) => item.branch === "Armée de Terre" },
    air: { title: "Armée de l’Air et de l’Espace.", eyebrow: "FICHE BRANCHE", test: (item) => item.branch === "Armée de l’Air et de l’Espace" },
    marine: { title: "Marine nationale.", eyebrow: "FICHE BRANCHE", test: (item) => item.branch === "Marine nationale" },
    gendarmerie: { title: "Gendarmerie nationale.", eyebrow: "FICHE BRANCHE", test: (item) => item.branch === "Gendarmerie nationale" },
    metiers: { title: "Des métiers, des parcours.", eyebrow: "MÉTIERS", test: (item) => item.type === "Métier" },
    grades: { title: "Repères sur les grades.", eyebrow: "GRADES", test: (item) => item.type === "Grade" },
    histoire: { title: "Histoire et stratégie.", eyebrow: "MÉMOIRE & ANALYSE", test: (item) => ["Histoire", "Stratégie"].includes(item.type) },
    favoris: { title: "Vos fiches favorites.", eyebrow: "VOTRE SÉLECTION", test: (item) => state.favorites.includes(item.id) }
  };
  return views[state.view] || views.accueil;
}

function getVisibleItems() {
  const view = getViewInfo();
  const query = state.query.trim().toLocaleLowerCase("fr");
  const visible = ITEMS.filter((item) => {
    const matchesView = view.test(item);
    const matchesType = state.type === "Toutes" || item.type === state.type;
    const haystack = [item.title, item.type, item.branch, item.description, item.body, ...item.tags].join(" ").toLocaleLowerCase("fr");
    return matchesView && matchesType && (!query || haystack.includes(query));
  });
  return state.view === "accueil" && state.type === "Toutes" && !query ? visible.slice(0, 6) : visible;
}

function renderCards() {
  const visible = getVisibleItems();
  const view = getViewInfo();
  resultTitle.textContent = view.title;
  resultEyebrow.textContent = state.query ? "RÉSULTATS DE RECHERCHE" : view.eyebrow;
  resultCount.textContent = `${visible.length} fiche${visible.length === 1 ? "" : "s"}`;
  resultsGrid.innerHTML = visible.map((item) => `
    <article class="info-card">
      <div class="info-card__image${item.image ? "" : " info-card__image--history"}">
        ${item.image ? `<img class="info-card__photo info-card__photo--${item.id}" src="${item.image}" alt="${item.alt}" loading="lazy">` : `<span class="info-card__period" aria-hidden="true">${item.period}</span>`}
        <span class="info-card__label">${item.type}</span>
        ${item.image ? photoCredit(item.image) : ""}
      </div>
      <div class="info-card__body">
        <div class="info-card__meta"><span>${item.branch}</span><span>FICHE</span></div>
        <h3 class="info-card__title">${item.title}</h3>
        <p class="info-card__description">${item.description}</p>
        <div class="info-card__footer">
          <button class="card-open" type="button" data-open-item="${item.id}">${item.type === "Métier" ? "Voir les compétences" : "Voir les détails"} <span>→</span></button>
          <button class="favorite-toggle${state.favorites.includes(item.id) ? " is-favorite" : ""}" type="button" data-favorite="${item.id}" aria-label="${state.favorites.includes(item.id) ? "Retirer des" : "Ajouter aux"} favoris" aria-pressed="${state.favorites.includes(item.id)}">${state.favorites.includes(item.id) ? "♥" : "♡"}</button>
        </div>
      </div>
    </article>
  `).join("");
  emptyState.hidden = visible.length > 0;
  resultsGrid.hidden = visible.length === 0;
  document.querySelector("#favorite-count").textContent = String(state.favorites.length);
  renderFilters();
}

function setView(view) {
  state.view = view;
  state.type = "Toutes";
  window.history.replaceState(null, "", `#${view}`);
  renderCards();
  document.querySelectorAll("[data-view]").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.view === view);
  });
  const destination = view === "accueil" ? document.querySelector("#accueil") : document.querySelector("#explore-section");
  destination.scrollIntoView({ behavior: "smooth", block: "start" });
}

function openDetail(id) {
  const item = ITEMS.find((entry) => entry.id === id);
  if (!item) return;
  const sources = item.sourceIds.map((sourceId) => SOURCES[sourceId]).filter(Boolean);
  const facts = DETAIL_FACTS[item.id] || [];
  const careerGuide = CAREER_GUIDES[item.id];
  const isJobWithSkills = item.type === "Métier" && Boolean(careerGuide);
  document.querySelector("#detail-content").innerHTML = `
    ${item.image ? `<img class="detail__image detail__image--${item.id}" src="${item.image}" alt="${item.alt}">` : `<div class="detail__image detail__image--history" aria-hidden="true"><span>${item.period}</span></div>`}
    ${item.image ? photoCredit(item.image, "media-credit detail__credit") : ""}
    <div class="detail__body">
      <span class="detail__eyebrow">${item.type.toLocaleUpperCase("fr")} · ${item.branch.toLocaleUpperCase("fr")}</span>
      <h2 id="detail-title">${item.title}</h2>
      ${isJobWithSkills ? `
        <section class="detail__more detail__skills" aria-labelledby="detail-skills-title">
          <h3 id="detail-skills-title">Compétences utiles pour ce métier</h3>
          <ul>${careerGuide.skills.map((skill) => `<li>${skill}</li>`).join("")}</ul>
        </section>
      ` : `
        <p>${item.description}</p>
        <div class="detail__note">${item.body}</div>
        <section class="detail__more" aria-labelledby="detail-more-title">
          <h3 id="detail-more-title">Repères complémentaires</h3>
          <ul>${facts.map((fact) => `<li>${fact}</li>`).join("")}</ul>
        </section>
      `}
      ${careerGuide && !isJobWithSkills ? `
        <section class="detail__more detail__career" aria-labelledby="detail-career-title">
          <h3 id="detail-career-title">Compétences et qualités utiles</h3>
          <ul>${careerGuide.skills.map((skill) => `<li>${skill}</li>`).join("")}</ul>
          <h3>Conditions d’accès à vérifier</h3>
          <ul>${[careerGuide.access, ...COMMON_ACCESS_GUIDANCE].map((condition) => `<li>${condition}</li>`).join("")}</ul>
          <p class="notice">Ces compétences sont des repères pour se préparer, pas une liste universelle de critères obligatoires.</p>
        </section>
      ` : ""}
      <span class="detail__eyebrow">SOURCES ET POUR ALLER PLUS LOIN</span>
      <div class="detail__sources">${sources.map((source) => `<a href="${source.url}" target="_blank" rel="noopener noreferrer">${source.label} ↗</a>`).join("")}</div>
      <div class="detail__actions">
        <button class="button button--light" type="button" data-favorite="${item.id}">${state.favorites.includes(item.id) ? "♥ Retirer des favoris" : "♡ Ajouter aux favoris"}</button>
      </div>
    </div>
  `;
  if (!detailDialog.open) detailDialog.showModal();
}

function toggleFavorite(id) {
  state.favorites = state.favorites.includes(id) ? state.favorites.filter((favorite) => favorite !== id) : [...state.favorites, id];
  saveFavorites();
  renderCards();
  if (detailDialog.open) {
    const currentItem = document.querySelector("#detail-title");
    if (currentItem) {
      const item = ITEMS.find((entry) => entry.title === currentItem.textContent);
      if (item) openDetail(item.id);
    }
  }
}

function openCredits() {
  const content = document.querySelector("#info-content");
  content.innerHTML = `
      <div class="info__body">
        <span class="eyebrow">CRÉDITS VISUELS</span><h2 id="info-title">Images et licences</h2>
        <p>Le visuel principal de la bannière a été fourni par l’utilisateur. Les autres images ci-dessous proviennent de Wikimedia Commons; le crédit et la licence sont indiqués avec chaque source. Certaines images sont recadrées ou redimensionnées pour l’affichage.</p>
        <ul>
          <li>Visuel de soldats dans le désert (bannière) — fourni par l’utilisateur.</li>
          <li>Rafale — Mztourist, <a href="https://commons.wikimedia.org/wiki/File:French_Air_Force_Dassault_Rafale_at_Dubai_Airshow_2021.jpg" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>.</li>
          <li>Soldats du 35e régiment d’infanterie en patrouille, 2022 — Matthieu L. / Armée de Terre, <a href="https://commons.wikimedia.org/wiki/File:French_soldiers.jpg" target="_blank" rel="noopener noreferrer">source</a>, <a href="https://www.etalab.gouv.fr/licence-ouverte-open-licence/" target="_blank" rel="noopener noreferrer">Licence Ouverte 2.0</a>.</li>
          <li>Soldats du 35e régiment d’infanterie à l’entraînement, 2020 — Armée de Terre, <a href="https://commons.wikimedia.org/wiki/File:French_soldiers_ghillies.jpg" target="_blank" rel="noopener noreferrer">source</a>, <a href="https://www.etalab.gouv.fr/licence-ouverte-open-licence/" target="_blank" rel="noopener noreferrer">Licence Ouverte 2.0</a>.</li>
          <li>Char Leclerc photographié à Orléans — Les Hutchins, <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener noreferrer">CC BY 2.0</a>.</li>
          <li>Charles de Gaulle — U.S. Navy, <a href="https://commons.wikimedia.org/wiki/File:French_aircraft_carrier_Charles_de_Gaulle_(R91)_underway_on_24_April_2019_(190424-M-BP588-1005).jpg" target="_blank" rel="noopener noreferrer">domaine public aux États-Unis</a>.</li>
          <li>Gendarmerie — Rama, <a href="https://commons.wikimedia.org/wiki/File:Gengarmerie_img_1069.jpg" target="_blank" rel="noopener noreferrer">CC BY-SA 2.0 France</a>.</li>
          <li>Soldats français à Berry-au-Bac, 1916 — Photographic Heritage, <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener noreferrer">CC BY 2.0</a>; photo recadrée. <a href="https://commons.wikimedia.org/wiki/File:French_soldiers_in_Berry-au-Bac_trench_during_WWI_(stereoscopic_plate,_France)_(15126731698).jpg" target="_blank" rel="noopener noreferrer">Voir la source ↗</a>.</li>
          <li>Jeanne d’Arc au siège d’Orléans, peinture d’Eugène Lenepveu — domaine public. <a href="https://commons.wikimedia.org/wiki/File:Lenepveu,_Jeanne_d%27Arc_au_si%C3%A8ge_d%27Orl%C3%A9ans.jpg" target="_blank" rel="noopener noreferrer">Voir la source ↗</a>.</li>
          <li>Bataille d’Austerlitz, peinture de François Gérard — domaine public. <a href="https://commons.wikimedia.org/wiki/File:La_bataille_d%27Austerlitz._2_decembre_1805_(Fran%C3%A7ois_G%C3%A9rard).jpg" target="_blank" rel="noopener noreferrer">Voir la source ↗</a>.</li>
          <li>Négociations après la capitulation de Sedan, peinture d’Anton von Werner — domaine public. <a href="https://commons.wikimedia.org/wiki/File:Franco_Prussian_War_after_surrender_of_Sedan_Anton_von_Werner.jpg" target="_blank" rel="noopener noreferrer">Voir la source ↗</a>.</li>
          <li>Habitants de Paris retirant des barricades pendant la Libération, 1944 — Signal Corps Archive, <a href="https://commons.wikimedia.org/wiki/File:SC_193001-S_-_Residents_of_Paris_help_in_the_removal_of_road_blocks_set_up_by_the_Germans_in_a_vain_effort_to_keep_American_armor_and_troops_from_aiding_the_Free_French_troops_in_the_liberation_of_the_French_capital_(53401981713).jpg" target="_blank" rel="noopener noreferrer">domaine public (États-Unis)</a>.</li>
          <li>Le médecin militaire Patrice Le Nepvou de Carfort soigne un parachutiste à Diên Biên Phu, 1954 — Rundvald (retouches), <a href="https://commons.wikimedia.org/wiki/File:Patrice-Le-Nepvou-de-Carfort-medecin-du-8e-Choc-soigne-les-blesses-pistePavie-DienBienPhu-Indochine.jpg" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>.</li>
          <li>Équipage de la flottille 32F, 1958 — A. Martinez, <a href="https://commons.wikimedia.org/wiki/File:Flotille_32F,_11_mars_1958.jpg" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>.</li>
          <li>Soldats français arrivant à Bamako, 2013 — U.S. Air Force / Senior Airman James Richardson, <a href="https://commons.wikimedia.org/wiki/File:French_troops_arrive_in_Mali_130123-F-GO452-629.jpg" target="_blank" rel="noopener noreferrer">domaine public (États-Unis)</a>.</li>
          <li>Carte de la campagne de Russie de Napoléon, 1812 — Mighty mikem, <a href="https://commons.wikimedia.org/wiki/File:Napoleon_Russia_campaign.svg" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>.</li>
        </ul>
        <p class="notice">L’introduction cinématique utilise un extrait vidéo hébergé par Wikimedia Commons (USAF, domaine public aux États-Unis). Le navigateur peut utiliser l’image locale si la lecture automatique est bloquée. <a href="https://commons.wikimedia.org/wiki/File:Atlantic_Trident_2017_-_Ready_to_fight.webm" target="_blank" rel="noopener noreferrer">Voir la source vidéo ↗</a></p>
      </div>`;
  infoDialog.showModal();
}

function closeDialog(dialog) {
  if (dialog.open) dialog.close();
}

const knownViews = ["accueil", "tout", "branches", "terre", "air", "marine", "gendarmerie", "metiers", "grades", "histoire", "favoris"];
const initialView = window.location.hash.slice(1);
if (knownViews.includes(initialView)) state.view = initialView;
renderBranches();
renderCards();
document.querySelectorAll("[data-view]").forEach((link) => {
  link.classList.toggle("is-active", link.dataset.view === state.view);
});
document.querySelector("#year").textContent = String(new Date().getFullYear());

const intro = document.querySelector("#intro");
const introVideo = document.querySelector("#intro-video");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let introSeen = false;
try {
  introSeen = sessionStorage.getItem("ms-intro-seen") === "true";
  if (!introSeen && !reduceMotion) sessionStorage.setItem("ms-intro-seen", "true");
} catch (error) {
  console.warn("La préférence d’introduction ne peut pas être conservée pour cette session.", error);
}
if (introSeen || reduceMotion) {
  intro.classList.add("is-done");
  intro.setAttribute("aria-hidden", "true");
  intro.inert = true;
} else {
  let introFinished = false;
  const finishIntro = () => {
    if (introFinished) return;
    introFinished = true;
    intro.classList.add("is-done");
    intro.setAttribute("aria-hidden", "true");
    intro.inert = true;
    introVideo.pause();
  };
  introVideo.addEventListener("playing", () => intro.classList.add("has-video"), { once: true });
  introVideo.addEventListener("ended", finishIntro, { once: true });
  introVideo.addEventListener("timeupdate", () => {
    if (introVideo.currentTime >= 9) finishIntro();
  });
  introVideo.play().catch(() => {
    intro.classList.remove("has-video");
  });
  window.setTimeout(finishIntro, 9000);
}

document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;
  const viewButton = target.closest("[data-view]");
  const branchButton = target.closest("[data-branch]");
  const typeButton = target.closest("[data-type]");
  const detailButton = target.closest("[data-open-item]");
  const favoriteButton = target.closest("[data-favorite]");
  const openButton = target.closest("[data-open='credits']");
  const closeButton = target.closest("[data-close]");

  if (viewButton) {
    event.preventDefault();
    setView(viewButton.dataset.view);
  } else if (branchButton) {
    setView(branchButton.dataset.branch);
  } else if (typeButton) {
    state.type = typeButton.dataset.type;
    renderCards();
  } else if (detailButton) {
    openDetail(detailButton.dataset.openItem);
  } else if (favoriteButton) {
    toggleFavorite(favoriteButton.dataset.favorite);
  } else if (openButton) {
    openCredits();
  } else if (closeButton) {
    closeDialog(closeButton.closest("dialog"));
  }
});

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  state.query = searchInput.value;
  state.view = "tout";
  state.type = "Toutes";
  renderCards();
  document.querySelector("#explore-section").scrollIntoView({ behavior: "smooth", block: "start" });
});

searchInput.addEventListener("input", () => {
  if (searchInput.value.trim()) {
    state.query = searchInput.value;
    state.view = "tout";
    state.type = "Toutes";
    renderCards();
  } else if (state.query) {
    state.query = "";
    renderCards();
  }
});

document.querySelector("#clear-search").addEventListener("click", () => {
  state.query = "";
  state.type = "Toutes";
  searchInput.value = "";
  if (state.view === "favoris") state.view = "accueil";
  renderCards();
});

document.querySelector("#empty-reset").addEventListener("click", () => {
  state.query = "";
  state.view = "tout";
  searchInput.value = "";
  setView("tout");
});

for (const dialog of [detailDialog, infoDialog]) {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}
