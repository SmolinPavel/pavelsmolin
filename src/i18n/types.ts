export interface ServiceCopy {
  number: string;
  title: string;
  description: string;
  outcomes: string[];
  relatedPost?: {
    eyebrow: string;
    title: string;
  };
}

export interface Dictionary {
  localeName: string;
  nav: {
    home: string;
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
    servicesEyebrow: string;
    servicesTitle: string;
    servicesIntro: string;
    featuredEyebrow: string;
    featuredTitle: string;
    technologiesEyebrow: string;
    technologiesTitle: string;
    technologiesIntro: string;
    technologies: string[];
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
    processTitle: string;
    process: { title: string; description: string }[];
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
  };
  blog: { eyebrow: string; title: string; intro: string; empty: string; portraitAlt: string; portraitLocation: string };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    detailsTitle: string;
    details: string[];
    availability: string;
    portraitAlt: string;
    portraitLocation: string;
  };
  notFound: { code: string; title: string; body: string; action: string };
}
