import cv from "./cv.json";
import { projects } from "./projects";
import { services } from "./services";

export interface Preview {
  label: string;
  title: string;
  alt: string;
  image?: string;
}

function parrot(label: string, title: string): Preview {
  return { label, title, alt: `Pixelpapagei neben dem Schriftzug „${title}“` };
}

export const previews: Record<string, Preview> = {
  index: parrot("Software & Automatisierung", "Wiederholen kann sich der Papagei"),
  projekte: {
    label: "Software & Websites",
    title: "Projekte",
    alt: "Projektmotive mit der verschneiten Lodge 2713, einem Mobilkran und einem Fußballplatz",
  },
  cv: {
    label: cv.title,
    title: cv.name,
    alt: `Portrait of ${cv.name}, ${cv.title}`,
  },
  artikel: parrot("Artikel", "Rund um deine Website"),
  "artikel/checkliste-veroeffentlichung": parrot("Checkliste", "Bereit für den Website-Launch?"),
  "artikel/drei-stufen-prozess": parrot("Webdesign", "In drei Schritten zur Website"),
  "artikel/hilfreiche-ressourcen": parrot("Webentwicklung", "Werkzeuge und Quellen"),
  impressum: parrot("Tortuga Webdesign", "Impressum"),
  datenschutz: parrot("Tortuga Webdesign", "Datenschutz"),
  "404": parrot("Fehler 404", "Hier ist nur noch der Papagei"),
};

for (const { slug, title, headline } of services) {
  previews[`leistungen/${slug}`] = parrot(title, headline);
}

for (const project of projects) {
  const { slug, title, kind, year, cover, screenshot, metaTitle } = project;
  const label = `${kind} / ${year}`;
  const image = screenshot ?? cover?.image;
  const alt = !screenshot && cover ? cover.alt : `Projektansicht von ${title}`;
  previews[`referenzen/${slug}`] = image ? { label, title, image, alt } : parrot(label, metaTitle);
}
