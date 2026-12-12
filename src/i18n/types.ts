import type { REFERRAL_URLS } from '../consts';

export interface ServiceCopy {
  number: string;
  title: string;
  audience: string;
  description: string;
  outcomes: string[];
}

export interface CaseStudyCopy {
  label: string;
  title: string;
  problem: string;
  owned: string;
  architecture: string;
  outcome: string;
  metrics: { value: string; label: string }[];
  /** Site path of the long-form write-up; localized at render time. */
  path: string;
  links?: { label: string; href: string }[];
}

export interface Dictionary {
  localeName: string;
  nav: {
    home: string;
    work: string;
    services: string;
    about: string;
    blog: string;
    contact: string;
    menu: string;
    language: string;
  };
  common: {
    readMore: string;
    viewAllArticles: string;
    minutesRead: string;
    published: string;
    updated: string;
    backToBlog: string;
    relatedPosts: string;
    startConversation: string;
    emailMe: string;
    rights: string;
    switchToDark: string;
    switchToLight: string;
    appStore: string;
    googlePlay: string;
    openWeb: string;
    viewServices: string;
    getInTouch: string;
    /** Visually hidden suffix on links that open in a new tab. */
    opensInNewTab: string;
  };
  seo: Record<'homeTitle' | 'homeDescription' | 'servicesTitle' | 'servicesDescription' | 'aboutTitle' | 'aboutDescription' | 'blogTitle' | 'blogDescription' | 'contactTitle' | 'contactDescription' | 'notFoundTitle' | 'notFoundDescription', string>;
  home: {
    /** Title line under the name, e.g. on the about-page portrait. */
    role: string;
    title: string;
    titleAccent: string;
    intro: string;
    /** Hero badge: current availability for full-time roles; links to the contact page. */
    availability: string;
    primaryCta: string;
    secondaryCta: string;
    /** Social-proof card beside the hero portrait: Council, live on web and both stores. */
    proofCard: { eyebrow: string; status: string; title: string; body: string };
    portraitAlt: string;
    portraitLocation: string;
    stats: { value: string; label: string }[];
    capabilitiesTitle: string;
    capabilitiesIntro: string;
    capabilities: { title: string; description: string }[];
    caseStudiesTitle: string;
    caseStudiesIntro: string;
    caseStudyLabels: { problem: string; owned: string; architecture: string; outcome: string; readMore: string };
    caseStudies: CaseStudyCopy[];
    featuredTitle: string;
    technologiesTitle: string;
    technologiesIntro: string;
    technologyGroups: { label: string; items: string[] }[];
    experienceTitle: string;
    experienceBody: string;
    experienceCv: string;
    /** Real titles as on the contracts; companies and dates match the public CV PDF. */
    experienceItems: { period: string; company: string; role: string; note?: string; description: string }[];
    /** Closing band: the hiring path first, consulting as a secondary line. */
    ctaTitle: string;
    ctaBody: string;
    linkedinCta: string;
    ctaConsultingLead: string;
  };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    portraitAlt: string;
    portraitLocation: string;
    items: ServiceCopy[];
    web3: { eyebrow: string; title: string; description: string; relatedPostTitle: string };
    processTitle: string;
    process: { title: string; description: string }[];
    ctaTitle: string;
    ctaBody: string;
    recentWork: {
      eyebrow: string;
      title: string;
      stats: { value: string; label: string }[];
      cta: string;
    };
  };
  about: {
    eyebrow: string;
    title: string;
    intro: string;
    portraitAlt: string;
    portraitLocation: string;
    paragraphs: string[];
    principlesTitle: string;
    principles: { title: string; description: string }[];
    referrals: { title: string; note: string; items: { id: keyof typeof REFERRAL_URLS; name: string; description: string; cta: string }[] };
    work: { title: string; body: string; cta: string; secondary: string };
  };
  blog: { eyebrow: string; title: string; intro: string; empty: string; portraitAlt: string; portraitLocation: string };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    detailsTitle: string;
    details: string[];
    availability: string;
    elsewhere: string;
    portraitAlt: string;
    portraitLocation: string;
    form: { title: string; name: string; email: string; message: string; submit: string; sending: string; success: string; error: string };
  };
  notFound: { code: string; title: string; body: string; action: string };
}
