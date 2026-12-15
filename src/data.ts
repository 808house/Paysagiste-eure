import municipalityData from "./municipalities.json";

export const municipalities: {
  code: string;
  name: string;
  slug: string;
  distance?: number;
  photo: string;
  source: string;
}[] = municipalityData;

export type Service = {
  slug: string;
  shortSlug: string;
  title: string;
  nav: string;
  category: string;
  intro: string;
  detail: string;
  situations: string[];
  methods: string[];
  benefits: string[];
  image: string;
};

export type City = {
  slug: string;
  name: string;
  department: string;
  context: string;
  needs: string;
  neighbors: string[];
};

export const services: Service[] = [
  {
    slug: "amenagement-paysager-eure",
    shortSlug: "amenagement-paysager",
    title: "Aménagement paysager dans l’Eure",
    nav: "Aménagement paysager",
    category: "Aménagement extérieur",
    intro: "Transformer un terrain en un extérieur cohérent, durable et agréable à vivre.",
    detail:
      "Paysagist’Eure compose les volumes, les circulations, les matières et le végétal pour créer un jardin adapté à votre maison, à vos usages et au sol existant. Chaque projet est étudié dans son ensemble, de la préparation du terrain aux finitions.",
    situations: [
      "Terrain neuf à structurer",
      "Jardin vieillissant à repenser",
      "Abords de maison à valoriser",
    ],
    methods: [
      "Lecture du terrain et des usages",
      "Préparation et modelage des sols",
      "Plantation et finitions soignées",
    ],
    benefits: [
      "Un extérieur harmonieux",
      "Des choix adaptés au terrain",
      "Un projet suivi par un interlocuteur unique",
    ],
    image: "/realisations/enrochement-plantation.webp",
  },
  {
    slug: "plantation-arbres-eure",
    shortSlug: "plantation-arbres",
    title: "Plantation d’arbres et d’arbustes dans l’Eure",
    nav: "Plantation d’arbres",
    category: "Aménagement extérieur",
    intro: "Choisir le bon végétal, au bon endroit, et préparer durablement sa reprise.",
    detail:
      "Nous réalisons les plantations d’arbres, d’arbustes, de haies et de sujets d’ornement en tenant compte de l’exposition, du volume adulte, du sol et de l’entretien futur. La qualité de la fosse, du tuteurage et de l’arrosage initial conditionne la réussite.",
    situations: [
      "Créer de l’intimité",
      "Structurer une parcelle",
      "Remplacer un sujet dépérissant",
    ],
    methods: [
      "Choix d’essences adaptées",
      "Préparation des fosses",
      "Tuteurage, paillage et arrosage",
    ],
    benefits: [
      "Une meilleure reprise",
      "Un développement anticipé",
      "Un jardin vivant toute l’année",
    ],
    image: "/realisations/plantations-commerce.webp",
  },
  {
    slug: "creation-massifs-eure",
    shortSlug: "creation-massifs",
    title: "Création de massifs dans l’Eure",
    nav: "Création de massifs",
    category: "Création de jardin",
    intro: "Des compositions végétales lisibles, équilibrées et pensées pour évoluer.",
    detail:
      "Un massif réussi associe hauteurs, textures, floraisons et feuillages avec une densité adaptée. Nous préparons le sol, dessinons les contours, plantons et mettons en place le paillage pour limiter la concurrence des adventices.",
    situations: [
      "Habiller une façade",
      "Animer une pelouse",
      "Créer une transition autour d’une terrasse",
    ],
    methods: ["Dessin des contours", "Amendement du sol", "Plantation et paillage"],
    benefits: [
      "Des saisons plus expressives",
      "Un entretien raisonné",
      "Une composition cohérente",
    ],
    image: "/realisations/massif-paille.webp",
  },
  {
    slug: "pose-paves-eure",
    shortSlug: "pose-paves",
    title: "Pose de pavés et création d’allées dans l’Eure",
    nav: "Pose de pavés",
    category: "Aménagement extérieur",
    intro: "Des circulations nettes et confortables qui structurent durablement le jardin.",
    detail:
      "Nous créons des cheminements, pas japonais, bordures et surfaces minérales en apportant un soin particulier au décaissement, à la portance du support, aux pentes et aux raccords avec l’existant.",
    situations: [
      "Accès boueux ou irrégulier",
      "Cheminement à créer",
      "Terrasse à relier au jardin",
    ],
    methods: [
      "Implantation et niveaux",
      "Fondation adaptée à l’usage",
      "Pose, joints et finitions",
    ],
    benefits: [
      "Des accès praticables",
      "Une gestion cohérente des niveaux",
      "Une finition valorisante",
    ],
    image: "/realisations/allee-dallee.webp",
  },
  {
    slug: "pose-cloture-eure",
    shortSlug: "pose-cloture",
    title: "Pose de clôture dans l’Eure",
    nav: "Pose de clôtures",
    category: "Aménagement extérieur",
    intro: "Délimiter, sécuriser et préserver l’intimité sans dénaturer le jardin.",
    detail:
      "Paysagist’Eure prépare le tracé, les accès et les ancrages pour installer une clôture cohérente avec la configuration du terrain. Le projet tient compte des différences de niveau, de la végétation existante et des passages.",
    situations: ["Sécuriser une propriété", "Créer une séparation", "Fermer un accès"],
    methods: ["Relevé du tracé", "Préparation et scellement", "Pose et contrôle des alignements"],
    benefits: ["Une limite claire", "Des fixations durables", "Un rendu propre dans le paysage"],
    image: "/realisations/cloture-allee.webp",
  },
  {
    slug: "travaux-mini-pelle-eure",
    shortSlug: "travaux-mini-pelle",
    title: "Travaux de mini-pelle dans l’Eure",
    nav: "Travaux de mini-pelle",
    category: "Aménagement extérieur",
    intro:
      "Préparer les terrains et déplacer les matériaux avec précision, même dans les accès contraints.",
    detail:
      "La mini-pelle facilite le décaissement, le nivellement, la création de tranchées et la préparation des aménagements. Chaque intervention est organisée pour limiter les passages inutiles et préserver autant que possible les abords.",
    situations: [
      "Décaisser une future terrasse",
      "Niveler une zone",
      "Préparer une plantation ou une clôture",
    ],
    methods: ["Repérage des accès", "Terrassement maîtrisé", "Réglage et nettoyage de la zone"],
    benefits: [
      "Un chantier plus efficace",
      "Une préparation régulière",
      "Des accès étroits mieux gérés",
    ],
    image: "/realisations/mini-pelle.webp",
  },
  {
    slug: "elagage-eure",
    shortSlug: "elagage",
    title: "Élagage d’arbres dans l’Eure",
    nav: "Élagage",
    category: "Élagage & arboriculture",
    intro: "Intervenir avec discernement pour la sécurité, la lumière et l’équilibre de l’arbre.",
    detail:
      "L’élagage doit répondre à un objectif précis : supprimer du bois mort, dégager une construction, réduire une prise au vent ou accompagner une forme. Nous privilégions des coupes ciblées et une organisation adaptée à l’environnement immédiat.",
    situations: [
      "Branches proches d’un bâtiment",
      "Bois mort ou cassé",
      "Houppier devenu trop encombrant",
    ],
    methods: [
      "Observation préalable",
      "Choix des points de coupe",
      "Démontage et évacuation selon le contexte",
    ],
    benefits: ["Des abords sécurisés", "Une intervention proportionnée", "Un chantier organisé"],
    image: "/realisations/elagage.webp",
  },
  {
    slug: "elagueur-grimpeur-eure",
    shortSlug: "elagueur-grimpeur",
    title: "Élagueur grimpeur dans l’Eure",
    nav: "Élagueur grimpeur",
    category: "Élagage & arboriculture",
    intro:
      "Accéder au houppier lorsque les contraintes rendent les interventions au sol impossibles.",
    detail:
      "La grimpe permet d’atteindre précisément les branches dans les jardins clos ou à proximité d’ouvrages. La zone de travail est organisée avant l’intervention et les éléments peuvent être retenus selon la configuration.",
    situations: ["Accès d’engin impossible", "Arbre proche d’une toiture", "Branches à retenir"],
    methods: [
      "Installation de la zone",
      "Progression et coupes ciblées",
      "Descente contrôlée des branches",
    ],
    benefits: ["Accès aux zones complexes", "Impact au sol limité", "Précision de l’intervention"],
    image: "/realisations/elagage.webp",
  },
  {
    slug: "abattage-arbre-eure",
    shortSlug: "abattage-arbre",
    title: "Abattage d’arbre dans l’Eure",
    nav: "Abattage d’arbres",
    category: "Élagage & arboriculture",
    intro: "Déposer un arbre devenu dangereux ou incompatible avec son environnement.",
    detail:
      "Après observation de l’inclinaison, de l’espace disponible et des obstacles, l’abattage peut être réalisé directement ou par démontage progressif. L’objectif est de maîtriser chaque étape et de restituer une zone propre.",
    situations: [
      "Arbre dépérissant",
      "Risque pour un ouvrage",
      "Projet nécessitant la libération de l’emprise",
    ],
    methods: [
      "Analyse des contraintes",
      "Abattage ou démontage",
      "Débitage et gestion des résidus",
    ],
    benefits: [
      "Une méthode adaptée au site",
      "Des étapes maîtrisées",
      "Une zone libérée pour la suite",
    ],
    image: "/realisations/abattage.webp",
  },
  {
    slug: "taille-arbre-fruitier-eure",
    shortSlug: "taille-arbre-fruitier",
    title: "Taille d’arbres fruitiers dans l’Eure",
    nav: "Taille des fruitiers",
    category: "Élagage & arboriculture",
    intro: "Accompagner la charpente, l’aération et la fructification sans taille brutale.",
    detail:
      "La taille des fruitiers varie selon l’espèce, l’âge, la forme et la saison. Nous supprimons en priorité le bois mal orienté, les branches qui se croisent et les parties abîmées, en conservant une structure lisible.",
    situations: ["Couronne trop dense", "Branches croisées", "Jeune sujet à former"],
    methods: ["Lecture de la charpente", "Sélection des coupes", "Nettoyage du bois taillé"],
    benefits: [
      "Une structure plus claire",
      "Une meilleure circulation de l’air",
      "Un entretien régulier",
    ],
    image: "/realisations/taille-arbre.webp",
  },
  {
    slug: "taille-haie-eure",
    shortSlug: "taille-haie",
    title: "Taille de haies dans l’Eure",
    nav: "Taille de haies",
    category: "Entretien",
    intro: "Retrouver des lignes nettes et contenir les volumes au bon moment.",
    detail:
      "Nous intervenons sur les faces, le dessus et les retours de haies en adaptant la taille à l’essence et à l’état du végétal. Les abords sont protégés et les déchets peuvent être regroupés et évacués.",
    situations: ["Haie débordante", "Entretien saisonnier", "Remise en forme progressive"],
    methods: [
      "Protection des abords",
      "Taille et contrôle des alignements",
      "Ramassage des coupes",
    ],
    benefits: [
      "Des limites nettes",
      "Des volumes maîtrisés",
      "Un jardin immédiatement plus soigné",
    ],
    image: "/realisations/taille-haie.webp",
  },
  {
    slug: "debroussaillage-eure",
    shortSlug: "debroussaillage",
    title: "Débroussaillage dans l’Eure",
    nav: "Débroussaillage",
    category: "Entretien",
    intro: "Rendre accessibles les parcelles envahies et reprendre le contrôle de la végétation.",
    detail:
      "Le débroussaillage concerne les herbes hautes, ronces, rejets et végétations spontanées. Nous adaptons le matériel à la surface, à la pente, aux obstacles et au devenir souhaité de la parcelle.",
    situations: [
      "Terrain longtemps délaissé",
      "Talus difficile d’accès",
      "Préparation d’un futur chantier",
    ],
    methods: [
      "Repérage des obstacles",
      "Coupe adaptée à la végétation",
      "Regroupement ou évacuation",
    ],
    benefits: [
      "Une parcelle accessible",
      "Une meilleure lecture du terrain",
      "Une base propre pour aménager",
    ],
    image: "/realisations/debroussaillage.webp",
  },
  {
    slug: "traitement-vegetaux-eure",
    shortSlug: "traitement-vegetaux",
    title: "Soin et traitement des végétaux dans l’Eure",
    nav: "Soin des végétaux",
    category: "Entretien",
    intro: "Observer avant d’agir et privilégier une réponse proportionnée au problème.",
    detail:
      "Un dépérissement peut venir du sol, de l’arrosage, d’une blessure, d’un ravageur ou d’une maladie. Nous commençons par observer les symptômes et les conditions de culture avant de proposer une action d’entretien adaptée.",
    situations: ["Feuillage anormal", "Croissance ralentie", "Végétal affaibli après plantation"],
    methods: [
      "Observation des symptômes",
      "Vérification des conditions",
      "Conseils et intervention ciblée",
    ],
    benefits: ["Une réponse raisonnée", "Moins d’actions inutiles", "Un meilleur suivi du végétal"],
    image: "/realisations/plantations-commerce.webp",
  },
  {
    slug: "evacuation-dechets-verts-eure",
    shortSlug: "evacuation-dechets-verts",
    title: "Évacuation des déchets verts dans l’Eure",
    nav: "Déchets verts",
    category: "Entretien",
    intro: "Laisser un chantier propre après la taille, l’élagage ou la remise en état.",
    detail:
      "Branches, tailles, feuilles et résidus d’entretien peuvent être regroupés puis évacués selon le volume et l’accès. Cette prestation s’intègre naturellement à nos interventions de jardin.",
    situations: [
      "Volume important après taille",
      "Absence de solution de transport",
      "Nettoyage complet souhaité",
    ],
    methods: ["Regroupement et tri", "Chargement organisé", "Nettoyage final des accès"],
    benefits: ["Aucun tas à gérer", "Des circulations dégagées", "Une prestation complète"],
    image: "/realisations/abattage.webp",
  },
  {
    slug: "creation-pelouse-eure",
    shortSlug: "creation-pelouse",
    title: "Création de pelouse dans l’Eure",
    nav: "Création de pelouse",
    category: "Création de jardin",
    intro: "Préparer un sol régulier pour obtenir une surface engazonnée homogène.",
    detail:
      "La réussite d’une pelouse dépend d’abord du terrain : désherbage, nivellement, affinage, choix du semis et roulage. Nous préparons la surface en tenant compte des usages futurs et des conditions d’arrosage.",
    situations: ["Construction récente", "Pelouse très dégradée", "Terrain remanié après travaux"],
    methods: ["Préparation et nivellement", "Semis régulier", "Roulage et conseils d’arrosage"],
    benefits: [
      "Une surface plus homogène",
      "Des niveaux confortables",
      "Une base adaptée à l’entretien",
    ],
    image: "/realisations/pelouse-neuve.webp",
  },
  {
    slug: "pose-gazon-rouleau-eure",
    shortSlug: "pose-gazon-rouleau",
    title: "Pose de gazon en rouleaux dans l’Eure",
    nav: "Gazon en rouleaux",
    category: "Création de jardin",
    intro: "Obtenir rapidement un tapis végétal dense sur un sol soigneusement préparé.",
    detail:
      "Le gazon en rouleaux offre un résultat immédiat mais exige une préparation précise et un arrosage suivi. Les rouleaux sont posés bord à bord sur un support nivelé, puis plaqués pour favoriser l’enracinement.",
    situations: [
      "Résultat visuel rapide",
      "Petite ou moyenne surface",
      "Finition autour d’un aménagement neuf",
    ],
    methods: ["Préparation fine du sol", "Pose bord à bord", "Roulage et protocole d’arrosage"],
    benefits: [
      "Un rendu immédiatement vert",
      "Une densité régulière",
      "Moins de temps avec un sol nu",
    ],
    image: "/realisations/gazon-rouleau.webp",
  },
  {
    slug: "tonte-pelouse-eure",
    shortSlug: "tonte-pelouse",
    title: "Tonte de pelouse dans l’Eure",
    nav: "Tonte de pelouse",
    category: "Entretien",
    intro: "Maintenir une pelouse nette avec une hauteur adaptée à la saison et à son état.",
    detail:
      "La tonte régulière accompagne la densité du gazon et la propreté des abords. Nous adaptons la hauteur de coupe, réalisons les bordures et organisons la fréquence selon la pousse.",
    situations: [
      "Entretien ponctuel",
      "Passages réguliers",
      "Remise en état avant entretien courant",
    ],
    methods: ["Réglage de la hauteur", "Tonte méthodique", "Finitions des bordures"],
    benefits: ["Un jardin immédiatement soigné", "Une coupe adaptée", "Du temps libéré"],
    image: "/realisations/pelouse-neuve.webp",
  },
  {
    slug: "entretien-jardin-eure",
    shortSlug: "entretien-jardin",
    title: "Entretien de jardin dans l’Eure",
    nav: "Entretien de jardin",
    category: "Entretien",
    intro: "Coordonner les gestes nécessaires pour garder un extérieur propre et vivant.",
    detail:
      "Tonte, taille, désherbage, entretien des massifs, ramassage des feuilles et nettoyage saisonnier peuvent être organisés en une intervention cohérente. Le contenu est défini selon le jardin et vos priorités.",
    situations: [
      "Entretien régulier",
      "Nettoyage saisonnier",
      "Remise en ordre avant un événement",
    ],
    methods: [
      "Visite et priorisation",
      "Interventions coordonnées",
      "Nettoyage des zones travaillées",
    ],
    benefits: ["Un extérieur suivi", "Une prestation adaptée", "Un interlocuteur polyvalent"],
    image: "/realisations/jardin-entretenu.webp",
  },
];

