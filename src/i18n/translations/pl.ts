import type { Dictionary } from '../types';

export const pl: Dictionary = {
  localeName: 'Polski',
  nav: { home: 'Start', services: 'Usługi', about: 'O mnie', blog: 'Blog', contact: 'Kontakt', menu: 'Menu', language: 'Język' },
  common: { readMore: 'Czytaj artykuł', viewAllArticles: 'Wszystkie artykuły', minutesRead: 'min czytania', published: 'Opublikowano', updated: 'Zaktualizowano', backToBlog: 'Wróć do bloga', startConversation: 'Porozmawiajmy', emailMe: 'Napisz do mnie', rights: 'Wszelkie prawa zastrzeżone.', switchToDark: 'Przełącz na tryb ciemny', switchToLight: 'Przełącz na tryb jasny' },
  seo: {
    homeTitle: 'Pavel Smolin — Senior Software Engineer i konsultant', homeDescription: 'Pomagam ambitnym zespołom tworzyć niezawodne platformy webowe, produkty AI i aplikacje blockchain.',
    servicesTitle: 'Inżynieria oprogramowania i doradztwo technologiczne', servicesDescription: 'Product engineering, przywództwo techniczne i konsulting architektoniczny dla web, AI i blockchain.',
    aboutTitle: 'O Pavlu Smolinie — Senior Software Engineer', aboutDescription: 'Senior software engineer i konsultant skupiony na jasnych decyzjach, trwałych systemach i mierzalnych rezultatach.',
    blogTitle: 'Notatki inżynierskie — Pavel Smolin', blogDescription: 'Studia przypadków wdrożeń full-stack na Next.js, TypeScript, React Native i Supabase.',
    contactTitle: 'Kontakt z Pavlem Smolinem', contactDescription: 'Porozmawiajmy o budowie produktu, wyzwaniu architektonicznym, audycie technicznym lub doradztwie.',
    notFoundTitle: 'Nie znaleziono strony — Pavel Smolin', notFoundDescription: 'Żądana strona nie została znaleziona.',
  },
  home: {
    eyebrow: 'Senior Software Engineer · Niezależny konsultant', title: 'Zamieniam ambitne pomysły w', titleAccent: 'niezawodne oprogramowanie.',
    intro: 'Pomagam founderom i liderom technicznym projektować, budować i rozwijać wymagające produkty cyfrowe: od platform TypeScript i aplikacji AI po infrastrukturę blockchain.',
    primaryCta: 'Omówmy projekt', secondaryCta: 'Zobacz moje doświadczenie', proofLabel: 'Wybrane kompetencje', proofItems: ['Product engineering', 'Strategia techniczna', 'Praktyczna realizacja'],
    signalLabel: 'Aktualnie', signalStatus: 'Dostępny', signalTitle: 'Dostępny dla wybranych projektów', signalBody: 'Budowa produktów, przeglądy architektury i przywództwo techniczne dla zespołów, które cenią tempo bez skrótów.',
    portraitAlt: 'Pavel Smolin na tle mostu Golden Gate w San Francisco', portraitLocation: 'San Francisco · 2026',
    stats: [{ value: '10+', label: 'lat w inżynierii' }, { value: '0→50', label: 'produkty i platformy' }, { value: '3', label: 'wersje językowe' }],
    servicesEyebrow: 'Jak pomagam', servicesTitle: 'Dojrzałe decyzje i praktyczne wykonanie.', servicesIntro: 'Pracuję tam, gdzie spotykają się decyzje produktowe, architektura i dowożenie.',
    featuredEyebrow: 'Notatki', featuredTitle: 'Pomysły na tworzenie lepszego oprogramowania.',
    technologiesEyebrow: 'Technologia', technologiesTitle: 'Nowoczesny stack wybrany świadomie.', technologiesIntro: 'Narzędzia są decyzją, nie tożsamością. Wybieram sprawdzone technologie odpowiednie dla produktu, zespołu i etapu.',
    technologies: ['TypeScript', 'React', 'React Native', 'Next.js', 'Astro', 'Node.js', 'PostgreSQL', 'AI / LLM', 'Web3', 'Architektura chmurowa'],
    experienceEyebrow: 'Doświadczenie', experienceTitle: 'Od strategii do działającego produktu.', experienceBody: 'Prowadziłem i realizowałem prace przy produktach early-stage, skalowanych platformach i złożonych domenach technicznych.',
    experienceItems: [{ period: 'Teraz', role: 'Niezależny konsultant', description: 'Pomagam zespołom ograniczać ryzyko architektury, przyspieszać realizację i zamieniać złożoność w przewagę produktu.' }, { period: 'Ostatnio', role: 'Przywództwo techniczne', description: 'Kierowanie product engineeringiem w systemach TypeScript, procesach opartych o AI i aplikacjach blockchain.' }, { period: 'Fundament', role: 'Senior Software Engineer', description: 'Budowa niezawodnych produktów webowych end-to-end: interfejsy, API, modele danych i infrastruktura.' }],
    ctaTitle: 'Masz trudny problem produktowy?', ctaBody: 'Zamieńmy go w klarowny plan, a potem w oprogramowanie, któremu zespół może zaufać.',
  },
  services: {
    eyebrow: 'Usługi', title: 'Głęboka wiedza techniczna dla kluczowych wyzwań biznesowych.', intro: 'Skoncentrowany consulting dla zespołów potrzebujących dojrzałych decyzji, mocniejszej realizacji lub jasnej drogi przez złożoność.',
    portraitAlt: 'Pavel Smolin na Las Vegas Strip', portraitLocation: 'Las Vegas · 2026',
    items: [{ number: '01', title: 'Product engineering', description: 'Kompleksowa realizacja nowoczesnych produktów webowych: od architektury po produkcyjne wdrożenie.', outcomes: ['Aplikacje React i Next.js', 'API i platformy TypeScript', 'Design systems i wydajność'] }, { number: '02', title: 'Aplikacje AI', description: 'Praktyczne funkcje AI oparte na realnych procesach, rzetelnej ewaluacji i utrzymywalnej architekturze.', outcomes: ['Architektura produktów LLM', 'RAG i przepływy agentowe', 'Ewaluacja i obserwowalność'] }, { number: '03', title: 'Architektura i advisory', description: 'Kierunek techniczny na poziomie senior, gdy koszt złej decyzji jest wysoki.', outcomes: ['Przeglądy architektury', 'Technical due diligence', 'Strategia zespołu i realizacji'] }, { number: '04', title: 'Blockchain i Web3', description: 'Aplikacje użytkowe i warstwy integracyjne dla złożonych systemów on-chain.', outcomes: ['Integracje portfeli i protokołów', 'Systemy danych i indeksowania', 'UX zorientowany na bezpieczeństwo'], relatedPost: { eyebrow: 'Powiązany artykuł', title: 'Address poisoning: dlaczego oszuści ciągle wysyłają mi $0,00' } }],
    processTitle: 'Zwięzły i przejrzysty proces', process: [{ title: 'Zdefiniuj', description: 'Doprecyzuj rezultat, ograniczenia i najbardziej ryzykowne założenia.' }, { title: 'Zaprojektuj', description: 'Zamień niepewność w pragmatyczną architekturę i plan realizacji.' }, { title: 'Dostarcz', description: 'Buduj małymi, widocznymi krokami z kontrolą jakości od pierwszego dnia.' }],
    recentWork: {
      eyebrow: 'Ostatni projekt',
      title: 'Aktualnie rozwijam: Council — aplikację AI do decyzji na wielu modelach',
      stats: [
        { value: '2', label: 'aplikacje, jeden wspólny backend' },
        { value: '3', label: 'modele AI syntetyzowane na sesję' },
        { value: 'Solo', label: 'zbudowane i wdrożone od A do Z' },
      ],
      cta: 'Przeczytaj studium przypadku',
    },
  },
  about: {
    eyebrow: 'O mnie', title: 'Traktuję oprogramowanie jako zdolność biznesową, nie listę ticketów.', intro: 'Jestem Pavel — senior software engineer i konsultant pracujący w product engineeringu, strategii technicznej, AI i blockchain.', portraitAlt: 'Pavel Smolin na tle Manhattanu w Nowym Jorku', portraitLocation: 'Nowy Jork · 2026',
    paragraphs: ['Najlepiej odnajduję się w ważnych problemach: nowym produkcie potrzebującym właściwych fundamentów, platformie, która przerosła swoją architekturę, albo zespole potrzebującym doświadczonego kierunku technicznego bez dodatkowych warstw zarządzania.', 'Swobodnie poruszam się między rozmową produktową a detalami implementacji. Rano mogę zakwestionować wymaganie, w południe ułożyć architekturę, a po południu wdrożyć produkcyjny TypeScript.', 'Celem nie jest maksymalna nowość. Celem jest system zrozumiały, elastyczny i wartościowy: taki, który zespół może dalej rozwijać po zakończeniu współpracy.'],
    principlesTitle: 'Jak pracuję', principles: [{ title: 'Klarowność przed tempem', description: 'Szybkość rośnie, gdy zespół dzieli precyzyjny obraz problemu.' }, { title: 'Prosto, nie prostacko', description: 'Usuwam przypadkową złożoność, zachowując tę, której naprawdę wymaga domena.' }, { title: 'Odpowiedzialność ponad ceremonie', description: 'Uwspólniam decyzje, komunikuję się wcześnie i biorę odpowiedzialność za rezultat.' }],
  },
  blog: { eyebrow: 'Notatki inżynierskie', title: 'Przydatne idee sprawdzone w realnych systemach.', intro: 'Studia przypadków wdrożeń full-stack na Next.js, TypeScript, React Native i Supabase.', empty: 'Nie ma jeszcze artykułów w tym języku.', portraitAlt: 'Pavel Smolin w Nowym Jorku', portraitLocation: 'Nowy Jork · 2026' },
  contact: { eyebrow: 'Kontakt', title: 'Uczyńmy drogę techniczną bardziej przejrzystą.', intro: 'Napisz, co budujesz, gdzie pojawił się problem i jak wygląda dobry rezultat. Odpowiem szczerze, w jaki sposób mogę pomóc.', detailsTitle: 'W pierwszej wiadomości warto uwzględnić', details: ['Produkt i jego obecny etap', 'Wyzwanie techniczne lub delivery', 'Termin, kontekst zespołu i oczekiwany rezultat'], availability: 'Dostępny dla ograniczonej liczby zdalnych projektów konsultingowych.', portraitAlt: 'Pavel Smolin w Los Angeles', portraitLocation: 'Los Angeles · 2026' },
  notFound: { code: '404', title: 'Ta strona skręciła nie tam, gdzie trzeba.', body: 'Link może być nieaktualny albo strona została przeniesiona.', action: 'Wróć na start' },
};
