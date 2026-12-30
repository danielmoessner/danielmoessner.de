export interface Project {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription?: string;
  year: number;
  kind: "Website" | "Software";
  tags: string[];
  description: string;
  url?: string;
  screenshot?: string;
  cover?: { image: string; alt: string; caption: string };
}

export const projects: Project[] = [
  {
    slug: "fahrschule-riek",
    title: "Fahrschule Riek",
    metaTitle: "Website mit Online-Anmeldung für die Fahrschule Riek",
    metaDescription:
      "Der Kurskalender der Fahrschule Riek zeigt freie Plätze an beiden Münchner Standorten. Fahrschüler melden sich direkt online zum Theorieunterricht an.",
    year: 2026,
    kind: "Website",
    tags: ["Django", "Bootstrap 5", "Online-Anmeldung"],
    description:
      "Für die Münchner Fahrschule Riek habe ich eine Website mit Kurskalender entwickelt. Er zeigt für beide Standorte, wie viele Plätze in jeder Theoriestunde noch frei sind. Fahrschüler können sich direkt für den passenden Termin anmelden.",
    url: "https://fahrschule-riek.de/",
    screenshot: "/images/projects/fahrschule-riek.webp",
  },
  {
    slug: "versicherung-schroeder",
    title: "Versicherung Schröder",
    metaTitle: "Website für Versicherung Schröder in München",
    metaDescription:
      "Für das Münchner Versicherungsbüro habe ich eine mehrsprachige Website mit Astro gestaltet. Farben und Schrift greifen das Erscheinungsbild des Büros auf.",
    year: 2026,
    kind: "Website",
    tags: ["Astro", "Tailwind CSS", "Mehrsprachig"],
    description:
      "Für das Münchner Versicherungsbüro habe ich eine mehrsprachige Website gestaltet. Farben und Typografie greifen das bestehende Erscheinungsbild auf.",
    url: "https://versicherung-schroeder.de/de/",
    screenshot: "/images/projects/versicherung-schroeder.webp",
  },
  {
    slug: "lodge2713",
    cover: {
      image: "/images/lodge.webp",
      alt: "Verschneite Terrasse der Lodge 2713 mit Pool und Blick auf die Berge",
      caption:
        "Gäste finden Antworten in ihrer Sprache und können auch nach Feierabend direkt buchen.",
    },
    title: "Lodge 2713",
    metaTitle: "Website mit Direktbuchung für die Lodge 2713",
    metaDescription:
      "Gäste der Lodge 2713 in Berchtesgaden können sich in ihrer Sprache über das Haus informieren und ihren Aufenthalt direkt auf der Website buchen.",
    year: 2025,
    kind: "Website",
    tags: ["Astro", "Tailwind CSS", "Mehrsprachig"],
    description:
      "In der Lodge 2713 in Berchtesgaden können Gäste direkt über die Website buchen. Ich habe die Seite mehrsprachig aufgebaut, damit sich auch internationale Gäste vor der Anreise ein Bild vom Haus und seiner Umgebung machen können.",
    url: "https://lodge2713.com",
    screenshot: "/images/projects/lodge2713.webp",
  },
  {
    slug: "ecews",
    title: "ECEWS",
    metaTitle: "WordPress für das Entwicklungswerk ECEWS",
    metaDescription:
      "Das Europäische Christliche Entwicklungswerk für Syrien veröffentlicht mit WordPress selbst Berichte und Neuigkeiten zu seinen Projekten vor Ort.",
    year: 2025,
    kind: "Website",
    tags: ["WordPress"],
    description:
      "Das Europäische Christliche Entwicklungswerk für Syrien berichtet auf seiner Website über seine Arbeit vor Ort. Mit WordPress kann das Team selbst Neuigkeiten zu den einzelnen Projekten veröffentlichen.",
    url: "https://ecews.eu",
    screenshot: "/images/projects/ecews.webp",
  },
  {
    slug: "kunstverein-freising",
    title: "Kunstverein Freising",
    metaTitle: "Website für den Kunstverein Freising",
    metaDescription:
      "Ausstellungen, Termine und Neuigkeiten an einem Ort. Der Kunstverein Freising Mohr e. V. pflegt sein wechselndes Programm selbst in WordPress.",
    year: 2025,
    kind: "Website",
    tags: ["WordPress"],
    description:
      "Ausstellungen, Veranstaltungen und Neuigkeiten des Kunstvereins Freising Mohr e. V. laufen auf einer gemeinsamen Website zusammen. Der Verein pflegt sein wechselndes Programm selbst in WordPress.",
    url: "https://kunstverein-freising.de",
    screenshot: "/images/projects/kunstverein-freising.webp",
  },
  {
    slug: "teamgreenclean",
    title: "Team Green Clean",
    metaTitle: "Webdesign für Team Green Clean",
    metaDescription:
      "Die Website zeigt, welche Reinigungsarbeiten Team Green Clean in Dithmarschen und Nordfriesland übernimmt. Ich habe sie mit Astro umgesetzt.",
    year: 2024,
    kind: "Website",
    tags: ["Astro", "Tailwind CSS"],
    description:
      "Für Martyna Ostropolska habe ich die Website ihres Reinigungsservices gestaltet. Sie zeigt, welche Arbeiten das Team in Dithmarschen und Nordfriesland übernimmt.",
    screenshot: "/images/projects/teamgreenclean.webp",
  },
  {
    slug: "byb-formular",
    title: "Bavaria Yacht Charter",
    metaTitle: "Formularbaukasten für Bavaria Yacht Charter",
    metaDescription:
      "Bavaria Yacht Charter erstellt Anfrageformulare für mehrere Websites mit einem einzigen Werkzeug. Bei jeder Anfrage bekommt das Team eine Nachricht.",
    year: 2024,
    kind: "Software",
    tags: ["Django", "Tailwind CSS", "CMS"],
    description:
      "Die Bavaria Yacht Charter Gruppe braucht auf mehreren Websites unterschiedliche Anfrageformulare. Ich habe ein Werkzeug entwickelt, mit dem das Team diese Formulare selbst zusammenstellen und einbetten kann. Bei jeder Anfrage erhält es eine Benachrichtigung.",
    url: "https://yachtcharter-griechenland.org/angebot.php",
    screenshot: "/images/projects/byb-formular.webp",
  },
  {
    slug: "steve-werner",
    title: "Steve Werner",
    metaTitle: "Wahlkampfwebsite für Steve Werner",
    year: 2024,
    kind: "Website",
    tags: ["Astro", "Tailwind CSS"],
    description:
      "Für die Kreistagswahl im Mai 2024 habe ich die Themen und Ziele von Steve Werner auf einer einzigen Seite zusammengefasst.",
    url: "https://steve-werner.com",
    screenshot: "/images/projects/steve-werner.webp",
  },
  {
    slug: "jpjochims",
    title: "JP Jochims",
    metaTitle: "Unternehmenswebsite für JP Jochims",
    metaDescription:
      "Auf einer Seite zeigt JP Jochims Arbeiten in der Landwirtschaft und im Straßen- und Tiefbau. Auch Bewerber können sich ein Bild vom Betrieb machen.",
    year: 2023,
    kind: "Website",
    tags: ["Tailwind CSS", "Astro"],
    description:
      "Auf einer Seite stellt das Unternehmen seine Arbeiten in der Landwirtschaft und im Straßen- und Tiefbau vor. Wer sich bewerben möchte, lernt den Betrieb und seine Leistungen kennen.",
    url: "https://jpjochims.de",
    screenshot: "/images/projects/jpjochims.webp",
  },
  {
    slug: "ramjoie-montageservice",
    title: "Ramjoie Montageservice",
    metaTitle: "Karrierewebsite für Ramjoie Montageservice",
    year: 2023,
    kind: "Website",
    tags: ["WordPress", "CMS"],
    description:
      "Für den Montagebetrieb habe ich eine kompakte Website zur Mitarbeitersuche gebaut. Im Mittelpunkt stehen die offenen Stellen im Handwerk.",
    url: "https://ramjoie-montageservice.de",
    screenshot: "/images/projects/ramjoie-montageservice.webp",
  },
  {
    slug: "gerber-logistik",
    cover: {
      image: "/images/logistics.webp",
      alt: "Orangefarbener Mobilkran mit mehreren Achsen bei Sonnenuntergang",
      caption: "Ändert die Disposition eine Tour, sehen alle sofort den neuen Plan.",
    },
    title: "Gerber Logistik",
    metaTitle: "Tourenplanung für Gerber Logistik",
    metaDescription:
      "Von Microsoft Access ins Web. Ich habe die Tourenplanung von Gerber so umgebaut, dass das ganze Team Änderungen sofort im eigenen Plan sieht.",
    year: 2023,
    kind: "Software",
    tags: ["Disposition", "Tourenplanung"],
    description:
      "Bei Gerber Transfer und Logistik lief die gesamte Tourenplanung über Microsoft Access. Ich habe den Dispositionsplan Schritt für Schritt in eine Webanwendung überführt. Heute hat jeder Mitarbeiter einen eigenen Zugang. Ändert jemand eine Tour, sehen die anderen die Änderung direkt in ihrem Plan.",
  },
  {
    slug: "factfield",
    title: "FactField",
    metaTitle: "Marktforschungsdaten verwalten bei FactField",
    metaDescription:
      "Wie hat sich ein Datensatz seit der Recherche geändert? Auf der Plattform von FactField kann das Team jeden Schritt bis zur Veröffentlichung nachvollziehen.",
    year: 2023,
    kind: "Software",
    tags: ["Django", "Vue", "Event Sourcing", "AWS"],
    description:
      "Für das Marktforschungsteam von FactField habe ich das Datenmanagement neu entwickelt. Beim Umstieg auf die neue Plattform habe ich das Team Projekt für Projekt begleitet. Die einzelnen Änderungen bleiben als Ereignisse gespeichert. So lässt sich später nachvollziehen, wie sich ein Datensatz von der Recherche bis zur Veröffentlichung verändert hat.",
  },
  {
    slug: "katharina-greuner",
    title: "Katharina Greuner",
    metaTitle: "Seminarwebsite für Katharina Greuner",
    year: 2023,
    kind: "Website",
    tags: ["Next.js", "Tailwind CSS", "CMS"],
    description:
      "Katharina Greuner kann auf ihrer Website selbst Seminartermine eintragen, ihre Angebote bearbeiten und Blogartikel veröffentlichen.",
    url: "https://katharina-greuner.de",
    screenshot: "/images/projects/katharina-greuner.webp",
  },
  {
    slug: "blue-star-marketing",
    title: "Blue Star Marketing",
    metaTitle: "B2B-Fachblog für Blue Star Marketing",
    metaDescription:
      "Für Silke Tolkmitt habe ich eine mehrsprachige Website mit Redaktionssystem entwickelt. Dort veröffentlicht sie Fachartikel zum B2B-Marketing.",
    year: 2022,
    kind: "Website",
    tags: ["Next.js", "CMS", "Mehrsprachig"],
    description:
      "Für Silke Tolkmitt habe ich eine mehrsprachige Website mit Redaktionssystem entwickelt. Dort veröffentlicht sie Fachartikel zum B2B-Marketing, die sie anschließend auf LinkedIn teilt.",
    screenshot: "/images/projects/blue-star-marketing.webp",
  },
  {
    slug: "bauxperte",
    title: "BauXperte",
    metaTitle: "Digitale Visitenkarte für BauXperte",
    metaDescription:
      "Wie lässt sich Berufserfahrung im Bauwesen auf einer Seite zeigen? Für BauXperte habe ich eine digitale Visitenkarte mit Next.js entwickelt.",
    year: 2022,
    kind: "Website",
    tags: ["Next.js", "CMS"],
    description:
      "Für Roman habe ich eine digitale Visitenkarte gebaut, die ihn und seine Erfahrung in der Baubranche vorstellt.",
    url: "https://bauxperte.de",
    screenshot: "/images/projects/bauxperte.webp",
  },
  {
    slug: "jobifyrecruitment",
    title: "Jobify Recruitment",
    metaTitle: "Jobplattform für Jobify Recruitment",
    metaDescription:
      "Auf der zweisprachigen Plattform von Jobify legen Bewerber ein Profil an. Hotels und Restaurants finden dort passende Mitarbeiter für ihren Betrieb.",
    year: 2022,
    kind: "Software",
    tags: ["Django", "CMS", "Mehrsprachig"],
    description:
      "Auf der zweisprachigen Plattform können Bewerberinnen und Bewerber ein Profil anlegen. Hotels und Restaurants finden dort passende Mitarbeiter für ihren Betrieb.",
    screenshot: "/images/projects/jobifyrecruitment.webp",
  },
  {
    slug: "tonart-singhammer",
    title: "Tonart Singhammer",
    metaTitle: "Keramik von Tonart Singhammer im Web",
    year: 2021,
    kind: "Website",
    tags: ["Gatsby", "Tailwind CSS", "CMS"],
    description:
      "Brunhilde Singhammer stellt in ihrer Werkstatt Tongefäße her. Auf der Website zeigt sie ihre Arbeiten und kündigt Veranstaltungen an.",
    url: "https://www.tonart-singhammer.de/",
    screenshot: "/images/projects/tonart-singhammer.webp",
  },
  {
    slug: "ahs-oberland",
    title: "AHS Oberland",
    metaTitle: "Website mit eigenem CMS für AHS Oberland",
    year: 2021,
    kind: "Website",
    tags: ["Next.js", "CMS"],
    description:
      "Für AHS Oberland habe ich eine Website mit eigenem Redaktionssystem entwickelt. Nach der Übernahme des Unternehmens ging die Seite in dieser Form offline.",
    screenshot: "/images/projects/ahs-oberland.webp",
  },
  {
    slug: "robert-sentek",
    title: "Dr. med. Robert Sentek",
    metaTitle: "Praxiswebsite für Dr. med. Robert Sentek",
    metaDescription:
      "Die Website der Praxis erklärt Krankheitsbilder aus Orthopädie, Unfall- und Handchirurgie und zeigt Patienten, wie sie die Praxis erreichen.",
    year: 2021,
    kind: "Website",
    tags: ["Gatsby", "CMS", "Tailwind CSS"],
    description:
      "Die Praxiswebsite erklärt Krankheitsbilder aus Orthopädie, Unfall- und Handchirurgie. Patientinnen und Patienten finden dort auch den direkten Kontakt zur Praxis.",
    url: "https://www.doktor-sentek.de/",
    screenshot: "/images/projects/robert-sentek.webp",
  },
  {
    slug: "metincalis",
    title: "Metin Calis",
    metaTitle: "Finanzierungsrechner für Metin Calis",
    year: 2021,
    kind: "Website",
    tags: ["Next.js", "CMS"],
    description:
      "Ich habe die Website des Finanzierungsberaters Metin Calis mit interaktiven Rechnern für Fragen rund um den Hauskauf ausgestattet.",
    url: "https://metincalis.com",
    screenshot: "/images/projects/metincalis.webp",
  },
  {
    slug: "govradar",
    title: "GovRadar",
    metaTitle: "GovRadar für öffentliche Ausschreibungen",
    metaDescription:
      "Für GovRadar habe ich eine Plattform für öffentliche Ausschreibungen mitentwickelt, von der Oberfläche in Vue bis zu Backend-Diensten mit FastAPI.",
    year: 2021,
    kind: "Software",
    tags: ["FastAPI", "Vue", "Azure"],
    description:
      "Bei GovRadar habe ich die Plattform für öffentliche Ausschreibungen von der ersten Idee bis zu den ersten Nutzern mitentwickelt. Ich habe die Oberfläche in Vue aufgebaut, mehrere Backend-Dienste mit FastAPI geschrieben und automatisierte Tests und Deployments eingerichtet.",
  },
  {
    slug: "online-kreditshop",
    title: "Online Kreditshop",
    metaTitle: "Hauskaufrechner für den Online Kreditshop",
    year: 2021,
    kind: "Website",
    tags: ["Next.js", "CMS"],
    description:
      "Für den Online Kreditshop habe ich Rechner eingebunden, mit denen Besucher unter anderem die Nebenkosten eines Hauskaufs abschätzen können.",
    url: "https://onlinekreditshop.de",
    screenshot: "/images/projects/online-kreditshop.webp",
  },
  {
    slug: "cocoo-gmbh",
    title: "CoCOO GmbH",
    metaTitle: "Redaktionssystem für die Seminare von CoCOO",
    metaDescription:
      "Mit einem Redaktionssystem in Django verwaltet die CoCOO GmbH ihre Seminare und Coachings zu Digitalisierung und agilen Methoden selbst.",
    year: 2021,
    kind: "Website",
    tags: ["Django", "Tailwind CSS", "CMS"],
    description:
      "Die CoCOO GmbH bietet Seminare und Coachings zu Digitalisierung und agilen Methoden an. Für die Pflege der Angebote habe ich ein Redaktionssystem mit Django umgesetzt.",
    url: "https://cocoo.de",
    screenshot: "/images/projects/cocoo-gmbh.webp",
  },
  {
    slug: "parkservice-maier",
    title: "Parkservice Maier",
    metaTitle: "Parkplatzbuchung für Parkservice Maier",
    metaDescription:
      "Ich habe die WordPress-Seite des Parkservices am Münchner Flughafen vereinfacht. Reisende konnten ihren Parkplatz direkt über ein Formular reservieren.",
    year: 2021,
    kind: "Website",
    tags: ["WordPress", "CMS"],
    description:
      "Die alte WordPress-Seite des Parkservices am Münchner Flughafen war langsam und schwer zu pflegen. Ich habe überflüssige Plugins entfernt, die Inhalte neu sortiert und ein Reservierungsformular eingebaut. So konnten Reisende ihren Parkplatz direkt auf der Seite buchen.",
    url: "https://parkservice-maier.de",
    screenshot: "/images/projects/parkservice-maier.webp",
  },
  {
    slug: "vfr-garching-trainingsdatenbank",
    cover: {
      image: "/images/football.webp",
      alt: "Fußball am Spielfeldrand vor einem leeren Trainingsplatz",
      caption:
        "Die Jugendtrainer können für jede Trainingseinheit auf über 150 Übungen zurückgreifen.",
    },
    title: "VfR Garching",
    metaTitle: "Fußballtraining planen beim VfR Garching",
    metaDescription:
      "Aus über 150 Übungen stellen die Jugendtrainer des VfR Garching individuelle Trainingseinheiten zusammen. Dafür habe ich eine Anwendung mit Django gebaut.",
    year: 2021,
    kind: "Software",
    tags: ["Django", "CMS", "Tailwind CSS"],
    description:
      "Wie lässt sich eine Trainingseinheit zusammenstellen, ohne jedes Mal von vorn anzufangen? Für die Jugendtrainer des VfR Garching habe ich einen Trainingsgenerator entwickelt. Aus über 150 Übungen können sie einen individuellen Plan für ihre Mannschaft zusammenstellen.",
    screenshot: "/images/projects/vfr-garching-trainingsdatenbank.webp",
  },
  {
    slug: "der-recyclist",
    title: "Der Recyclist",
    metaTitle: "Website für „Der Recyclist“ in München",
    year: 2021,
    kind: "Website",
    tags: ["Gatsby", "CMS", "Tailwind CSS"],
    description:
      "Für das Münchner Fahrradgeschäft habe ich eine Website mit eigenem Redaktionssystem gebaut. Der Laden ist später zu Shopify gewechselt.",
    screenshot: "/images/projects/der-recyclist.webp",
  },
  {
    slug: "supco-gmbh",
    title: "SUPCO GmbH",
    metaTitle: "Mehrsprachige Webflow-Website für SUPCO",
    year: 2021,
    kind: "Website",
    tags: ["Webflow", "CMS", "Mehrsprachig"],
    description:
      "Für die Unternehmensberatung SUPCO habe ich eine mehrsprachige Website in Webflow umgesetzt. Das Team kann seine Beratungsangebote selbst pflegen.",
    screenshot: "/images/projects/supco-gmbh.webp",
  },
  {
    slug: "pz-mo-update",
    title: "Präventionszentrum München Ost – Relaunch",
    metaTitle: "Relaunch für das Präventionszentrum München Ost",
    metaDescription:
      "Beim Relaunch mit Webflow rückten die Geräte zur Luftreinigung in den Mittelpunkt. Die Website zeigt dazu Fallstudien und Forschungsergebnisse.",
    year: 2020,
    kind: "Website",
    tags: ["Webflow", "CMS"],
    description:
      "Beim Umbau der Website des Präventionszentrums München Ost habe ich Fallstudien, Forschungsergebnisse und Geräte zur Luftreinigung in den Mittelpunkt gestellt.",
    url: "https://pz-mo.de",
    screenshot: "/images/projects/pz-mo-update.webp",
  },
  {
    slug: "id-gebaeudemanagement",
    title: "I.D. Gebäudemanagement",
    metaTitle: "Website für I.D. Gebäudemanagement",
    year: 2020,
    kind: "Website",
    tags: ["Tailwind CSS", "Sapper"],
    description:
      "Auf dieser Website stellt I.D. Gebäudemanagement seine Dienstleistungen für große Büroflächen vor.",
    url: "https://www.id-gebaeudemanagement.de",
    screenshot: "/images/projects/id-gebaeudemanagement.webp",
  },
  {
    slug: "clever-und-entspannt-lernen",
    title: "Clever & entspannt lernen",
    metaTitle: "Website für Clever & entspannt lernen",
    metaDescription:
      "Die Website von Susanne Sölch stellt Lerncoaching und Entspannungsangebote für Kinder und Jugendliche vor. Ich habe sie mit Bootstrap umgesetzt.",
    year: 2020,
    kind: "Website",
    tags: ["Bootstrap 4"],
    description:
      "Für Susanne Sölch habe ich eine Seite rund um Lerncoaching und Entspannung für Kinder und Jugendliche gestaltet.",
    url: "https://www.clever-und-entspannt-lernen.de",
    screenshot: "/images/projects/clever-und-entspannt-lernen.webp",
  },
  {
    slug: "schoster-development",
    title: "Schoster Development",
    metaTitle: "Portfolio für Schoster Development",
    year: 2020,
    kind: "Website",
    tags: ["Tailwind CSS"],
    description:
      "Auf der Website von Ulrich Schoster habe ich seine Arbeit in der Produktentwicklung, Projektleitung und Kostenoptimierung vorgestellt.",
    url: "https://schoster-development.de",
    screenshot: "/images/projects/schoster-development.webp",
  },
  {
    slug: "rabe-sport-gmbh",
    title: "Rabe Sport GmbH",
    metaTitle: "Website für die Sportagentur Rabe Sport",
    year: 2020,
    kind: "Website",
    tags: ["Webflow", "CMS"],
    description:
      "Für die Sportagentur habe ich die Website so gegliedert, dass Spieler und Vereine jeweils direkt zu den für sie relevanten Leistungen gelangen.",
    url: "https://www.rabe-sport.de",
    screenshot: "/images/projects/rabe-sport-gmbh.webp",
  },
  {
    slug: "franco-pioli-datenschutz-und-vereinsmanagement",
    title: "Franco Pioli",
    metaTitle: "Vereinsportal für Franco Pioli",
    metaDescription:
      "Für die Datenschutzberatung von Franco Pioli habe ich einen geschützten Bereich gebaut. Jeder Verein sah dort nur seine eigenen Anleitungen und Artikel.",
    year: 2020,
    kind: "Software",
    tags: ["Django", "CMS", "Tailwind CSS"],
    description:
      "Für die Datenschutzberatung von Franco Pioli habe ich einen geschützten Bereich entwickelt. Nach der Anmeldung sah jeder Verein seine eigenen Anleitungen und Artikel. Der Betrieb ist inzwischen eingestellt.",
    screenshot: "/images/projects/franco-pioli-datenschutz-und-vereinsmanagement.webp",
  },
  {
    slug: "internationale-gesellschaft-orientalischer-christen-ev",
    title: "IGOC e. V.",
    metaTitle: "Vereinswebsite für die IGOC e. V.",
    year: 2019,
    kind: "Website",
    tags: ["Webflow", "CMS"],
    description:
      "Die IGOC unterstützt Menschen im Nahen Osten. Über die von mir erstellte Website kann der Verein selbst über seine Projekte vor Ort berichten.",
    url: "https://ig-oc.de",
    screenshot: "/images/projects/internationale-gesellschaft-orientalischer-christen-ev.webp",
  },
  {
    slug: "sefa-sahin-kues-gutachter",
    title: "Sefa Sahin - KÜS Gutachter",
    metaTitle: "Schadenmeldung mit Fotos für Sefa Sahin",
    metaDescription:
      "Für den KÜS-Gutachter Sefa Sahin habe ich einen Bildupload integriert. Wer einen Schaden am Auto meldet, kann die passenden Fotos direkt mitschicken.",
    year: 2019,
    kind: "Website",
    tags: ["Webflow"],
    description:
      "Wer einen Schaden am Auto melden wollte, sollte gleich Fotos mitschicken können. Dafür habe ich den Bildupload direkt in die Website des Gutachters integriert.",
    url: "https://kues-gutachter.de",
    screenshot: "/images/projects/sefa-sahin-kues-gutachter.webp",
  },
  {
    slug: "silke-tolkmitt-marketingmanagement",
    title: "Silke Tolkmitt",
    metaTitle: "Persönliche Website für Silke Tolkmitt",
    year: 2019,
    kind: "Website",
    tags: ["Webflow"],
    description:
      "Für Silke Tolkmitt habe ich ihre Erfahrung in der Leitung großer Marketingprojekte auf einer persönlichen Website zusammengefasst.",
    screenshot: "/images/projects/silke-tolkmitt-marketingmanagement.webp",
  },
  {
    slug: "qc-quality-control",
    title: "QC Quality Control",
    metaTitle: "Produktkatalog für QC Quality Control",
    metaDescription:
      "Mit Django habe ich einen Katalog für die Halbleiter- und Pharmaindustrie entwickelt. Das Team konnte neue Produkte selbst eintragen.",
    year: 2019,
    kind: "Website",
    tags: ["Django", "Bootstrap 4", "CMS"],
    description:
      "Für das Sortiment an Produkten für die Halbleiter- und Pharmaindustrie habe ich einen Katalog mit Django gebaut. Das Team konnte neue Produkte selbst eintragen.",
    screenshot: "/images/projects/qc-quality-control.webp",
  },
  {
    slug: "the-corner-house",
    title: "The Corner House",
    metaTitle: "Pub-Website für The Corner House in Moosburg",
    year: 2019,
    kind: "Website",
    tags: ["Django", "CMS"],
    description:
      "Für den irischen Pub in Moosburg habe ich eine Website mit Django umgesetzt. Die Betreiber konnten die Inhalte selbst aktualisieren.",
    url: "https://thecornerhouse.de",
    screenshot: "/images/projects/the-corner-house.webp",
  },
  {
    slug: "sn-trockenbau-gmbh",
    title: "SN Trockenbau GmbH",
    metaTitle: "Handwerkerwebsite für SN Trockenbau",
    year: 2019,
    kind: "Website",
    tags: ["Webflow", "CMS"],
    description:
      "Für SN Trockenbau habe ich eine Website zu den drei Arbeitsbereichen Sanierung, Neubau und Umbau erstellt.",
    url: "https://sn-trockenbau.de",
    screenshot: "/images/projects/sn-trockenbau-gmbh.webp",
  },
  {
    slug: "selma-selcuk-haarsysteme",
    title: "Selma Selcuk Haarsysteme",
    metaTitle: "Website für Selma Selcuk Haarsysteme",
    year: 2019,
    kind: "Website",
    tags: ["Webflow"],
    description:
      "Für Selma Selcuk habe ich eine Website gestaltet, die ihre Haarsysteme vorstellt und Interessierte zur Terminvereinbarung führt.",
    screenshot: "/images/projects/selma-selcuk-haarsysteme.webp",
  },
  {
    slug: "katzenbetreuung-tigerfreund",
    title: "Katzenbetreuung Tigerfreund",
    metaTitle: "Website für Katzenbetreuung Tigerfreund",
    year: 2019,
    kind: "Website",
    tags: ["Webflow"],
    description:
      "Auf der Website finden Katzenbesitzer aus der Umgebung Informationen zur Betreuung während ihrer Abwesenheit und den direkten Kontakt.",
    screenshot: "/images/projects/katzenbetreuung-tigerfreund.webp",
  },
  {
    slug: "healed-me-i-won-the-lottery",
    title: "Anne Munoru",
    metaTitle: "Buchwebsite für Anne Munoru",
    year: 2019,
    kind: "Website",
    tags: ["HTML & CSS"],
    description:
      "Für Anne Munoru habe ich eine schlanke Buchwebsite in HTML und CSS umgesetzt. Im Mittelpunkt steht ihre persönliche Geschichte.",
    screenshot: "/images/projects/healed-me-i-won-the-lottery.webp",
  },
  {
    slug: "praeventionszentrum-muenchen-ost",
    title: "Präventionszentrum München Ost",
    metaTitle: "Fitness im Präventionszentrum München Ost",
    metaDescription:
      "Die erste Website stellte das Fitnessangebot des Präventionszentrums München Ost vor. Als sich das Angebot änderte, habe ich 2020 die Seite neu aufgebaut.",
    year: 2018,
    kind: "Website",
    tags: ["Webflow"],
    description:
      "Der erste Auftritt des Präventionszentrums München Ost stellte das Fitnessangebot vor. Als sich das Angebot änderte, habe ich 2020 auch die Website neu aufgebaut.",
    screenshot: "/images/projects/praeventionszentrum-muenchen-ost.webp",
  },
  {
    slug: "schaetz-shop-autozubehoer-fuer-ihren-mercedes",
    title: "Schätz Shop",
    metaTitle: "Onlineshop für Schätz mit Shopware",
    year: 2018,
    kind: "Website",
    tags: ["Shopware 5"],
    description:
      "Für den Onlineshop der Schätz GmbH habe ich das Design in Shopware eingerichtet und die technische Betreuung übernommen.",
    screenshot: "/images/projects/schaetz-shop-autozubehoer-fuer-ihren-mercedes.webp",
  },
  {
    slug: "maschinenverleih-schaetz",
    title: "Schätz Maschinenverleih",
    metaTitle: "Mietsoftware für den Schätz Maschinenverleih",
    metaDescription:
      "Für Schätz habe ich eine Software entwickelt, mit der das Team Maschinen verwaltete und aus Reservierungen Mietverträge und Rechnungen erstellte.",
    year: 2018,
    kind: "Software",
    tags: ["Bootstrap 4", "Django", "CMS"],
    description:
      "Aus dem Verleih von Bautrocknern wurde ein Maschinenverleih. Ich habe die Website und die Software für den Betrieb entwickelt. Die Mitarbeiter konnten Maschinen verwalten, Verfügbarkeiten prüfen, Reservierungen anlegen und daraus Mietverträge und Rechnungen erstellen. Der Verleih wurde Anfang 2025 eingestellt.",
    screenshot: "/images/projects/maschinenverleih-schaetz.webp",
  },
  {
    slug: "kristina-boess-yoga-und-coaching",
    title: "Kristina Böss - Yoga & Coaching",
    metaTitle: "Yoga-Website für Kristina Böss",
    year: 2017,
    kind: "Website",
    tags: ["Bootstrap 4"],
    description:
      "Für Kristina Böss habe ich ihre Angebote rund um Yoga und Coaching auf einer kompakten Website zusammengebracht.",
    url: "https://kristinaboess.de",
    screenshot: "/images/projects/kristina-boess-yoga-und-coaching.webp",
  },
  {
    slug: "schaetz-bautrockner-verleih",
    title: "Schätz Bautrocknerverleih",
    metaTitle: "Website für den Schätz Bautrocknerverleih",
    metaDescription:
      "Mit der Website für die Vermietung von Bautrocknern begann meine Arbeit für Schätz. Später wurde die Seite Teil des größeren Maschinenverleihs.",
    year: 2017,
    kind: "Website",
    tags: ["CMS"],
    description:
      "Mit dieser Website für den Verleih von Bautrocknern fing meine Arbeit am Maschinenverleih der Schätz GmbH an. Später ging die Seite im größeren Angebot auf.",
    screenshot: "/images/projects/schaetz-bautrockner-verleih.webp",
  },
];