export const cities: City[] = [
  {
    slug: "vernon",
    name: "Vernon",
    department: "Eure (27)",
    context:
      "À Vernon, les jardins associent parcelles urbaines, quartiers résidentiels et propriétés plus arborées en lisière de vallée de Seine.",
    needs:
      "Les demandes concernent autant la restructuration d’un jardin que l’entretien des haies, l’élagage et la création de circulations propres autour de la maison.",
    neighbors: ["saint-marcel", "giverny", "gasny"],
  },
  {
    slug: "saint-marcel",
    name: "Saint-Marcel",
    department: "Eure (27)",
    context:
      "Dans le prolongement immédiat de Vernon, Saint-Marcel présente des extérieurs résidentiels et professionnels aux usages très variés.",
    needs:
      "La maîtrise des volumes, la propreté des accès et l’entretien régulier des espaces verts y sont souvent au cœur des projets.",
    neighbors: ["vernon", "pacy-sur-eure", "giverny"],
  },
  {
    slug: "pacy-sur-eure",
    name: "Pacy-sur-Eure",
    department: "Eure (27)",
    context:
      "Autour de Pacy-sur-Eure, les jardins s’inscrivent dans un paysage de vallée, avec des terrains de tailles et de niveaux divers.",
    needs:
      "Préparation des sols, plantations, clôtures, pelouses et entretien saisonnier sont étudiés selon les accès et l’humidité du terrain.",
    neighbors: ["vernon", "breuilpont", "houlbec-cocherel"],
  },
  {
    slug: "gasny",
    name: "Gasny",
    department: "Eure (27)",
    context:
      "Gasny se situe dans un secteur de vallée proche du Vexin, où se rencontrent jardins de bourg et parcelles plus ouvertes.",
    needs:
      "L’entretien des limites, les tailles et la création d’aménagements faciles à vivre permettent de structurer ces extérieurs.",
    neighbors: ["giverny", "vernon", "vexin-sur-epte"],
  },
  {
    slug: "giverny",
    name: "Giverny",
    department: "Eure (27)",
    context:
      "À Giverny, le végétal occupe une place particulière et les jardins demandent une lecture attentive de leurs perspectives.",
    needs:
      "Massifs, plantations, tailles et cheminements doivent rester cohérents avec l’existant, sans surcharger les compositions.",
    neighbors: ["vernon", "gasny", "bonnieres-sur-seine"],
  },
  {
    slug: "les-andelys",
    name: "Les Andelys",
    department: "Eure (27)",
    context:
      "Le secteur des Andelys combine vallée de Seine, coteaux et parcelles parfois marquées par la pente.",
    needs:
      "La gestion des niveaux, des accès et des végétaux de grande hauteur guide les projets d’entretien et d’aménagement.",
    neighbors: ["gaillon", "vexin-sur-epte", "vernon"],
  },
  {
    slug: "gaillon",
    name: "Gaillon",
    department: "Eure (27)",
    context:
      "À Gaillon et dans ses alentours, les jardins résidentiels côtoient des terrains plus ouverts sur l’axe de la vallée de Seine.",
    needs:
      "Les projets portent sur la remise en forme des jardins, la création de pelouses, les clôtures et l’entretien arboré.",
    neighbors: ["val-d-hazey", "les-andelys", "vernon"],
  },
  {
    slug: "val-d-hazey",
    name: "Le Val d’Hazey",
    department: "Eure (27)",
    context:
      "Le Val d’Hazey regroupe plusieurs secteurs urbanisés et ruraux proches de la Seine, dont Aubevoye.",
    needs:
      "La polyvalence est essentielle pour traiter les accès, plantations, surfaces engazonnées et arbres d’une même propriété.",
    neighbors: ["gaillon", "les-andelys", "louviers"],
  },
  {
    slug: "louviers",
    name: "Louviers",
    department: "Eure (27)",
    context:
      "À Louviers, la diversité du bâti crée des jardins de ville compacts comme des parcelles résidentielles plus généreuses.",
    needs:
      "Des solutions fonctionnelles sont privilégiées pour les circulations, l’intimité, la taille et l’entretien courant.",
    neighbors: ["val-de-reuil", "evreux", "val-d-hazey"],
  },
  {
    slug: "val-de-reuil",
    name: "Val-de-Reuil",
    department: "Eure (27)",
    context:
      "À Val-de-Reuil, les espaces extérieurs mêlent jardins privés, abords d’activités et compositions paysagères contemporaines.",
    needs:
      "L’entretien lisible, le paillage, les plantations structurées et la gestion des surfaces sont particulièrement adaptés.",
    neighbors: ["louviers", "val-d-hazey", "evreux"],
  },
  {
    slug: "evreux",
    name: "Évreux",
    department: "Eure (27)",
    context:
      "Évreux rassemble une grande variété de jardins, des petites parcelles urbaines aux propriétés périphériques plus arborées.",
    needs:
      "Chaque intervention est dimensionnée selon l’accès, l’usage recherché et le temps que le propriétaire souhaite consacrer à l’entretien.",
    neighbors: ["louviers", "pacy-sur-eure", "houlbec-cocherel"],
  },
  {
    slug: "gisors",
    name: "Gisors",
    department: "Eure (27)",
    context:
      "Dans le secteur de Gisors, le contexte du Vexin expose les jardins à des situations ouvertes et à des sols variables.",
    needs:
      "Haies, arbres, pelouses et plantations gagnent à être pensés avec la prise au vent et le développement adulte des végétaux.",
    neighbors: ["vexin-sur-epte", "les-andelys", "gasny"],
  },
  {
    slug: "vexin-sur-epte",
    name: "Vexin-sur-Epte",
    department: "Eure (27)",
    context:
      "Vexin-sur-Epte, commune nouvelle qui comprend notamment Écos, s’étend sur un territoire rural aux parcelles diversifiées.",
    needs:
      "Le débroussaillage, l’arboriculture et les aménagements robustes répondent aux contraintes de surfaces et d’accès.",
    neighbors: ["gisors", "gasny", "les-andelys"],
  },
  {
    slug: "breuilpont",
    name: "Breuilpont",
    department: "Eure (27)",
    context:
      "À Breuilpont, la proximité de la vallée de l’Eure influence l’ambiance et parfois l’humidité des jardins.",
    needs:
      "Le choix des végétaux, la préparation du sol et la gestion des niveaux sont étudiés avant toute création.",
    neighbors: ["pacy-sur-eure", "houlbec-cocherel", "vernon"],
  },
  {
    slug: "houlbec-cocherel",
    name: "Houlbec-Cocherel",
    department: "Eure (27)",
    context:
      "Houlbec-Cocherel présente un environnement résidentiel et rural où les jardins peuvent conserver de beaux volumes.",
    needs:
      "L’entretien arboré, les clôtures, les allées et la création de zones faciles à entretenir structurent les demandes.",
    neighbors: ["pacy-sur-eure", "breuilpont", "evreux"],
  },
  {
    slug: "bonnieres-sur-seine",
    name: "Bonnières-sur-Seine",
    department: "Yvelines (78)",
    context:
      "Située en bord de Seine à proximité immédiate de l’Eure, Bonnières-sur-Seine reste accessible depuis le secteur de Vernon.",
    needs:
      "Les interventions sont étudiées au cas par cas selon le chantier, la distance, les accès et la nature des travaux.",
    neighbors: ["vernon", "giverny", "gasny"],
  },
];

