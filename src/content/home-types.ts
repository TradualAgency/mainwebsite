// Types voor de homepage (src/app/(site)/[locale]/page.tsx, secties in src/containers/home).
//
// Drie lagen, net als bij de rest van de content-laag:
// - HomeShared (src/content/shared/home.ts): taalonafhankelijke data, zoals hrefs, beeldpaden,
//   percentages, coördinaten en ruwe cijfers.
// - HomeCopy (src/content/{en,nl}/home.ts): alle zichtbare tekst. Beide talen hebben exact deze
//   vorm, dus een ontbrekende NL-key is een compile error. Lijsten die op volgorde aan gedeelde
//   data gekoppeld zijn, zijn tuples, zodat ook het aantal klopt.
// - HomeContent: wat getHomeCopy(locale) teruggeeft en de secties als props krijgen.

export type HomeImpact = "high" | "medium" | "low";

export type HomeLink = { label: string; href: string };

type Tuple3<T> = [T, T, T];
type Tuple4<T> = [T, T, T, T];
type Tuple5<T> = [T, T, T, T, T];

// ---------- Gedeelde data ----------

/** Een getal dat per taal wordt opgemaakt (3.6 → "3.6" / "3,6"). Een string komt letterlijk op het scherm. */
export type HomeFigure = { value: number | string; prefix?: string; suffix?: string };

export type HomeShared = {
  hero: { primaryHref: string; secondaryHref: string };
  leakLayers: Tuple5<{ index: string; level: number; impact: HomeImpact }>;
  showcase: { videoSrc: string; videoPoster: string };
  proofStats: Tuple4<HomeFigure>;
  whyTradual: { icons: Tuple3<string> };
  fiveLayers: { ctaHref: string };
  route: {
    steps: Tuple4<{ number: string; href: string }>;
    checkIcon: string;
    dashIcon: string;
  };
  aiAgents: {
    ctaHref: string;
    bottomCtaHref: string;
    productSchema: { type: string; gtin13: string; availability: string; priceCurrency: string };
    segments: Tuple3<{ share: number; tone: "gold" | "subtle" | "ember" }>;
  };
  cases: {
    ctaHref: string;
    items: Tuple3<{ value: HomeFigure; client: string; href: string }>;
  };
  selfTest: { blindSpotThreshold: number; ctaHref: string };
  finalCta: { primaryHref: string; secondaryHref: string };
  globeCircuits: { name: string; country: string; lat: number; lon: number; km: number; home?: boolean }[];
};

// ---------- Copy per taal ----------

type SectionIntro = { label: string; title: string; intro: string };

export type HomeCopy = {
  /** Labels voor de impact-keys uit de gedeelde data. */
  impactLabels: Record<HomeImpact, string>;
  /** Vijf lagen, zelfde volgorde als HomeShared.leakLayers. */
  leakLayers: Tuple5<{ name: string; question: string }>;
  hero: { title: string; intro: string; primaryCta: string; secondaryCta: string; audience: string };
  showcase: {
    video: { title: string; caption: string; playLabel: string; pauseLabel: string };
    dashboard: { label: string; title: string; caption: string; footerLead: string; footerNote: string };
  };
  /** Labels bij de cijfers uit HomeShared.proofStats. */
  proofStats: Tuple4<string>;
  whyTradual: SectionIntro & { cells: Tuple3<{ title: string; body: string }> };
  fiveLayers: SectionIntro & {
    cta: string;
    columns: { index: string; layer: string; question: string; leak: string; impact: string };
  };
  route: SectionIntro & {
    /** Sjabloon, {n} wordt het stapnummer. */
    stepLabel: string;
    steps: Tuple4<{ title: string; body: string }>;
    linkLabel: string;
    positioning: {
      title: string;
      body: string;
      us: { label: string; items: string[] };
      them: { label: string; items: string[] };
    };
  };
  aiAgents: SectionIntro & {
    note: string;
    cta: string;
    foundByAgents: {
      eyebrow: string;
      title: string;
      body: string;
      sampleProduct: { name: string; brand: string };
      readBy: string;
    };
    agentsOnTeam: { eyebrow: string; title: string; body: string; agents: { name: string; does: string }[] };
    whoIsLeaving: { eyebrow: string; title: string; body: string; segments: Tuple3<string>; note: string };
    bottom: { text: string; cta: string };
  };
  cases: {
    label: string;
    title: string;
    cta: string;
    linkLabel: string;
    items: Tuple3<{ metric: string; title: string }>;
  };
  selfTest: SectionIntro & {
    questions: string[];
    yes: string;
    no: string;
    /** Sjabloon, {answered} en {total} worden ingevuld. */
    progress: string;
    cta: string;
  };
  finalCta: { title: string; intro: string; primaryCta: string; secondaryCta: string };
  globe: {
    /** Sjabloon, {km} wordt de opgemaakte lengte van een ronde. */
    km: string;
  };
};

