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
  };
  seo: Record<'homeTitle' | 'homeDescription' | 'servicesTitle' | 'servicesDescription' | 'aboutTitle' | 'aboutDescription' | 'blogTitle' | 'blogDescription' | 'contactTitle' | 'contactDescription' | 'notFoundTitle' | 'notFoundDescription', string>;
  home: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    proofLabel: string;
    proofItems: string[];
    signalLabel: string;
    signalStatus: string;
    signalTitle: string;
    signalBody: string;
    portraitAlt: string;
    portraitLocation: string;
    stats: { value: string; label: string }[];
    capabilitiesEyebrow: string;
    capabilitiesTitle: string;
    capabilitiesIntro: string;
    capabilities: { title: string; description: string }[];
    caseStudiesEyebrow: string;
    caseStudiesTitle: string;
    caseStudiesIntro: string;
    caseStudyLabels: { problem: string; owned: string; architecture: string; outcome: string; readMore: string };
    caseStudies: CaseStudyCopy[];
    featuredEyebrow: string;
    featuredTitle: string;
    technologiesEyebrow: string;
    technologiesTitle: string;
    technologiesIntro: string;
    technologyGroups: { label: string; items: string[] }[];
    experienceEyebrow: string;
    experienceTitle: string;
    experienceBody: string;
    experienceItems: { period: string; role: string; description: string }[];
    ctaTitle: string;
    ctaBody: string;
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
  };
  notFound: { code: string; title: string; body: string; action: string };
}