export const projects = [
  {
    src: "/realisations/enrochement-plantation.webp",
    title: "Création d’un enrochement planté",
    category: "Aménagement",
  },
  {
    src: "/realisations/plantations-commerce.webp",
    title: "Aménagement paysager d’abords professionnels",
    category: "Plantation",
  },
  {
    src: "/realisations/gazon-rouleau.webp",
    title: "Pose d’un gazon en rouleaux",
    category: "Pelouse",
  },
  {
    src: "/realisations/massif-paille.webp",
    title: "Massif planté avec paillage",
    category: "Plantation",
  },
  {
    src: "/realisations/allee-dallee.webp",
    title: "Création d’une allée dallée",
    category: "Allées",
  },
  {
    src: "/realisations/mini-pelle.webp",
    title: "Préparation de terrain à la mini-pelle",
    category: "Terrassement",
  },
  {
    src: "/realisations/elagage.webp",
    title: "Intervention d’élagage sur arbre mature",
    category: "Arboriculture",
  },
  {
    src: "/realisations/abattage.webp",
    title: "Abattage et mise en sécurité",
    category: "Arboriculture",
  },
  {
    src: "/realisations/pelouse-neuve.webp",
    title: "Création d’une pelouse et finitions",
    category: "Pelouse",
  },
  {
    src: "/realisations/cloture-allee.webp",
    title: "Allée et clôture de jardin",
    category: "Allées",
  },
  {
    src: "/realisations/terrasse-piscine.webp",
    title: "Aménagement minéral autour d’une piscine",
    category: "Aménagement",
  },
  {
    src: "/realisations/preparation-sol.webp",
    title: "Préparation fine d’un futur jardin",
    category: "Terrassement",
  },
];

export const mainLocalServices = services.filter((service) =>
  [
    "amenagement-paysager",
    "elagage",
    "abattage-arbre",
    "taille-haie",
    "creation-pelouse",
    "entretien-jardin",
  ].includes(service.shortSlug),
);