// ---------- Samengevoegd, zoals de secties het krijgen ----------

export type HomeLeakLayer = {
  index: string;
  name: string;
  question: string;
  /** Lengte van de balk in procenten (0–100). */
  level: number;
  impact: HomeImpact;
  impactLabel: string;
};

export type HomeGlobeCircuit = {
  name: string;
  country: string;
  lat: number;
  lon: number;
  /** Lengte van een ronde, opgemaakt in de taal van de pagina, bijv. "4,259 km". */
  kmLabel: string;
  home?: boolean;
};

export type HomeHero = {
  title: string;
  intro: string;
  primaryCta: HomeLink;
  secondaryCta: HomeLink;
  audience: string;
  circuits: HomeGlobeCircuit[];
};

export type HomeShowcase = {
  video: { src: string; poster: string; title: string; caption: string; playLabel: string; pauseLabel: string };
  dashboard: HomeCopy["showcase"]["dashboard"];
  layers: HomeLeakLayer[];
};

export type HomeStat = { value: string; label: string };

export type HomeWhyTradual = SectionIntro & { cells: { icon: string; title: string; body: string }[] };

export type HomeFiveLayers = SectionIntro & {
  cta: HomeLink;
  columns: HomeCopy["fiveLayers"]["columns"];
  layers: HomeLeakLayer[];
};

export type HomeRoute = SectionIntro & {
  steps: { step: string; title: string; body: string; href: string }[];
  linkLabel: string;
  checkIcon: string;
  dashIcon: string;
  positioning: HomeCopy["route"]["positioning"];
};

export type HomeAiAgents = SectionIntro & {
  note: string;
  cta: HomeLink;
  foundByAgents: {
    eyebrow: string;
    title: string;
    body: string;
    fields: { key: string; value: string }[];
    readBy: string;
  };
  agentsOnTeam: HomeCopy["aiAgents"]["agentsOnTeam"];
  whoIsLeaving: {
    eyebrow: string;
    title: string;
    body: string;
    segments: { label: string; share: number; tone: "gold" | "subtle" | "ember" }[];
    note: string;
  };
  bottom: { text: string; cta: HomeLink };
};

export type HomeCases = {
  label: string;
  title: string;
  cta: HomeLink;
  linkLabel: string;
  items: { value: string; metric: string; client: string; title: string; href: string }[];
};

export type HomeSelfTest = SectionIntro & {
  questions: string[];
  yes: string;
  no: string;
  progress: string;
  blindSpotThreshold: number;
  cta: HomeLink;
};

export type HomeFinalCta = { title: string; intro: string; primaryCta: HomeLink; secondaryCta: HomeLink };

export type HomeContent = {
  hero: HomeHero;
  showcase: HomeShowcase;
  proofStats: HomeStat[];
  whyTradual: HomeWhyTradual;
  fiveLayers: HomeFiveLayers;
  route: HomeRoute;
  aiAgents: HomeAiAgents;
  cases: HomeCases;
  selfTest: HomeSelfTest;
  finalCta: HomeFinalCta;
};
