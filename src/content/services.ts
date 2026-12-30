export interface Service {
  slug: "webdesign" | "individuelle-programmierung" | "google-ads";
  title: string;
  metaTitle: string;
  summary: { problem: string; solution: string; outcome: string };
  headline: string;
  description: string;
  intro: string;
  steps: { title: string; text: string }[];
  example: { text: string; label: string; href: string };
}

export const services: Service[] = [
  {
    slug: "webdesign",
    title: "Webdesign",
    metaTitle: "Webdesign zum Festpreis in München",
    summary: {
      problem: "Das habe ich doch schon hundertmal erklärt.",
      solution:
        "Was kostet das? Wann ist noch ein Termin frei? Ich gestalte deine Website so, dass Kunden die Antworten selbst finden und direkt buchen können.",
      outcome: "Weniger Rückfragen",
    },
    headline: "Eine Website, die Anfragen bringt.",
    description:
      "Was kostet das? Wann ist noch etwas frei? Ich gestalte deine Website so, dass Kunden Antworten finden und direkt anfragen oder buchen können.",
    intro:
      "Was kostet das? Wann ist ein Termin frei? Wer auf deiner Website keine Antwort findet, sucht womöglich woanders weiter. Ich gestalte deine Seite so, dass Kunden dein Angebot verstehen und direkt bei dir anfragen können.",
    steps: [
      {
        title: "Ein Kundengespräch durchgehen",
        text: "Welche Fragen beantwortest du am Telefon immer wieder? Anhand deiner Antworten plane ich den Aufbau der Website. Anschließend bekommst du von mir ein Angebot zum Festpreis.",
      },
      {
        title: "Den Weg zur Anfrage testen",
        text: "Du öffnest meinen ersten Entwurf auf deinem Handy. Findest du auf Anhieb die richtige Leistung, einen Preis und den Weg zur Buchung? Wo du ins Stocken gerätst, bessere ich nach.",
      },
      {
        title: "Online gehen und nachbessern",
        text: "Ich teste die Ladezeiten und schicke eine Anfrage über dein Formular ab. Kommt sie mit allen wichtigen Angaben bei dir an? Nach dem Start schaue ich mir die ersten echten Anfragen an und ergänze, was noch fehlt.",
      },
    ],
    example: {
      text: "Für die Lodge 2713 in Berchtesgaden habe ich eine mehrsprachige Website gebaut. Gäste können sich dort die Unterkunft ansehen und direkt buchen.",
      label: "Projekt Lodge 2713 ansehen",
      href: "/referenzen/lodge2713/",
    },
  },
  {
    slug: "individuelle-programmierung",
    title: "Software & Automatisierung",
    metaTitle: "Individuelle Software und Automatisierung",
    summary: {
      problem: "Das steht doch schon in der Mail.",
      solution:
        "Ich entwickle Software, die Angaben aus E-Mails übernimmt, fehlende Informationen markiert und eine Antwort vorbereitet. Du prüfst den Entwurf und entscheidest, was rausgeht.",
      outcome: "Weniger Routinearbeit",
    },
    headline: "Weniger abtippen. Schneller antworten.",
    description:
      "Ich verbinde deine Programme, damit Daten aus E-Mails direkt im Angebot landen. Dein Team prüft die Angaben und entscheidet, was rausgeht.",
    intro:
      "„Könnt ihr am Freitag zwei Geräte liefern?“ Stell dir vor, beim Öffnen der Anfrage sind Stückzahl und Wunschtermin schon eingetragen. Nur die Lieferadresse fehlt. Die Rückfrage dazu liegt als Entwurf bereit. Du prüfst sie und entscheidest, was du abschickst.",
    steps: [
      {
        title: "Eine Aufgabe auswählen",
        text: "Welche Angaben überträgst du immer wieder aus E-Mails, Rechnungen oder Listen? Zeig mir ein Beispiel. Ich schaue mir an, wo dein Team am meisten Zeit verliert.",
      },
      {
        title: "Die Vorarbeit abgeben",
        text: "Ich verbinde die Programme, die du schon nutzt. So landet zum Beispiel die Adresse aus dem Anfrageformular direkt im Angebot. Bei frei formulierten E-Mails kann ich KI einsetzen, um Angaben zu erkennen und eine Antwort vorzuschlagen.",
      },
      {
        title: "Auch die Ausnahmen testen",
        text: "Was passiert, wenn in einer Mail zwei verschiedene Termine stehen? Ich richte die Software so ein, dass sie dir unklare Angaben zur Prüfung vorlegt. Du testest sie mit Fällen aus deinem Alltag und entscheidest, welche Schritte du selbst freigeben willst.",
      },
    ],
    example: {
      text: "Bei Gerber Logistik ging es um die Tourenplanung. Ich habe den Plan aus Microsoft Access ins Web übertragen. Ändert jemand eine Tour, sieht das ganze Team sofort den neuen Stand.",
      label: "Zur Tourenplanung von Gerber",
      href: "/referenzen/gerber-logistik/",
    },
  },
  {
    slug: "google-ads",
    title: "Google Ads",
    metaTitle: "Google Ads für regionale Kundenanfragen",
    summary: {
      problem: "Das biete ich doch gar nicht an.",
      solution:
        "Du zahlst für Klicks und bekommst Anfragen, die nicht zu deinem Betrieb passen? Ich richte deine Anzeigen auf die Aufträge aus, die du wirklich möchtest.",
      outcome: "Mehr passende Anfragen",
    },
    headline: "Welche Anzeigen bringen Anfragen?",
    description:
      "Welche Anzeigen bringen dir passende Aufträge? Ich richte Google Ads auf deine Region aus und zeige dir, was dich eine konkrete Anfrage kostet.",
    intro:
      "Was ein Klick kostet, siehst du sofort. Aber kam der Anruf gestern über deine Anzeige? Solange das unklar ist, gibst du womöglich Geld für die falschen Suchbegriffe aus. Ich prüfe, welche Anzeigen sich für deinen Betrieb lohnen.",
    steps: [
      {
        title: "Die richtigen Suchbegriffe wählen",
        text: "Welche Aufträge möchtest du und in welcher Region? Vermietest du zum Beispiel Bautrockner in München, richte ich die Anzeige auf „Bautrockner mieten München“ aus. Den Suchbegriff „kaufen“ schließe ich aus.",
      },
      {
        title: "Mit festem Budget starten",
        text: "Du legst dein Budget fest. Ich schreibe die Anzeigen und verlinke direkt auf das passende Angebot. Im Beispiel sehen Interessenten nach dem Klick den Mietpreis und können das Gerät gleich reservieren.",
      },
      {
        title: "Die Kosten pro Anfrage vergleichen",
        text: "Ich prüfe, welche Anrufe und Formularanfragen sich den Anzeigen zuordnen lassen. Du sagst mir, welche davon zu deinem Betrieb passen. Dann vergleiche ich die Kosten pro passender Anfrage und verteile das Budget entsprechend.",
      },
    ],
    example: {
      text: "Probier es selbst aus. Öffne die Zielseite deiner Anzeige auf dem Handy und schick eine Testanfrage ab. Kommt sie bei der richtigen Person an?",
      label: "Zur Website-Checkliste",
      href: "/artikel/checkliste-veroeffentlichung/",
    },
  },
];
