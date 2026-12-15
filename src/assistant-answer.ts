import { cities, municipalities, services } from "./data";

export function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/[^a-z0-9]+/g, " ").trim();
}

const vocabulary = [
  ["elagueur-grimpeur", /grimp/], ["abattage-arbre", /abatt|couper (un|mon|l) arbre/],
  ["taille-arbre-fruitier", /fruitier|pommier|poirier/], ["elagage", /elag|branche/],
  ["taille-haie", /haie|tailler.*thuya/], ["pose-gazon-rouleau", /rouleau/],
  ["tonte-pelouse", /tond|tonte/], ["creation-pelouse", /pelouse|gazon|engazon/],
  ["travaux-mini-pelle", /mini pelle|terrass(?!e )|nivel/], ["pose-cloture", /clotur|grillag/],
  ["pose-paves", /pave|allee|chemin/], ["creation-massifs", /massif/],
  ["plantation-arbres", /plant|arbuste/], ["debroussaillage", /debroussaill|ronce/],
  ["evacuation-dechets-verts", /dechet|evacu/], ["traitement-vegetaux", /malad|ravageur|vegetau/],
  ["entretien-jardin", /entretien|feuill|desherb/], ["amenagement-paysager", /amenag|reamenag|creation de jardin/],
] as const;
const places = [...municipalities, ...cities.filter((city) => !municipalities.some((entry) => entry.slug === city.slug))]
  .map((city) => ({ name: city.name, token: normalize(city.name) }))
  .sort((a, b) => b.token.length - a.token.length);

export function answerQuestion(question: string, previousCity = "", previousService = "") {
  const text = normalize(question);
  const knownPlace = places.find(({ token }) => ` ${text} `.includes(` ${token} `));
  const city = knownPlace?.name || previousCity;
  const found = vocabulary.filter(([, pattern]) => pattern.test(text)).map(([slug]) => slug);
  const matches = found.filter((slug) =>
    !(slug === "creation-pelouse" && (found.includes("tonte-pelouse") || found.includes("pose-gazon-rouleau"))) &&
    !(slug === "elagage" && found.includes("elagueur-grimpeur")) &&
    !(slug === "amenagement-paysager" && found.length > 1),
  );
  const service = services.find((item) => item.shortSlug === (matches[0] || previousService));
  const next = city ? "Pouvez-vous préciser les dimensions approximatives ou les contraintes d’accès ?" : "Dans quelle commune se trouve le chantier ?";
  const askingMethod = /\b(comment|etapes|methode|technique|preparer|deroule|consiste)\b/.test(text);
  const askingWhen = /\b(quand|saison|moment|periode|necessaire)\b/.test(text);
  let reply: string;
  if (/\b(rouleaux?|plaques?)\b/.test(text) && /\b(semis|semer|graines?)\b/.test(text)) {
    reply = "Le gazon en rouleaux donne un rendu vert dès la pose, mais demande un arrosage suivi pendant l’enracinement. Un semis prend plus de temps à s’installer et nécessite aussi une préparation du sol. L’usage du jardin, les possibilités d’arrosage et le résultat souhaité aident à choisir.";
  } else if (/\b(elagage|elaguer)\b/.test(text) && /\b(abattage|abattre)\b/.test(text) && /\b(difference|ou|choisir)\b/.test(text)) {
    reply = "L’élagage retire certaines branches tout en conservant l’arbre. L’abattage retire l’arbre entier. L’état du sujet et la proximité de bâtiments ou de passages guident le choix après observation sur place.";
  } else if (/\b(tarifs?|prix|couts?|combien|devis)\b/.test(text) && !askingMethod) {
    reply = `Le devis est gratuit${service ? ` pour votre demande de ${service.nav.toLowerCase()}` : ""}. Le chiffrage dépend du chantier : dimensions, accès, matériel et évacuation éventuelle. ${next}`;
  } else if (/\b(delais?|disponibles?|disponibilites?|urgence|urgent|rendez vous)\b/.test(text)) {
    reply = "Le planning n’est pas consultable ici. Appelez le 07 79 11 87 75 pour vérifier les disponibilités avec l’équipe.";
  } else if (/\b(telephone|appeler|contacter|email|sms|whatsapp)\b/.test(text)) {
    reply = "Vous pouvez joindre l’équipe au 07 79 11 87 75, utiliser le bouton WhatsApp ou préparer un SMS ou un email dans le formulaire de devis.";
  } else if (askingMethod && /\bdevis\b/.test(text)) {
    reply = "Pour préparer un devis, indiquez votre commune, les travaux souhaités, les dimensions approximatives et les contraintes d’accès. Des photos peuvent aider. Utilisez ensuite le formulaire ou le bouton WhatsApp pour transmettre votre demande à l’équipe.";
  } else if (askingMethod && service) {
    reply = `${service.detail} Étapes habituelles : ${service.methods.join(" ; ").toLowerCase()}.`;
  } else if (askingWhen && service) {
    reply = `Les situations courantes pour cette prestation sont : ${service.situations.join(" ; ").toLowerCase()}. Le bon moment dépend de l’état du terrain ou des végétaux et des conditions sur place. L’équipe pourra le préciser pour votre projet.`;
  } else if (matches.length > 1) {
    reply = `Vous évoquez plusieurs prestations : ${services.filter((item) => matches.some((slug) => slug === item.shortSlug)).map((item) => item.nav.toLowerCase()).join(", ")}. ${next} Vous pouvez inclure tous les travaux dans une seule demande.`;
  } else if (knownPlace || matches.length) {
    reply = [knownPlace && `Pour ${city}, l’équipe confirme le déplacement selon le chantier.`, service && `${service.nav} : ${service.intro}`, next].filter(Boolean).join(" ");
  } else {
    reply = city && service
      ? `J’ai noté votre précision pour « ${service.nav} » à ${city}. Le formulaire permet de transmettre ces éléments à l’équipe.`
      : `Je peux vous orienter sur nos prestations ou vous aider à préparer un devis. ${service ? next : "S’agit-il d’aménagement, de plantation, d’élagage ou d’entretien ?"} Pour toute autre question, contactez directement l’équipe.`;
  }
  return { reply, city, service };
}
