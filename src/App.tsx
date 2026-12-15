import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { cities, City, mainLocalServices, municipalities, projects, Service, services } from "./data";
import { Icon } from "./icon";
import WhatsApp from "./WhatsApp";
import CallbackButton from "./CallbackButton";
import { answerQuestion, normalize } from "./assistant-answer";
import { EMAIL, messageLinks, PHONE, PHONE_DISPLAY, PHONE_SECONDARY, PHONE_SECONDARY_NUMBER } from "./contact-links";

const SITE_URL = "https://www.paysagisteure.fr";
const municipalityBySlug = new Map(municipalities.map((entry) => [entry.slug, entry]));
type Municipality = (typeof municipalities)[number];

function usePageMeta(title: string, description: string, canonical = "/") {
  useEffect(() => {
    document.title = title;
    const setMeta = (selector: string, attribute: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement("meta");
        const [key, name] = selector.includes("property=")
          ? ["property", selector.match(/"(.+)"/)?.[1]]
          : ["name", selector.match(/"(.+)"/)?.[1]];
        if (name) element.setAttribute(key, name);
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, value);
    };
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", `${SITE_URL}${canonical}`);
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = `${SITE_URL}${canonical}`;
  }, [canonical, description, title]);
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const [visible, setVisible] = useState(false);
  const [node, setNode] = useState<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.08 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [node]);
  return (
    <div ref={setNode} className={`reveal ${visible ? "is-visible" : ""} ${className}`}>
      {children}
    </div>
  );
}

