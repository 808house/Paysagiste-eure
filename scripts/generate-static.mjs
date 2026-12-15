import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const base = "https://www.paysagisteure.fr";
const isVercel = process.argv.includes("--vercel") || process.env.VERCEL === "1";
const municipalities = JSON.parse(await readFile(new URL("../src/municipalities.json", import.meta.url), "utf8"));
const serviceSlugs = [
  ["amenagement-paysager", "Aménagement paysager"],
  ["plantation-arbres", "Plantation d’arbres"],
  ["creation-massifs", "Création de massifs"],
  ["pose-paves", "Pose de pavés"],
  ["pose-cloture", "Pose de clôture"],
  ["travaux-mini-pelle", "Travaux de mini-pelle"],
  ["elagage", "Élagage"],
  ["elagueur-grimpeur", "Élagueur grimpeur"],
  ["abattage-arbre", "Abattage d’arbre"],
  ["taille-arbre-fruitier", "Taille d’arbres fruitiers"],
  ["taille-haie", "Taille de haies"],
  ["debroussaillage", "Débroussaillage"],
  ["traitement-vegetaux", "Soin des végétaux"],
  ["evacuation-dechets-verts", "Évacuation des déchets verts"],
  ["creation-pelouse", "Création de pelouse"],
  ["pose-gazon-rouleau", "Pose de gazon en rouleaux"],
  ["tonte-pelouse", "Tonte de pelouse"],
  ["entretien-jardin", "Entretien de jardin"],
];
const citySlugs = [
  ["vernon", "Vernon"],
  ["saint-marcel", "Saint-Marcel"],
  ["pacy-sur-eure", "Pacy-sur-Eure"],
  ["gasny", "Gasny"],
  ["giverny", "Giverny"],
  ["les-andelys", "Les Andelys"],
  ["gaillon", "Gaillon"],
  ["val-d-hazey", "Le Val d’Hazey"],
  ["louviers", "Louviers"],
  ["val-de-reuil", "Val-de-Reuil"],
  ["evreux", "Évreux"],
  ["gisors", "Gisors"],
  ["vexin-sur-epte", "Vexin-sur-Epte"],
  ["breuilpont", "Breuilpont"],
  ["houlbec-cocherel", "Houlbec-Cocherel"],
  ["bonnieres-sur-seine", "Bonnières-sur-Seine"],
];
const mainLocal = new Set([
  "amenagement-paysager",
  "elagage",
  "abattage-arbre",
  "taille-haie",
  "creation-pelouse",
  "entretien-jardin",
]);
const routes = [
  [
    "",
    "Paysagiste dans l’Eure (27)",
    "Aménagement extérieur, élagage, création et entretien de jardin autour de Vernon.",
  ],
  [
    "realisations",
    "Réalisations",
    "Découvrez les chantiers réellement réalisés par Paysagist’Eure.",
  ],
  [
    "zones-intervention",
    "Zones d’intervention",
    "Secteurs desservis par Paysagist’Eure autour de Vernon.",
  ],
  ["contact", "Demande de devis", "Contactez Paysagist’Eure pour votre projet extérieur."],
  ["mentions-legales", "Mentions légales", "Mentions légales de Paysagist’Eure."],
  [
    "politique-confidentialite",
    "Politique de confidentialité",
    "Utilisation des données de contact sur le site Paysagist’Eure.",
  ],
];
for (const [slug, name] of serviceSlugs)
  routes.push([
    `${slug}-eure`,
    `${name} dans l’Eure`,
    `${name} dans l’Eure avec Paysagist’Eure. Étude du terrain et devis gratuit.`,
  ]);
for (const [slug, name] of citySlugs) {
  routes.push([
    `paysagiste-${slug}`,
    `Paysagiste à ${name}`,
    `Aménagement, élagage et entretien de jardin à ${name}.`,
  ]);
  for (const [serviceSlug, serviceName] of serviceSlugs.filter(([s]) => mainLocal.has(s)))
    routes.push([
      `${serviceSlug}-${slug}`,
      `${serviceName} à ${name}`,
      `${serviceName} à ${name} par Paysagist’Eure. Demandez un devis gratuit.`,
    ]);
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
  .filter(([route]) => !["mentions-legales", "politique-confidentialite"].includes(route))
  .map(
    ([route]) =>
      `  <url><loc>${base}/${route}</loc><changefreq>${route ? "monthly" : "weekly"}</changefreq><priority>${route ? "0.7" : "1.0"}</priority></url>`,
  )
  .join("\n")}\n</urlset>\n`;
await writeFile("public/sitemap.xml", xml);

const shell = await readFile("dist/index.html", "utf8");
await writeFile("dist/sitemap.xml", xml);
const published = new Set(routes.map(([route]) => route));
const photoByRoute = new Map();
for (const entry of municipalities) {
  const cityRoute = `paysagiste-${entry.slug}`;
  if (!published.has(cityRoute)) {
    routes.push([cityRoute, `Paysagiste à ${entry.name}`, `Demandez à Paysagist’Eure d’étudier votre projet à ${entry.name}.`, true]);
  }
  photoByRoute.set(cityRoute, entry.photo);
  for (const service of mainLocal) photoByRoute.set(`${service}-${entry.slug}`, entry.photo);
}
const escape = (text) => text.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
for (const [route, rawTitle, rawDescription, noindex] of routes) {
  if (!route) continue;
  const title = escape(rawTitle);
  const description = escape(rawDescription);
  const canonical = `${base}/${route}`;
  const html = shell
    .replace(/<title>.*?<\/title>/, `<title>${title} | Paysagist’Eure</title>`)
    .replace(
      /<meta name="description" content=".*?" \/>/,
      `<meta name="description" content="${description}" />`,
    )
    .replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(
      /<meta property="og:title" content=".*?" \/>/,
      `<meta property="og:title" content="${title} | Paysagist’Eure" />`,
    )
    .replace(
      /<meta property="og:description" content=".*?" \/>/,
      `<meta property="og:description" content="${description}" />`,
    )
    .replace(
      /<meta property="og:url" content=".*?" \/>/,
      `<meta property="og:url" content="${canonical}" />`,
    )
    .replace(/<meta name="twitter:title" content=".*?" \/>/, `<meta name="twitter:title" content="${title} | Paysagist’Eure" />`)
    .replace(/<meta name="twitter:description" content=".*?" \/>/, `<meta name="twitter:description" content="${description}" />`)
    .replace(/<meta name="robots" content="[^"]*"\s*\/>/, noindex ? '<meta name="robots" content="noindex,follow" />' : '$&')
    .replace(/<meta property="og:image" content=".*?" \/>/, photoByRoute.has(route) ? `<meta property="og:image" content="${base}${photoByRoute.get(route)}" />` : '$&')
    .replace(/<meta property="og:image:width" content="1200" \/>/, photoByRoute.has(route) ? '<meta property="og:image:width" content="900" />' : '$&')
    .replace(/<meta property="og:image:height" content="630" \/>/, photoByRoute.has(route) ? '<meta property="og:image:height" content="570" />' : '$&')
    .replace(/<meta name="twitter:image" content=".*?" \/>/, photoByRoute.has(route) ? `<meta name="twitter:image" content="${base}${photoByRoute.get(route)}" />` : '$&');
  const target = isVercel ? join("dist", `${route}.html`) : join("dist", route, "index.html");
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);
}
await writeFile(
  "dist/404.html",
  shell.replace(/<meta name="robots" content="[^"]*"\s*\/>/, '<meta name="robots" content="noindex" />'),
);
console.log(`Generated ${routes.length} route files and sitemap.xml`);