function Button({
  href,
  children,
  light = false,
  outline = false,
}: {
  href: string;
  children: React.ReactNode;
  light?: boolean;
  outline?: boolean;
}) {
  return (
    <a
      className={`button ${light ? "button-light" : ""} ${outline ? "button-outline" : ""}`}
      href={href}
    >
      {children}
      <Icon name="arrow" size={18} />
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 28);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  const grouped = [
    ["Aménagement extérieur", services.filter((s) => s.category === "Aménagement extérieur")],
    ["Élagage & arboriculture", services.filter((s) => s.category === "Élagage & arboriculture")],
    ["Création de jardin", services.filter((s) => s.category === "Création de jardin")],
    ["Entretien", services.filter((s) => s.category === "Entretien")],
  ] as const;
  return (
    <>
      <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
        <a href="/" aria-label="Paysagist'Eure, accueil" className="brand">
          <img src="/logo.svg" alt="Paysagist’Eure" />
        </a>
        <div className="header-actions">
          <a className="header-phone" href={`tel:${PHONE}`}>
            <span>Un projet ?</span>
            <strong>{PHONE_DISPLAY}</strong>
          </a>
          <button
            className="menu-trigger"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="main-menu"
          >
            <span>Menu</span>
            <i />
            <i />
          </button>
        </div>
      </header>
      <div id="main-menu" className={`menu-panel ${open ? "open" : ""}`} aria-hidden={!open}>
        <div className="menu-top">
          <img src="/logo.svg" alt="" />
          <button onClick={() => setOpen(false)} aria-label="Fermer le menu">
            <Icon name="close" size={27} />
          </button>
        </div>
        <div className="menu-layout">
          <div className="menu-primary">
            <p className="eyebrow">Navigation</p>
            <a href="/">Accueil</a>
            <a href="/realisations">Réalisations</a>
            <a href="/zones-intervention">Communes & zones d’intervention</a>
            <a href="/contact">Contact & devis</a>
          </div>
          <div className="menu-services">
            {grouped.map(([label, items]) => (
              <div key={label}>
                <p>{label}</p>
                {items.map((s) => (
                  <a key={s.slug} href={`/${s.slug}`}>
                    {s.nav}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="menu-footer">
          <span>Eure · Seine-Maritime limitrophe</span>
          <a href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </div>
    </>
  );
}

function Hero() {
  const [failed, setFailed] = useState(false);
  return (
    <section className="hero">
      {!failed && <img
        className="hero-image"
        src="/hero-jardin.webp"
        alt="Image d’illustration d’un jardin paysager devant une maison en pierre"
        fetchPriority="high"
        onError={() => setFailed(true)}
      />}
      <div className="hero-shade" />
      <div className="hero-content">
        <div className="hero-kicker">
          <span>Entreprise paysagiste</span>
          <i />
          Eure · 27
        </div>
        <h1>
          Paysagiste dans l’Eure <em>— jardins, arbres & extérieurs</em>
        </h1>
        <p>
          Paysagist’Eure accompagne particuliers et professionnels pour aménager, créer, élaguer et
          entretenir leurs espaces verts dans l’Eure et les secteurs limitrophes.
        </p>
        <div className="hero-buttons">
          <Button href="/contact" light>
            Demander un devis gratuit
          </Button>
          <a className="call-link" href={`tel:${PHONE}`}>
            <Icon name="phone" /> Appeler le {PHONE_DISPLAY}
          </a>
          <CallbackButton />
        </div>
      </div>
      <div className="hero-foot">
        {[
          "Aménagement paysager",
          "Élagage & abattage",
          "Création de jardin",
          "Entretien des espaces verts",
        ].map((item, i) => (
          <div key={item}>
            <span>0{i + 1}</span>
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="section intro-section">
      <Reveal className="intro-grid">
        <div>
          <p className="eyebrow">Paysagist’Eure</p>
          <h2>
            Le paysage dans son <em>ensemble.</em>
          </h2>
        </div>
        <div className="intro-copy">
          <p className="lead">
            Un extérieur réussi ne se résume pas à une pelouse tondue. Il demande une vision
            d’ensemble, une préparation précise et des gestes adaptés au vivant.
          </p>
          <p>
            De la plantation d’un arbre à la création d’une allée, de l’élagage à la remise en état
            complète d’un terrain, nous coordonnons les travaux avec une même exigence de propreté
            et de cohérence.
          </p>
          <a className="text-link" href="/contact">
            Parler de votre projet <Icon name="arrow" />
          </a>
        </div>
      </Reveal>
      <Reveal className="manifesto">
        <div className="manifesto-mark">
          <Icon name="leaf" size={52} />
        </div>
        <p>
          Concevoir avec le terrain.
          <br />
          Intervenir avec justesse.
          <br />
          <em>Soigner chaque finition.</em>
        </p>
        <span>Notre approche</span>
      </Reveal>
    </section>
  );
}

function Expertise() {
  const cards = [
    {
      number: "01",
      title: "Aménager",
      text: "Reliefs, circulations, clôtures, pavés, plantations et finitions composent un extérieur cohérent.",
      link: "/amenagement-paysager-eure",
      image: "/realisations/enrochement-plantation.webp",
    },
    {
      number: "02",
      title: "Créer",
      text: "Pelouses, massifs et plantations donnent une nouvelle structure au jardin, pensée pour durer.",
      link: "/creation-pelouse-eure",
      image: "/realisations/pelouse-neuve.webp",
    },
    {
      number: "03",
      title: "Préserver",
      text: "Élagage, taille et abattage répondent aux besoins de sécurité et d’équilibre du patrimoine arboré.",
      link: "/elagage-eure",
      image: "/realisations/elagage.webp",
    },
    {
      number: "04",
      title: "Entretenir",
      text: "Des interventions ponctuelles ou saisonnières pour conserver des espaces propres et vivants.",
      link: "/entretien-jardin-eure",
      image: "/realisations/jardin-entretenu.webp",
    },
  ];
  return (
    <section className="section expertise-section">
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow">Nos domaines d’expertise</p>
          <h2>
            Un seul interlocuteur,
            <br />
            <em>du sol à la cime.</em>
          </h2>
        </div>
        <p>
          Une maîtrise transversale des travaux extérieurs pour traiter votre projet dans sa
          globalité.
        </p>
      </Reveal>
      <div className="expertise-grid">
        {cards.map((card) => (
          <Reveal key={card.number} className="expertise-card">
            <img src={card.image} alt="" loading="lazy" />
            <div className="expertise-overlay" />
            <span>{card.number}</span>
            <div>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <a href={card.link} aria-label={`Découvrir : ${card.title}`}>
                <Icon name="arrow" />
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ServicesMarquee() {
  return (
    <section className="services-section">
      <div className="marquee" aria-hidden="true">
        <div>
          {services.slice(0, 9).map((s) => (
            <span key={s.slug}>
              {s.nav}
              <i />
            </span>
          ))}
        </div>
      </div>
      <div className="service-list">
        <p className="eyebrow">Toutes les prestations</p>
        {services.map((service, i) => (
          <a href={`/${service.slug}`} key={service.slug}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            <strong>{service.nav}</strong>
            <small>{service.category}</small>
            <Icon name="arrow" />
          </a>
        ))}
      </div>
    </section>
  );
}

function ProjectGallery({ full = false }: { full?: boolean }) {
  const [active, setActive] = useState<number | null>(null);
  const visible = full ? projects : projects.slice(0, 6);
  return (
    <section className={`section projects-section ${full ? "projects-full" : ""}`}>
      {!full && (
        <Reveal className="section-heading light">
          <div>
            <p className="eyebrow">Chantiers réalisés</p>
            <h2>
              La preuve par
              <br />
              <em>le terrain.</em>
            </h2>
          </div>
          <p>
            Des photographies de travaux réellement réalisés par Paysagist’Eure, présentées sans
            mise en scène artificielle.
          </p>
        </Reveal>
      )}
      <div className="projects-grid">
        {visible.map((project, i) => (
          <Reveal className={`project-card project-${i % 6}`} key={project.src}>
            <button onClick={() => setActive(i)} aria-label={`Agrandir : ${project.title}`}>
              <img src={project.src} alt={project.title} loading="lazy" />
              <div>
                <span>{project.category}</span>
                <h3>{project.title}</h3>
                <i>
                  <Icon name="plus" />
                </i>
              </div>
            </button>
          </Reveal>
        ))}
      </div>
      {!full && (
        <div className="center">
          <Button href="/realisations" outline>
            Voir toutes les réalisations
          </Button>
        </div>
      )}
      {active !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={visible[active].title}
          onClick={() => setActive(null)}
        >
          <button aria-label="Fermer">
            <Icon name="close" size={28} />
          </button>
          <img src={visible[active].src} alt={visible[active].title} />
          <p>{visible[active].title}</p>
        </div>
      )}
    </section>
  );
}

function HighlightSections() {
  const items = [
    {
      label: "Aménagement extérieur",
      title: "Donner une structure claire à chaque espace.",
      text: "Une allée qui guide naturellement, un massif qui équilibre une façade, une clôture qui s’intègre au jardin : chaque élément répond à un usage et participe à la composition.",
      image: "/realisations/terrasse-piscine.webp",
      link: "/amenagement-paysager-eure",
    },
    {
      label: "Élagage & arboriculture",
      title: "Observer l’arbre avant de décider du geste.",
      text: "Nous adaptons la méthode à l’objectif, à l’essence, à la hauteur et aux contraintes alentour. Une taille n’est jamais automatique : elle doit être utile, ciblée et organisée.",
      image: "/realisations/elagage.webp",
      link: "/elagage-eure",
    },
    {
      label: "Entretien des espaces verts",
      title: "Des extérieurs nets, sans perdre le caractère du vivant.",
      text: "Tonte, taille, débroussaillage, massifs et nettoyage saisonnier sont coordonnés pour garder un jardin agréable, accessible et cohérent au fil des saisons.",
      image: "/realisations/jardin-entretenu.webp",
      link: "/entretien-jardin-eure",
    },
    {
      label: "Travaux de mini-pelle",
      title: "Préparer précisément le terrain avant de construire le décor.",
      text: "Décaissement, nivellement et préparation des supports rendent possibles les aménagements durables, y compris lorsque l’accès au chantier est contraint.",
      image: "/realisations/mini-pelle.webp",
      link: "/travaux-mini-pelle-eure",
    },
  ];
  return (
    <section className="highlight-wrap">
      {items.map((item, i) => (
        <Reveal className={`highlight ${i % 2 ? "reverse" : ""}`} key={item.label}>
          <div className="highlight-image">
            <img src={item.image} alt={item.label} loading="lazy" />
            <span>0{i + 1}</span>
          </div>
          <div className="highlight-copy">
            <p className="eyebrow">{item.label}</p>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
            <a className="text-link" href={item.link}>
              Découvrir la prestation <Icon name="arrow" />
            </a>
          </div>
        </Reveal>
      ))}
    </section>
  );
}

function AreaSection() {
  return (
    <section className="section area-section">
      <Reveal className="area-layout">
        <div className="area-copy">
          <p className="eyebrow">Zone d’intervention</p>
          <h2>
            Autour de Vernon,
            <br />
            <em>dans l’Eure & au-delà.</em>
          </h2>
          <p>
            Nous étudions les projets dans l’Eure et les secteurs limitrophes accessibles. La
            faisabilité dépend de la nature des travaux, du volume du chantier et des accès.
          </p>
          <div className="area-badges">
            <span>27 Eure</span>
            <span>76 Secteurs limitrophes</span>
            <span>78 Selon projet</span>
          </div>
          <Button href="/zones-intervention">Explorer les communes</Button>
        </div>
        <div className="area-map" aria-label="Zone d'intervention schématique">
          <div className="map-rings" />
          <div className="map-center">
            <i />
            <strong>Vernon</strong>
            <span>Zone principale</span>
          </div>
          {["Les Andelys", "Évreux", "Gisors", "Louviers", "Pacy-sur-Eure"].map((city, i) => (
            <span key={city} className={`map-city map-city-${i}`}>
              {city}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function Process() {
  const steps = [
    ["01", "Échange", "Vous décrivez votre besoin, la commune et les contraintes principales."],
    [
      "02",
      "Observation",
      "Le projet est précisé à partir des accès, du terrain et du résultat recherché.",
    ],
    ["03", "Proposition", "Vous recevez une proposition adaptée au périmètre réellement défini."],
    [
      "04",
      "Réalisation",
      "Le chantier est organisé avec attention pour les abords et les finitions.",
    ],
  ];
  return (
    <section className="process-section section">
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow">Une démarche simple</p>
          <h2>
            Votre projet,
            <br />
            <em>étape par étape.</em>
          </h2>
        </div>
        <p>
          Un échange clair dès le départ permet de qualifier le chantier sans promesse
          approximative.
        </p>
      </Reveal>
      <div className="process-grid">
        {steps.map(([n, title, text]) => (
          <Reveal key={n} className="process-step">
            <span>{n}</span>
            <i />
            <h3>{title}</h3>
            <p>{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const faq = [
  [
    "Dans quelles communes intervenez-vous ?",
    "Paysagist’Eure intervient principalement autour de Vernon et étudie les projets dans l’ensemble de l’Eure ainsi que dans les secteurs limitrophes de Seine-Maritime et des Yvelines. La distance est appréciée selon la nature du chantier.",
  ],
  [
    "Réalisez-vous uniquement l’entretien courant ?",
    "Non. L’entreprise intervient aussi en aménagement paysager, plantation, création de pelouse, pose de clôtures et de pavés, travaux de mini-pelle, élagage et abattage.",
  ],
  [
    "Comment obtenir un devis ?",
    `Appelez le ${PHONE_DISPLAY} ou utilisez le formulaire. Indiquez la commune, la prestation et, si possible, les dimensions ou contraintes d’accès. Les photographies peuvent ensuite être jointes à votre email.`,
  ],
  [
    "Pouvez-vous annoncer un tarif immédiatement ?",
    "Un prix sérieux dépend de la surface, des accès, du volume à évacuer, du matériel nécessaire et du niveau de finition. Nous ne publions donc pas de tarifs génériques qui pourraient être trompeurs.",
  ],
];

function FAQ({ items = faq }: { items?: string[][] }) {
  return (
    <section className="section faq-section">
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow">Questions fréquentes</p>
          <h2>
            Des réponses
            <br />
            <em>sans détour.</em>
          </h2>
        </div>
      </Reveal>
      <div className="faq-list">
        {items.map(([q, a], i) => (
          <details key={q} open={i === 0}>
            <summary>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {q}
              <Icon name="plus" />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function QuoteForm({ city = "", service = "" }: { city?: string; service?: string }) {
  const [files, setFiles] = useState("");
  const [prepared, setPrepared] = useState<ReturnType<typeof messageLinks> & { body: string }>();
  const [copied, setCopied] = useState("");
  const draft = new URLSearchParams(window.location.search);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [
      "Bonjour Paysagist’Eure,",
      "",
      `Nom : ${data.get("name")}`,
      `Téléphone : ${data.get("phone")}`,
      data.get("email") ? `Email : ${data.get("email")}` : "",
      `Commune : ${data.get("city")}`,
      `Prestation : ${data.get("service")}`,
      `Disponibilités : ${data.get("availability") || "Non précisées"}`,
      "",
      "Description du projet :",
      String(data.get("message")),
      "",
      files ? `Photos sélectionnées à joindre manuellement : ${files}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    const links = messageLinks(`Demande de devis – ${data.get("city")}`, body, String(data.get("recipient")), navigator.userAgent, navigator.maxTouchPoints > 1);
    setPrepared({ ...links, body });
    setCopied("");
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    window.location.href = submitter?.value === "sms" ? links.sms : links.gmail;
  }
  return (
    <form className="quote-form" onSubmit={submit}>
      <div className="field-row">
        <label>
          Nom et prénom
          <input name="name" required autoComplete="name" maxLength={100} />
        </label>
        <label>
          Téléphone
          <input name="phone" required type="tel" autoComplete="tel" />
        </label>
      </div>
      <div className="field-row">
        <label>
          Votre email (facultatif)
          <input name="email" type="email" autoComplete="email" />
        </label>
        <label>
          Commune
          <input name="city" required autoComplete="address-level2" defaultValue={city || draft.get("commune") || ""} maxLength={100} />
        </label>
      </div>
      <label>
        Type de prestation
        <select name="service" required defaultValue={service || draft.get("prestation") || ""}>
          <option value="" disabled>
            Sélectionnez une prestation
          </option>
          {services.map((s) => (
            <option key={s.slug}>{s.nav}</option>
          ))}
        </select>
      </label>
      <label>
        Description du projet
        <textarea
          name="message"
          rows={4}
          required
          maxLength={1500}
          placeholder="Surface, accès, résultat souhaité…"
        />
      </label>
      <div className="field-row">
        <label>
          Disponibilités souhaitées
          <input name="availability" placeholder="Ex. semaine, matin…" />
        </label>
        <label className="file-field">
          Photographies
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) =>
              setFiles(
                Array.from(e.target.files || [])
                  .map((f) => f.name)
                  .join(", "),
              )
            }
          />
          <span>{files || "Choisir des images"}</span>
        </label>
      </div>
      <label className="consent">
        <input type="checkbox" required />{" "}
        <span>
          J’accepte que mes informations soient utilisées uniquement pour répondre à cette demande.{" "}
          <a href="/politique-confidentialite">En savoir plus</a>.
        </span>
      </label>
      <label>
        Destinataire SMS
        <select name="recipient" defaultValue={PHONE}>
          <option value={PHONE}>{PHONE_DISPLAY} · Principal</option>
          <option value={PHONE_SECONDARY_NUMBER}>{PHONE_SECONDARY} · Secondaire</option>
        </select>
      </label>
      <div className="flex flex-wrap gap-3">
        <button className="button form-button" type="submit" name="channel" value="gmail">
          Ouvrir dans Gmail <Icon name="mail" size={18} />
        </button>
        <button className="button form-button" type="submit" name="channel" value="sms">
          Ouvrir dans SMS <Icon name="arrow" size={18} />
        </button>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-[#4f6057]">
        Le message et le destinataire sont préremplis. Appuyez sur « Envoyer » dans votre application. Les photos sont à joindre dans l’application.
      </p>
      {prepared && <div className="mt-4 rounded-lg border border-[#80968b] p-4 text-sm">
        <p role="status">{copied || "Brouillon prêt. Si l’application ne s’ouvre pas, utilisez l’un de ces liens :"}</p>
        <div className="flex flex-wrap gap-x-4">
          <a className="inline-flex min-h-11 items-center underline" href={prepared.gmailWeb} target="_blank" rel="noreferrer">Gmail sur le Web</a>
          <a className="inline-flex min-h-11 items-center underline" href={prepared.mail}>Autre messagerie</a>
          <a className="inline-flex min-h-11 items-center underline" href={prepared.sms}>Réessayer le SMS</a>
          <button className="min-h-11 underline" type="button" onClick={async () => {
            try { await navigator.clipboard.writeText(prepared.body); setCopied("Message copié."); }
            catch { setCopied("Copie automatique indisponible. Vous pouvez sélectionner le brouillon ci-dessous."); }
          }}>Copier le texte</button>
        </div>
        <details><summary className="flex min-h-11 items-center underline">Afficher le brouillon</summary><pre className="whitespace-pre-wrap break-words font-sans">{prepared.body}</pre></details>
      </div>}
    </form>
  );
}

function ContactSection({ city, service }: { city?: string; service?: string }) {
  return (
    <section id="devis" className="contact-section">
      <div className="contact-copy">
        <p className="eyebrow">Demande de devis</p>
        <h2>
          Commençons par
          <br />
          <em>votre terrain.</em>
        </h2>
        <p>
          Décrivez-nous le projet. Pour un échange immédiat, le téléphone reste le moyen le plus
          direct.
        </p>
        <a className="big-phone" href={`tel:${PHONE}`}>
          <span>Appeler maintenant</span>
          {PHONE_DISPLAY}
        </a>
        <a className="secondary-phone" href="tel:0620120549">
          Ligne secondaire · {PHONE_SECONDARY}
        </a>
        <a className="mail-link" href={`mailto:${EMAIL}`}>
          <Icon name="mail" />
          {EMAIL}
        </a>
        <CallbackButton className="mt-6" />
      </div>
      <QuoteForm city={city} service={service} />
    </section>
  );
}

function HomePage() {
  usePageMeta(
    "Paysagiste dans l’Eure (27) | Paysagist’Eure",
    "Aménagement extérieur, élagage, création et entretien de jardin autour de Vernon, dans l’Eure et les secteurs limitrophes.",
    "/",
  );
  return (
    <>
      <Hero />
      <Intro />
      <Expertise />
      <ServicesMarquee />
      <ProjectGallery />
      <HighlightSections />
      <AreaSection />
      <Process />
      <FAQ />
      <ContactSection />
    </>
  );
}

function InnerHero({
  eyebrow,
  title,
  text,
  image,
  municipality,
}: {
  eyebrow: string;
  title: string;
  text: string;
  image?: string;
  municipality?: Municipality;
}) {
  const [failed, setFailed] = useState(false);
  const src = municipality?.photo || image;
  return (
    <section className="inner-hero">
      {src && !failed && <img src={src} alt={municipality ? `Photographie aérienne IGN centrée sur ${municipality.name}` : ""} onError={() => setFailed(true)} />}
      <div className="inner-shade" />
      {municipality && <a className="hero-photo-credit" href={municipality.source} target="_blank" rel="noreferrer">
        {failed ? "Voir la photographie aérienne à la source" : "BD ORTHO® · IGN / Géoplateforme"}
      </a>}
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{text}</p>
        <div className="inner-actions">
          <Button href={municipality ? "#devis" : "/contact"} light>
            Demander un devis
          </Button>
          <a href={`tel:${PHONE}`}>
            <Icon name="phone" />
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}

function Breadcrumbs({ items }: { items: [string, string][] }) {
  return (
    <nav className="breadcrumbs" aria-label="Fil d’Ariane">
      <a href="/">Accueil</a>
      {items.map(([label, href], i) => (
        <span key={href}>/ {i === items.length - 1 ? label : <a href={href}>{label}</a>}</span>
      ))}
    </nav>
  );
}

function StructuredData({ service, city }: { service?: Service; city?: City }) {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "page-schema";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
          "@id": `${SITE_URL}/#business`,
          name: "Paysagist’Eure",
          telephone: `+33${PHONE.slice(1)}`,
          email: EMAIL,
          areaServed: ["Eure", "Seine-Maritime"],
          taxID: "94245241800018",
          url: SITE_URL,
          image: `${SITE_URL}/og-image.jpg`,
        },
        ...(service
          ? [
              {
                "@type": "Service",
                name: service.title,
                description: service.intro,
                provider: { "@id": `${SITE_URL}/#business` },
                areaServed: city?.name || "Eure",
              },
            ]
          : []),
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Accueil", item: SITE_URL },
            {
              "@type": "ListItem",
              position: 2,
              name: city?.name || service?.title || "Paysagist’Eure",
              item: window.location.href,
            },
          ],
        },
      ],
    });
    document.getElementById("page-schema")?.remove();
    document.head.appendChild(script);
    return () => script.remove();
  }, [city, service]);
  return null;
}

function ServicePage({ service, city }: { service: Service; city?: City }) {
  const localTitle = city ? `${service.nav} à ${city.name}` : service.title;
  const slug = city ? `/${service.shortSlug}-${city.slug}` : `/${service.slug}`;
  const description = city
    ? `${service.nav} à ${city.name} par Paysagist’Eure. ${service.intro} Devis au ${PHONE_DISPLAY}.`
    : `${service.title} : ${service.intro} Intervention autour de Vernon et dans l’Eure.`;
  usePageMeta(`${localTitle} | Paysagist’Eure`, description, slug);
  const localFaq = city
    ? [
        [
          `Intervenez-vous pour ${service.nav.toLowerCase()} à ${city.name} ?`,
          `Oui, Paysagist’Eure étudie les demandes à ${city.name} et dans les communes voisines selon la nature et le volume du chantier.`,
        ],
        [
          `Comment préparer une demande à ${city.name} ?`,
          `Indiquez l’adresse du chantier, les accès, les dimensions approximatives et l’objectif recherché. Des photos permettent de mieux qualifier la demande.`,
        ],
        [
          `Quelles communes voisines sont desservies ?`,
          `Les demandes à ${city.neighbors
            .map((slug) => cities.find((c) => c.slug === slug)?.name)
            .filter(Boolean)
            .join(", ")} peuvent également être étudiées.`,
        ],
      ]
    : [
        [
          `Quand faire appel à Paysagist’Eure pour cette prestation ?`,
          service.situations.join(" ; ") + ". Un échange permet de confirmer la méthode adaptée.",
        ],
        [
          "Comment le chantier est-il préparé ?",
          `Nous commençons par comprendre l’objectif et les contraintes d’accès. Les principales étapes sont : ${service.methods.join(", ").toLowerCase()}.`,
        ],
        [
          "Où intervenez-vous ?",
          "Les projets sont étudiés autour de Vernon, dans l’Eure et dans les secteurs limitrophes accessibles selon leur nature.",
        ],
      ];
  return (
    <>
      <StructuredData service={service} city={city} />
      <InnerHero
        eyebrow={city ? `${service.category} · ${city.department}` : service.category}
        title={localTitle}
        text={city ? `${service.intro} ${city.context}` : service.intro}
        image={city ? undefined : service.image}
        municipality={city ? municipalityBySlug.get(city.slug) : undefined}
      />
      <main className="detail-main">
        <Breadcrumbs
          items={
            city
              ? [
                  [`Paysagiste à ${city.name}`, `/paysagiste-${city.slug}`],
                  [service.nav, slug],
                ]
              : [[service.nav, slug]]
          }
        />
        <section className="detail-intro">
          <Reveal>
            <p className="eyebrow">La prestation</p>
            <h2>
              {city
                ? `Une intervention adaptée aux extérieurs de ${city.name}.`
                : "Une réponse précise, adaptée au terrain."}
            </h2>
          </Reveal>
          <Reveal>
            <p className="lead">{service.detail}</p>
            {city && <p>{city.needs}</p>}
            <p>
              Avant toute proposition, nous prenons en compte les accès, l’état de l’existant, le
              résultat recherché et les éventuelles évacuations. Cette qualification évite les
              solutions standard qui ne correspondent pas au chantier.
            </p>
          </Reveal>
        </section>
        <section className="detail-columns">
          <Reveal>
            <span>01</span>
            <h3>Quand intervenir ?</h3>
            {service.situations.map((x) => (
              <p key={x}>
                <Icon name="check" />
                {x}
              </p>
            ))}
          </Reveal>
          <Reveal>
            <span>02</span>
            <h3>Notre méthode</h3>
            {service.methods.map((x) => (
              <p key={x}>
                <Icon name="check" />
                {x}
              </p>
            ))}
          </Reveal>
          <Reveal>
            <span>03</span>
            <h3>Ce que cela apporte</h3>
            {service.benefits.map((x) => (
              <p key={x}>
                <Icon name="check" />
                {x}
              </p>
            ))}
          </Reveal>
        </section>
        <section className="service-visual">
          <img
            src={service.image}
            alt="Photographie de chantier fournie par Paysagist’Eure"
          />
          <div>
            <p className="eyebrow">Un projet concret ?</p>
            <h2>Faisons le point sur votre terrain.</h2>
            <p>
              Un devis pertinent commence par quelques informations simples : commune, accès,
              dimensions approximatives et résultat attendu.
            </p>
            <Button href="/contact" light>
              Décrire mon projet
            </Button>
          </div>
        </section>
        <section className="related">
          <p className="eyebrow">À découvrir aussi</p>
          <h2>Prestations complémentaires</h2>
          <div>
            {(city ? mainLocalServices : services)
              .filter((s) => s.slug !== service.slug)
              .slice(0, 4)
              .map((s) => (
                <a key={s.slug} href={city ? `/${s.shortSlug}-${city.slug}` : `/${s.slug}`}>
                  <span>{s.category}</span>
                  <strong>{s.nav}</strong>
                  <Icon name="arrow" />
                </a>
              ))}
          </div>
        </section>
        {city && (
          <section className="nearby">
            <p className="eyebrow">À proximité de {city.name}</p>
            {city.neighbors.map((slug) => {
              const c = cities.find((x) => x.slug === slug);
              return (
                c && (
                  <a href={`/${service.shortSlug}-${c.slug}`} key={slug}>
                    {service.nav} à {c.name}
                    <Icon name="arrow" />
                  </a>
                )
              );
            })}
          </section>
        )}
        <FAQ items={localFaq} />
      </main>
      <ContactSection city={city?.name} service={service.nav} />
    </>
  );
}

function CityPage({ city }: { city: City }) {
  usePageMeta(
    `Paysagiste à ${city.name} | Paysagist’Eure`,
    `Paysagiste à ${city.name} : aménagement extérieur, élagage, création et entretien de jardin. Demandez un devis à Paysagist’Eure.`,
    `/paysagiste-${city.slug}`,
  );
  return (
    <>
      <StructuredData city={city} />
      <InnerHero
        eyebrow={`Zone d’intervention · ${city.department}`}
        title={`Paysagiste à ${city.name}`}
        text={`${city.context} Paysagist’Eure y étudie les projets d’aménagement, d’arboriculture et d’entretien.`}
        municipality={municipalityBySlug.get(city.slug)}
      />
      <main className="detail-main">
        <Breadcrumbs items={[[`Paysagiste à ${city.name}`, `/paysagiste-${city.slug}`]]} />
        <section className="detail-intro">
          <Reveal>
            <p className="eyebrow">Un service de proximité</p>
            <h2>Penser le jardin selon son usage et son environnement.</h2>
          </Reveal>
          <Reveal>
            <p className="lead">{city.needs}</p>
            <p>
              Chaque demande est examinée selon la nature des travaux, la surface, les accès et les
              moyens nécessaires. Cette approche permet de proposer une intervention cohérente
              plutôt qu’une réponse générique.
            </p>
          </Reveal>
        </section>
        <section className="local-services">
          <p className="eyebrow">Services disponibles</p>
          <h2>Que pouvons-nous réaliser à {city.name} ?</h2>
          <div>
            {mainLocalServices.map((s) => (
              <a href={`/${s.shortSlug}-${city.slug}`} key={s.slug}>
                <span>{s.category}</span>
                <strong>{s.nav}</strong>
                <p>{s.intro}</p>
                <Icon name="arrow" />
              </a>
            ))}
          </div>
        </section>
        <section className="nearby">
          <p className="eyebrow">Communes voisines</p>
          {city.neighbors.map((slug) => {
            const c = cities.find((x) => x.slug === slug);
            return (
              c && (
                <a href={`/paysagiste-${c.slug}`} key={slug}>
                  Paysagiste à {c.name}
                  <Icon name="arrow" />
                </a>
              )
            );
          })}
        </section>
        <FAQ
          items={[
            [
              `Quels travaux réalisez-vous à ${city.name} ?`,
              "Paysagist’Eure intervient en aménagement paysager, création de pelouse et de massifs, clôtures, entretien, taille, débroussaillage, élagage et abattage.",
            ],
            [
              `Comment demander un devis à ${city.name} ?`,
              `Appelez le ${PHONE_DISPLAY} ou préparez votre demande par email en indiquant la commune, les accès et la prestation souhaitée.`,
            ],
            [
              "Les déplacements sont-ils toujours possibles ?",
              "Chaque chantier est étudié selon sa localisation, son volume et les moyens nécessaires. Une prise de contact permet de confirmer la faisabilité.",
            ],
          ]}
        />
      </main>
      <ContactSection city={city.name} />
    </>
  );
}

function ZonesPage() {
  const [query, setQuery] = useState("");
  const eurois = municipalities.filter((entry) => entry.code.startsWith("27"));
  const term = normalize(query);
  const entries = eurois.filter((entry) => !term || normalize(entry.name).includes(term) || entry.code.includes(term));
  usePageMeta(
    "Zones d’intervention | Paysagist’Eure",
    "Paysagist’Eure intervient autour de Vernon, dans l’Eure et étudie les projets dans les secteurs limitrophes.",
    "/zones-intervention",
  );
  return (
    <>
      <InnerHero
        eyebrow="Eure · secteurs limitrophes"
        title="Nos zones d’intervention"
        text="Une couverture raisonnée autour de Vernon, adaptée à la nature et au volume de chaque chantier."
        municipality={municipalityBySlug.get("vernon")}
      />
      <main className="detail-main zones-page">
        <Breadcrumbs items={[["Zones d’intervention", "/zones-intervention"]]} />
        <section className="detail-intro">
          <div>
            <p className="eyebrow">Couverture géographique</p>
            <h2>300 communes dans l’Eure, autour de Vernon.</h2>
          </div>
          <div>
            <p className="lead">
              Recherchez votre commune par son nom ou son code INSEE, puis ouvrez sa fiche pour voir sa photographie aérienne.
            </p>
            <p>
              Les communes non listées peuvent néanmoins être étudiées. Contactez-nous avec
              l’adresse et la nature des travaux pour vérifier la faisabilité.
            </p>
          </div>
        </section>
        <section className="mx-auto max-w-[1420px] px-[clamp(22px,7vw,120px)]">
          <label className="flex max-w-lg flex-col gap-2 text-sm font-bold">Rechercher une commune
            <input className="min-h-12 rounded-lg border border-[#82968c] bg-white px-4 font-normal" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ex. Vernon, Évreux ou 27681" />
          </label>
          <p className="my-5 text-sm text-[#45584d]" role="status">{entries.length} sur {eurois.length} communes de l’Eure · <a href="https://geo.api.gouv.fr/decoupage-administratif/communes" className="underline">Source : API Découpage administratif</a></p>
          {entries.length ? <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {entries.map((entry) => <li key={entry.code}><a className="flex min-h-16 items-center justify-between gap-3 rounded-lg border border-[#d1d8ce] bg-[#f3f0e7] px-4 py-3 text-sm font-bold text-[#123727] hover:bg-[#e2e9db]" href={`/paysagiste-${entry.slug}`}>
              <span>{entry.name}<span className="block font-normal">INSEE {entry.code}</span></span><Icon name="arrow" size={18} />
            </a></li>)}
          </ul> : <p>Aucun résultat. Essayez un autre nom ou code INSEE.</p>}
          <p className="mt-8 text-sm"><a className="inline-flex min-h-11 items-center underline" href="/paysagiste-bonnieres-sur-seine">Secteur limitrophe : Bonnières-sur-Seine</a></p>
        </section>
      </main>
      <ContactSection />
    </>
  );
}

function MunicipalityPage({ entry }: { entry: Municipality }) {
  usePageMeta(`Paysagiste à ${entry.name} | Paysagist’Eure`, `Demandez à Paysagist’Eure d’étudier votre projet à ${entry.name}.`, `/paysagiste-${entry.slug}`);
  return <>
    <InnerHero eyebrow="Commune de l’Eure · 27" title={`Paysagiste à ${entry.name}`} text="Décrivez votre chantier pour que l’équipe puisse confirmer la faisabilité du déplacement et vous proposer un devis." municipality={entry} />
    <main className="detail-main">
      <Breadcrumbs items={[["Communes", "/zones-intervention"], [entry.name, `/paysagiste-${entry.slug}`]]} />
      <section className="detail-intro">
        <div><p className="eyebrow">INSEE {entry.code}</p><h2>Votre projet à {entry.name}</h2></div>
        <div><p className="lead">Aménagement extérieur, création de jardin, entretien et élagage : précisez les travaux envisagés, les accès et la surface à traiter.</p>
        {entry.distance !== undefined && <p>Commune située à environ {entry.distance.toLocaleString("fr-FR")} km à vol d’oiseau du centre de Vernon.</p>}
        <a className="text-link" href="/zones-intervention">Voir toutes les communes <Icon name="arrow" /></a></div>
      </section>
    </main>
    <ContactSection city={entry.name} />
  </>;
}

function ContactPage() {
  usePageMeta(
    "Demande de devis | Paysagist’Eure",
    `Contactez Paysagist’Eure au ${PHONE_DISPLAY} pour votre projet d’aménagement, d’élagage ou d’entretien.`,
    "/contact",
  );
  return (
    <>
      <InnerHero
        eyebrow="Contact & devis"
        title="Parlons de votre extérieur"
        text="Un projet clairement décrit permet un premier échange plus précis. Le devis est gratuit."
        image="/realisations/enrochement-plantation.webp"
      />
      <ContactSection />
    </>
  );
}

function GalleryPage() {
  usePageMeta(
    "Réalisations | Paysagist’Eure",
    "Découvrez des chantiers réellement réalisés par Paysagist’Eure : aménagement, plantation, pelouse, allées et travaux arboricoles.",
    "/realisations",
  );
  return (
    <>
      <InnerHero
        eyebrow="Nos réalisations"
        title="Des chantiers, pas des promesses"
        text="Toutes les images de cette galerie proviennent des photographies de réalisations fournies par Paysagist’Eure."
        image="/realisations/terrasse-piscine.webp"
      />
      <ProjectGallery full />
      <ContactSection />
    </>
  );
}

function LegalPage({ privacy = false }: { privacy?: boolean }) {
  const title = privacy ? "Politique de confidentialité" : "Mentions légales";
  usePageMeta(
    `${title} | Paysagist’Eure`,
    `${title} du site Paysagist’Eure.`,
    privacy ? "/politique-confidentialite" : "/mentions-legales",
  );
  return (
    <main className="legal-page">
      <Breadcrumbs
        items={[[title, privacy ? "/politique-confidentialite" : "/mentions-legales"]]}
      />
      <p className="eyebrow">Informations</p>
      <h1>{title}</h1>
      {privacy ? (
        <>
          <h2>Données du formulaire</h2>
          <p>
            Le formulaire prépare un brouillon dans Gmail, dans votre messagerie ou dans votre application SMS. Le site ne stocke pas le formulaire. Le service de messagerie choisi reçoit les données nécessaires pour préparer le brouillon ; l’envoi à Paysagist’Eure reste sous votre contrôle.
          </p>
          <h2>Finalité et conservation</h2>
          <p>
            Les informations reçues par email sont utilisées uniquement pour répondre à votre
            demande de contact ou de devis. Vous pouvez demander leur suppression en écrivant à{" "}
            {EMAIL}.
          </p>
          <h2>Cookies</h2>
          <p>
            Cette version du site n’installe aucun outil publicitaire ni cookie de mesure
            d’audience.
          </p>
        </>
      ) : (
        <>
          <h2>Éditeur du site</h2>
          <p>
            <strong>Paysagist’Eure</strong>
            <br />
            Aménagement extérieur – Paysage – Élagage – Entretien des espaces verts
            <br />
            SIRET : 942 452 418 00018
            <br />
            Téléphone : {PHONE_DISPLAY}
            <br />
            Email : {EMAIL}
          </p>
          <h2>Adresse et hébergement</h2>
          <p>
            Aucune adresse physique n’a été communiquée et ne peut donc être publiée. Les
            informations d’hébergement seront à compléter avec les coordonnées du compte Vercel
            utilisé lors de la mise en production.
          </p>
          <h2>Propriété des contenus</h2>
          <p>
            Les photographies de réalisations sont fournies par Paysagist’Eure. Toute reproduction
            est interdite sans autorisation préalable.
          </p>
        </>
      )}
    </main>
  );
}

function Assistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ question: string; reply: string; slug?: string }[]>([]);
  const [city, setCity] = useState("");
  const [service, setService] = useState<Service>();
  const log = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  function close() {
    setOpen(false);
    trigger.current?.focus();
  }
  useEffect(() => { if (open) field.current?.focus(); }, [open]);
  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [messages, open]);
  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = input.trim();
    if (!question) return;
    const answer = answerQuestion(question, city, service?.shortSlug);
    setCity(answer.city);
    setService(answer.service);
    setMessages((old) => [...old, { question, reply: answer.reply, slug: answer.service?.slug }]);
    setInput("");
    field.current?.focus();
  }
  const params = new URLSearchParams();
  if (city) params.set("commune", city);
  if (service) params.set("prestation", service.nav);
  return (
    <div className={`assistant ${open ? "open" : ""}`}>
      {open && (
        <section className="assistant-panel" id="assistant-panel" aria-label="Conversation avec Paysagist’Eure" onKeyDown={(event) => { if (event.key === "Escape") close(); }}>
          <div className="assistant-head">
            <div>
              <span>Assistant Paysagist’Eure</span>
              <small>Conseils sur les prestations et le devis</small>
            </div>
            <button className="grid min-h-11 min-w-11 place-items-center" onClick={close} aria-label="Fermer l’assistant">
              <Icon name="close" />
            </button>
          </div>
          <div className="assistant-body" ref={log} role="log" aria-label="Messages" aria-live="polite">
            <div className="assistant-message">
              Bonjour et bienvenue chez Paysagist’Eure ! Comment pouvons-nous vous aider pour votre
              jardin ou votre aménagement extérieur ?
            </div>
            {!messages.length && <p className="assistant-message">Par exemple : « Comment se déroule un élagage à Vernon ? » ou « Vaut-il mieux semer ou poser du gazon en rouleaux ? » Je réponds à partir des informations de l’entreprise, sans consulter son planning.</p>}
            {messages.map(({ question, reply, slug }, index) => <div key={index}>
              <p className="assistant-message response">{question}</p>
              <div className="assistant-message">{reply}{slug && <a className="mt-1 flex min-h-11 items-center underline" href={`/${slug}`}>Voir la prestation</a>}</div>
            </div>)}
          </div>
          <form className="flex min-w-0 gap-2 border-t border-[#ced7cd] p-3" onSubmit={send}>
            <input ref={field} className="min-h-11 min-w-0 flex-1 rounded-md border border-[#83968a] px-3 text-base" aria-label="Votre message" placeholder="Écrivez votre message…" maxLength={400} value={input} onChange={(event) => setInput(event.target.value)} required />
            <button className="min-h-11 rounded-md bg-[#123727] px-3 text-sm font-bold text-white" type="submit">Envoyer</button>
          </form>
          <a className="flex min-h-11 items-center justify-between px-4 text-sm font-bold text-[#123727] underline" href={`/contact?${params}#devis`}>Préparer un SMS ou un email <Icon name="arrow" /></a>
        </section>
      )}
      <button
        className="assistant-trigger"
        ref={trigger}
        onClick={() => open ? close() : setOpen(true)}
        aria-label={open ? "Fermer l’assistant commercial" : "Écrire à l’assistant commercial"}
        aria-expanded={open}
        aria-controls={open ? "assistant-panel" : undefined}
      >
        <Icon name={open ? "close" : "leaf"} />
        <span>Un projet ?</span>
      </button>
    </div>
  );
}

function MobileBar() {
  return (
    <div className="mobile-bar">
      <a href={`tel:${PHONE}`}>
        <Icon name="phone" />
        Appeler
      </a>
      <a href="/contact#devis">
        <Icon name="mail" />
        SMS / Gmail
      </a>
      <a href="/contact#devis">
        <Icon name="arrow" />
        Devis
      </a>
    </div>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <div>
          <img src="/logo.svg" alt="Paysagist’Eure" />
          <p>Aménagement extérieur – Paysage – Élagage – Entretien des espaces verts.</p>
        </div>
        <div>
          <p className="footer-label">Contact</p>
          <a href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a>
          <a href="tel:0620120549">{PHONE_SECONDARY}</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
        <div>
          <p className="footer-label">Navigation</p>
          <a href="/">Accueil</a>
          <a href="/realisations">Réalisations</a>
          <a href="/zones-intervention">Zones d’intervention</a>
          <a href="/contact">Demande de devis</a>
        </div>
        <div>
          <p className="footer-label">Prestations</p>
          {services.slice(0, 6).map((s) => (
            <a href={`/${s.slug}`} key={s.slug}>
              {s.nav}
            </a>
          ))}
        </div>
      </div>
      <div className="footer-cities">
        {cities.slice(0, 10).map((c) => (
          <a key={c.slug} href={`/paysagiste-${c.slug}`}>
            Paysagiste à {c.name}
          </a>
        ))}
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Paysagist’Eure · SIRET 942 452 418 00018</span>
        <div>
          <a href="/mentions-legales">Mentions légales</a>
          <a href="/politique-confidentialite">Confidentialité</a>
        </div>
      </div>
    </footer>
  );
}

function NotFound() {
  usePageMeta(
    "Page introuvable | Paysagist’Eure",
    "Cette page n’existe pas.",
    window.location.pathname,
  );
  return (
    <main className="not-found">
      <span>404</span>
      <h1>Cette parcelle reste à aménager.</h1>
      <p>La page demandée n’existe pas ou n’est pas encore publiée.</p>
      <Button href="/">Revenir à l’accueil</Button>
    </main>
  );
}

export default function App() {
  const path = window.location.pathname.replace(/^\/|\/$/g, "");
  const route = useMemo(() => {
    if (!path) return <HomePage />;
    if (path === "realisations") return <GalleryPage />;
    if (path === "zones-intervention") return <ZonesPage />;
    if (path === "contact") return <ContactPage />;
    if (path === "mentions-legales") return <LegalPage />;
    if (path === "politique-confidentialite") return <LegalPage privacy />;
    const directService = services.find((s) => s.slug === path);
    if (directService) return <ServicePage service={directService} />;
    const city = cities.find((c) => `paysagiste-${c.slug}` === path);
    if (city) return <CityPage city={city} />;
    const entry = path.startsWith("paysagiste-") ? municipalityBySlug.get(path.slice("paysagiste-".length)) : undefined;
    if (entry) return <MunicipalityPage entry={entry} />;
    for (const localCity of cities) {
      const localService = mainLocalServices.find((s) => `${s.shortSlug}-${localCity.slug}` === path);
      if (localService) return <ServicePage service={localService} city={localCity} />;
    }
    return <NotFound />;
  }, [path]);
  return (
    <>
      <Header />
      {route}
      <Footer />
      <Assistant />
      <WhatsApp />
      <MobileBar />
    </>
  );
}
